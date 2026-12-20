#!/usr/bin/env python3
"""
Génère l'inventaire des ressources des quiz pour diagnostic.html.

À lancer depuis la racine du projet :
    python python/generer_diagnostic.py
"""

from pathlib import Path
from urllib.parse import urljoin
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
JS_DIR = ROOT / "js"
OUTPUT = ROOT / "js" / "diagnostic-data.js"

ATTRIBUTES = ("image", "music", "imageV")
ABSOLUTE_URL_RE = re.compile(r"^(https?:|file:|data:|blob:)", re.IGNORECASE)
DATA_DECL_RE = re.compile(r"\b(?:const|let|var)\s+data\s*=\s*")
WIKI_URL_RE = re.compile(r"^https?://[a-z-]+\.wikipedia\.org/wiki/", re.IGNORECASE)

# Sondes uniques pour les quiz 100 % API (sans tableau `data` en brut)
API_PROBES = [
    (
        "tyradex.app/api/v1/",
        "tyradex-api",
        "https://tyradex.app/api/v1/",
        {
            "nom": "Test API Pokémon (Gen 1)",
            "gen": 1,
            "type": "tyradex-api",
        },
    ),
    (
        "flagcdn.com",
        "flag-api",
        "https://flagcdn.com/",
        {
            "nom": "Test API Drapeaux (France)",
            "code": "fr",
            "type": "flag-api",
            "image": "https://flagcdn.com/160x120/fr.png",
        },
    ),
    (
        "verbes_lowercase.json",
        "json-api",
        "https://raw.githubusercontent.com/Drulac/Verbes-Francais-Conjugues/refs/heads/master/verbes_lowercase.json",
        {
            "nom": "Test API Conjugaison (JSON)",
            "type": "json-api",
            "apiUrl": "https://raw.githubusercontent.com/Drulac/Verbes-Francais-Conjugues/refs/heads/master/verbes_lowercase.json",
        },
    ),
    (
        "getAllCountries",
        "countries-api",
        "",
        {
            "nom": "Test API Pays / Capitales",
            "type": "countries-api",
        },
    ),
    (
        "getDepartements",
        "departements-api",
        "",
        {
            "nom": "Test API Départements",
            "type": "departements-api",
        },
    ),
]


def iter_js_code(source: str):
    """
    Parcourt le code JS en ignorant les commentaires (// et /* */)
    et les littéraux de chaîne (', ", `).
    Produit des tuples (index, caractere) uniquement pour le code actif.
    """
    n_len = len(source)
    i = 0
    quote = None
    escaped = False
    line_comment = False
    block_comment = False

    while i < n_len:
        c = source[i]
        nxt = source[i + 1] if i + 1 < n_len else ""

        if line_comment:
            if c == "\n":
                line_comment = False
            i += 1
            continue

        if block_comment:
            if c == "*" and nxt == "/":
                block_comment = False
                i += 2
            else:
                i += 1
            continue

        if quote:
            if escaped:
                escaped = False
            elif c == "\\":
                escaped = True
            elif c == quote:
                quote = None
            i += 1
            continue

        if c == "/" and nxt == "/":
            line_comment = True
            i += 2
            continue

        if c == "/" and nxt == "*":
            block_comment = True
            i += 2
            continue

        if c in ("'", '"', "`"):
            quote = c
            i += 1
            continue

        yield i, c
        i += 1


def strip_comments(source: str) -> str:
    """Supprime les commentaires JS tout en préservant les chaînes de caractères."""
    pattern = re.compile(
        r"""//[^\n]*|/\*.*?\*/|(?P<quote>['"`])(?:\\.|(?!(?P=quote)).)*(?P=quote)""",
        re.DOTALL,
    )
    return pattern.sub(lambda m: m.group(0) if m.group("quote") else " ", source)


def _unescape_js_string(value: str) -> str:
    """Déséchappe les séquences JS basiques (\\', \\\", \\\\)."""
    return value.replace(r"\'", "'").replace(r'\"', '"').replace(r"\\", "\\")


def extract_quiz_name(clean_source: str, fallback: str) -> str:
    """Extrait la propriété `name` du quiz si elle existe."""
    match = re.search(
        r"""(?:["']name["']|\bname\b)\s*:\s*(?P<quote>['"])(?P<value>(?:\\.|(?!(?P=quote)).)*)(?P=quote)""",
        clean_source,
        re.DOTALL,
    )
    if match:
        return _unescape_js_string(match.group("value")).strip()
    return fallback


def extract_array(source: str) -> str | None:
    """Extrait le tableau suivant const/let/var data = [...]."""
    clean_source = strip_comments(source)
    match = DATA_DECL_RE.search(clean_source)
    if not match:
        return None

    start = clean_source.find("[", match.end())
    if start < 0:
        return None

    pairs = {"[": "]", "{": "}", "(": ")"}
    closing = set(pairs.values())
    stack = []

    for i, c in iter_js_code(clean_source[start:]):
        if c in pairs:
            stack.append(c)
        elif c in closing:
            if not stack or pairs[stack.pop()] != c:
                return None
            if not stack:
                return clean_source[start : start + i + 1]

    return None


def extract_constant(clean_source: str, name: str) -> str | None:
    """
    Extrait une constante chaîne simple (const/let/var).
    Retourne None si la déclaration est absente.
    """
    pattern = (
        rf"\b(?:const|let|var)\s+{re.escape(name)}\s*=\s*"
        r"""(?P<quote>['"])(?P<value>(?:\\.|(?!(?P=quote)).)*)(?P=quote)"""
    )
    match = re.search(pattern, clean_source, re.DOTALL)
    if not match:
        return None
    return _unescape_js_string(match.group("value")).strip()


def extract_objects(array_source: str) -> list[str]:
    """Extrait les objets de premier niveau d'un tableau JS."""
    objects = []
    depth = 0
    start = None

    for i, c in iter_js_code(array_source):
        if c == "{":
            if depth == 0:
                start = i
            depth += 1
        elif c == "}":
            if depth > 0:
                depth -= 1
                if depth == 0 and start is not None:
                    objects.append(array_source[start : i + 1])
                    start = None

    return objects


def extract_object_properties(obj_source: str, target_keys: set[str]) -> dict[str, str]:
    """
    Extrait les propriétés de premier niveau d'un objet JS dont la valeur
    est une chaîne simple, uniquement pour les clés demandées.
    """
    props = {}
    depth = 0
    masked_chars = list(obj_source)

    for i, c in iter_js_code(obj_source):
        if c in "{[":
            depth += 1
            if depth > 1:
                masked_chars[i] = " "
        elif c in "}]":
            if depth > 1:
                masked_chars[i] = " "
            depth = max(0, depth - 1)
        elif depth > 1:
            masked_chars[i] = " "

    flat_obj = "".join(masked_chars)

    key_pattern = "|".join(re.escape(k) for k in target_keys)
    prop_re = re.compile(
        rf"""(?:["'](?P<qkey>{key_pattern})["']|\b(?P<ukey>{key_pattern})\b)\s*:\s*"""
        r"""(?P<quote>['"])(?P<value>(?:\\.|(?!(?P=quote)).)*)(?P=quote)""",
        re.DOTALL,
    )

    for match in prop_re.finditer(flat_obj):
        key = match.group("qkey") or match.group("ukey")
        if key not in props:
            props[key] = _unescape_js_string(match.group("value")).strip()

    return props


def build_url(value: str, lang: str | None, base_url: str, next_base_url: str) -> str | None:
    """
    Construit l'URL finale de la ressource :
    - Conserve les URL absolues.
    - Gère les chemins relatifs avec baseUrl.
    - Conserve la convention particulière nextBaseUrl.
    """
    value = value.strip()
    if not value:
        return None

    if ABSOLUTE_URL_RE.match(value):
        return value

    if not base_url:
        return value

    if next_base_url:
        if lang:
            return f"{base_url}{lang}{next_base_url}{value}"
        return f"{base_url}{value}{next_base_url}"

    return urljoin(base_url.rstrip("/") + "/", value.lstrip("/"))


def process_quiz_file(path: Path) -> tuple[dict | None, str | None]:
    """Analyse un fichier quiz-*.js. Retourne (donnees_quiz, raison_ignore)."""
    try:
        source = path.read_text(encoding="utf-8-sig")
    except Exception as exc:
        return None, f"lecture impossible : {exc}"

    clean_source = strip_comments(source)
    quiz_name = extract_quiz_name(clean_source, path.stem.removeprefix("quiz-"))

    # Cas des quiz 100 % API (sans tableau `data` en brut) : 1 seule entrée de test
    for marker, api_type, api_base, sample in API_PROBES:
        if marker in clean_source:
            return {
                "name": quiz_name,
                "path": path.relative_to(ROOT).as_posix(),
                "type": api_type,
                "baseUrl": api_base,
                "nextBaseUrl": "",
                "data": [sample],
            }, None

    base_url = extract_constant(clean_source, "baseUrl")
    if base_url is None:
        return None, "baseUrl non détecté"

    next_base_url = extract_constant(clean_source, "nextBaseUrl") or ""

    array = extract_array(source)
    if not array:
        return None, "aucun tableau data détecté"

    target_keys = set(ATTRIBUTES) | {"lang", "lien", "nom"}
    resources = []
    seen = set()

    for obj in extract_objects(array):
        props = extract_object_properties(obj, target_keys)
        lang = props.get("lang")
        found_media = False

        for attribute in ATTRIBUTES:
            value = props.get(attribute)
            if not value:
                continue

            url = build_url(value, lang, base_url, next_base_url)
            if not url:
                continue

            found_media = True
            unique_key = (attribute, url)
            if unique_key in seen:
                continue

            seen.add(unique_key)
            resources.append({"type": attribute, "url": url})

        # Cas Wikipédia (ex: Ballon d'or) : propriété `lien` sans image statique
        lien = props.get("lien")
        if not found_media and lien and WIKI_URL_RE.match(lien):
            unique_key = ("wikipedia-api", lien)
            if unique_key not in seen:
                seen.add(unique_key)
                entry = {"type": "wikipedia-api", "lien": lien}
                if props.get("nom"):
                    entry["nom"] = props["nom"]
                resources.append(entry)

    if not resources:
        return None, "aucune propriété music, image, imageV ou lien Wikipédia exploitable dans data"

    rel = path.relative_to(ROOT).as_posix()
    return {
        "name": quiz_name,
        "path": rel,
        "baseUrl": base_url,
        "nextBaseUrl": next_base_url,
        "data": resources,
    }, None


def main():
    if not JS_DIR.is_dir():
        print(f"Dossier introuvable : {JS_DIR}")
        sys.exit(1)

    files = sorted(p for p in JS_DIR.rglob("quiz-*.js") if p.is_file())

    quizzes = []
    skipped = []
    total_images = 0
    total_audio = 0

    for path in files:
        quiz_data, skip_reason = process_quiz_file(path)

        if skip_reason:
            skipped.append((path, skip_reason))
            continue

        quizzes.append(quiz_data)

        for res in quiz_data["data"]:
            if res["type"] == "music":
                total_audio += 1
            else:
                total_images += 1

    total_resources = total_images + total_audio

    content = (
        "/* Fichier généré automatiquement par generer_diagnostic.py */\n"
        "window.QUIZ_DIAGNOSTIC = "
        + json.dumps(quizzes, ensure_ascii=False, indent=2)
        + ";\n"
    )

    try:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(content, encoding="utf-8")
    except Exception as exc:
        print(f"Erreur d'écriture de {OUTPUT} : {exc}")
        sys.exit(1)

    print("\n" + "=" * 50)
    print("GÉNÉRATION TERMINÉE")
    print("=" * 50)
    print(f"Fichiers quiz trouvés : {len(files)}")
    print(f"Quiz ajoutés : {len(quizzes)}")
    print(f"Images extraites : {total_images}")
    print(f"Fichiers audio extraits : {total_audio}")
    print(f"Total des ressources : {total_resources}")
    print(f"Fichier généré : {OUTPUT.relative_to(ROOT)}")

    if skipped:
        print("\nFichiers ignorés :")
        for skipped_path, reason in skipped:
            print(f" - {skipped_path.relative_to(ROOT)} : {reason}")

    print("\nTu peux maintenant ouvrir diagnostic.html.")


if __name__ == "__main__":
    main()