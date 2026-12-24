#!/usr/bin/env python3
"""
Génère l'inventaire des ressources des quiz pour diagnostic.html.

À lancer depuis la racine du projet :
    python python/generer_diagnostic.py
"""

from __future__ import annotations

from pathlib import Path
from urllib.parse import urljoin
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
JS_DIR = ROOT / "js"
OUTPUT = ROOT / "js" / "diagnostic-data.js"
ACE_ATTORNEY_UTILS = JS_DIR / "quiz" / "ace attorney" / "utilsAceAttorney.js"

ATTRIBUTES = ("image", "music", "imageV")
ABSOLUTE_URL_RE = re.compile(r"^(https?:|file:|data:|blob:)", re.IGNORECASE)
DATA_DECL_RE = re.compile(r"\b(?:const|let|var)\s+data\s*=\s*")
WIKI_URL_RE = re.compile(r"^https?://[a-z-]+\.wikipedia\.org/wiki/", re.IGNORECASE)
EXCLUDE_FILES = {"quiz-personnage_ace_attorney_TEMP.js"}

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


def extract_constant(clean_source: str, name: str) -> str | None:
    """Extrait une constante chaîne simple (const/let/var)."""
    pattern = (
        rf"\b(?:const|let|var)\s+{re.escape(name)}\s*=\s*"
        r"""(?P<quote>['"])(?P<value>(?:\\.|(?!(?P=quote)).)*)(?P=quote)"""
    )
    match = re.search(pattern, clean_source, re.DOTALL)
    return _unescape_js_string(match.group("value")).strip() if match else None


def extract_string_field(clean_source: str, field: str) -> str | None:
    """Extrait la valeur chaîne d'une propriété `field: "..."`."""
    pattern = (
        rf"""(?:["']{re.escape(field)}["']|\b{re.escape(field)}\b)\s*:\s*"""
        r"""(?P<quote>['"])(?P<value>(?:\\.|(?!(?P=quote)).)*)(?P=quote)"""
    )
    match = re.search(pattern, clean_source, re.DOTALL)
    return _unescape_js_string(match.group("value")).strip() if match else None


def extract_call_args(clean_source: str, fn_name: str) -> list[str]:
    """Extrait les arguments de premier niveau d'un appel `fn_name(...)`."""
    match = re.search(rf"\b{re.escape(fn_name)}\s*\(", clean_source)
    if not match:
        return []

    start = match.end()
    args = []
    arg_start = start
    pairs = {"(": ")", "[": "]", "{": "}"}
    closing = set(pairs.values())
    stack = []

    for rel_i, c in iter_js_code(clean_source[start:]):
        abs_i = start + rel_i
        if c in pairs:
            stack.append(c)
        elif c in closing:
            if not stack:
                if c == ")":
                    args.append(clean_source[arg_start:abs_i].strip())
                break
            if pairs[stack[-1]] == c:
                stack.pop()
        elif c == "," and not stack:
            args.append(clean_source[arg_start:abs_i].strip())
            arg_start = abs_i + 1

    return args


def _strip_js_quotes(expr: str) -> str | None:
    """Retourne le contenu d'un littéral chaîne simple ('...' ou \"...\")."""
    expr = expr.strip()
    if len(expr) >= 2 and expr[0] in ("'", '"') and expr[-1] == expr[0]:
        return _unescape_js_string(expr[1:-1]).strip()
    return None


def extract_call_string_arg(clean_source: str, fn_name: str, arg_index: int) -> str | None:
    """Extrait l'argument chaîne (0-indexé) d'un appel `fn_name(...)`."""
    args = extract_call_args(clean_source, fn_name)
    if arg_index >= len(args):
        return None
    return _strip_js_quotes(args[arg_index])


def extract_quiz_name(clean_source: str, fallback: str) -> str:
    """Extrait le titre du quiz depuis `name:` ou les helpers `register*Quiz`."""
    name = extract_string_field(clean_source, "name")
    if name:
        return name

    itunes_artist = extract_call_string_arg(clean_source, "registerItunesQuiz", 1)
    if itunes_artist:
        return f"Musiques de {itunes_artist}"

    ace_subtitle = extract_call_string_arg(clean_source, "registerAceAttorneyQuiz", 1)
    if ace_subtitle is not None:
        return (
            f"Trouver le personnage de Ace Attorney {ace_subtitle}"
            if ace_subtitle
            else "Trouver le personnage de Ace Attorney"
        )

    celebrite_subtitle = extract_call_string_arg(clean_source, "registerCelebriteQuiz", 1)
    if celebrite_subtitle is not None:
        return f"Trouver la célébrité {celebrite_subtitle}"

    layton_title = extract_call_string_arg(clean_source, "registerLaytonMusicQuiz", 1)
    if layton_title:
        return f"Musiques de Professeur Layton {layton_title}"

    zelda_title = extract_call_string_arg(clean_source, "registerZeldaMusicQuiz", 1)
    if zelda_title:
        return f"Musiques de Zelda {zelda_title}"

    return fallback


def load_ace_attorney_base_url() -> str:
    """Lit `ACE_ATTORNEY_BASE_URL` depuis utilsAceAttorney.js."""
    if not ACE_ATTORNEY_UTILS.is_file():
        return ""
    try:
        clean = strip_comments(ACE_ATTORNEY_UTILS.read_text(encoding="utf-8-sig"))
    except Exception:
        return ""
    return extract_constant(clean, "ACE_ATTORNEY_BASE_URL") or ""


def extract_base_urls(clean_source: str, ace_base_url: str) -> tuple[str | None, str]:
    r"""
    Détecte `(base_url, next_base_url)` à partir de toutes les conventions du projet :
    - propriété `baseUrl: "..."`
    - constantes `baseUrl` / `nextBaseUrl`
    - arguments directs des helpers `registerCelebriteQuiz`, `registerLaytonMusicQuiz`, `registerZeldaMusicQuiz`
    - helper `registerAceAttorneyQuiz`
    - template literals `getImage: (...) => `https://...${...}...`` ou `imgUrl = (...) => `https://...${...}``
    """
    # 1. Helpers avec baseUrl en argument direct
    for fn_name, arg_idx in (
        ("registerLaytonMusicQuiz", 2),
        ("registerZeldaMusicQuiz", 2),
        ("registerCelebriteQuiz", 3),
    ):
        arg_url = extract_call_string_arg(clean_source, fn_name, arg_idx)
        if arg_url:
            return arg_url, ""

    if re.search(r"\bregisterAceAttorneyQuiz\s*\(", clean_source) and ace_base_url:
        return ace_base_url, ""

    # 2. Propriété `baseUrl: "..."` ou constante `const baseUrl = "..."`
    base_url = extract_string_field(clean_source, "baseUrl") or extract_constant(clean_source, "baseUrl")
    next_base_url = extract_constant(clean_source, "nextBaseUrl") or ""
    if base_url is not None:
        return base_url, next_base_url

    # 3. Templates inline dans `imgUrl` ou `getImage` (URL absolue https://...)
    #    Ex: `https://cdn.wikimg.net/${p.lang}/zeldawiki/images/${p.image}`
    #    Ex: `https://yt3.${y.image}-c-k-c0x00ffffff-no-rj`
    #    Ex: `https://coverartarchive.org/release/${album.image}`
    for tpl_match in re.finditer(r"`(https?://[^`]*\$\{[^`]+)`", clean_source):
        tpl = tpl_match.group(1)

        # Cas `https://host/${x.lang}/middle/${x.image}`
        lang_match = re.match(r"^(https?://[^$]+)\$\{[^}]+\.lang\}([^$]+)\$\{[^}]+\}$", tpl)
        if lang_match:
            return lang_match.group(1), lang_match.group(2)

        # Cas `https://prefix${x.image}suffix`
        simple_match = re.match(r"^(https?://[^$]+)\$\{[^}]+\}([^$]*)$", tpl)
        if simple_match:
            return simple_match.group(1), simple_match.group(2)

    return None, ""


def extract_array(clean_source: str) -> str | None:
    """Extrait le tableau suivant const/let/var data = [...]."""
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


def extract_local_music_pattern(clean_source: str) -> tuple[str, str] | None:
    r"""
    Retourne `(template, mode)` pour les quiz musicaux locaux :
    - `registerLocalMusicQuiz(..., { folder, ext })` -> `("sounds/{folder}/{artist}/{music}.{ext}", "local")`
    - `getMusic: (item) => `sounds/.../${item.title}.opus`` -> `("sounds/.../{title}.opus", "template")`
    """
    if re.search(r"\bregisterLocalMusicQuiz\s*\(", clean_source):
        folder = extract_string_field(clean_source, "folder")
        if folder:
            ext = extract_string_field(clean_source, "ext") or "opus"
            return f"sounds/{folder}/{{artist}}/{{music}}.{ext}", "local"

    match = re.search(
        r"\bgetMusic\s*:\s*\([^)]*\)\s*=>\s*`(sounds/[^`]+)`",
        clean_source,
    )
    if match:
        tpl = re.sub(r"\$\{\w+\.(\w+)\}", r"{\1}", match.group(1))
        return tpl, "local"

    return None


def extract_local_circuit_prefix(clean_source: str) -> str | None:
    """Détecte les images locales de circuits (ex: F-Zero X `img/F-Zero X/${p.image}`)."""
    match = re.search(r"getImage\s*:\s*\([^)]*\)\s*=>\s*`(img/[^`$]+)\$\{[^}]+\.image\}`", clean_source)
    return match.group(1) if match else None


def build_url(value: str, lang: str | None, base_url: str, next_base_url: str) -> str | None:
    """Construit l'URL finale d'une ressource distante ou relative."""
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


def get_entry_label(props: dict[str, str]) -> str | None:
    """Retourne un libellé lisible pour l'affichage dans diagnostic.html."""
    for key in ("nom", "titre", "circuit", "music", "title"):
        if props.get(key):
            return props[key]
    return None


def process_quiz_file(path: Path, ace_base_url: str) -> tuple[dict | None, str | None]:
    """Analyse un fichier quiz-*.js. Retourne (donnees_quiz, raison_ignore)."""
    if path.name in EXCLUDE_FILES:
        return None, "fichier brouillon exclu"

    try:
        source = path.read_text(encoding="utf-8-sig")
    except Exception as exc:
        return None, f"lecture impossible : {exc}"

    clean_source = strip_comments(source)
    if not clean_source.strip():
        return None, "fichier entièrement commenté"

    quiz_name = extract_quiz_name(clean_source, path.stem.removeprefix("quiz-"))
    rel = path.relative_to(ROOT).as_posix()

    # Quiz iTunes (chargés dynamiquement en JSONP côté navigateur)
    if re.search(r"\bregisterItunesQuiz\s*\(", clean_source):
        return None, "quiz dynamique via API iTunes (JSONP)"

    # Cas des quiz 100 % API (sans tableau `data` en brut) : 1 seule entrée de test
    for marker, api_type, api_base, sample in API_PROBES:
        if marker in clean_source:
            return {
                "name": quiz_name,
                "path": rel,
                "type": api_type,
                "baseUrl": api_base,
                "nextBaseUrl": "",
                "data": [sample],
            }, None

    array = extract_array(clean_source)
    if not array:
        return None, "aucun tableau data détecté"

    base_url, next_base_url = extract_base_urls(clean_source, ace_base_url)
    local_music = extract_local_music_pattern(clean_source)
    local_circuit_prefix = extract_local_circuit_prefix(clean_source)
    has_wiki_links = "fetchWikiImage" in clean_source

    if base_url is None and not local_music and not has_wiki_links:
        return None, "aucune source média (baseUrl, audio local ou Wikipédia) détectée"

    target_keys = set(ATTRIBUTES) | {
        "lang",
        "lien",
        "nom",
        "titre",
        "artist",
        "music",
        "title",
        "circuit",
        "notfound",
    }
    resources = []
    seen = set()

    for obj in extract_objects(array):
        props = extract_object_properties(obj, target_keys)
        lang = props.get("lang")
        label = get_entry_label(props)
        found_media = False

        # 1. Quiz musicaux locaux (registerLocalMusicQuiz / Spartan Total Warrior)
        if local_music:
            tpl, _ = local_music
            try:
                local_url = tpl.format(**props)
            except KeyError:
                local_url = None
            if local_url:
                found_media = True
                unique_key = ("music", local_url)
                if unique_key not in seen:
                    seen.add(unique_key)
                    entry = {"type": "music", "url": local_url}
                    if props.get("artist") and props.get("music"):
                        entry["nom"] = f"{props['artist']} — {props['music']}"
                    elif label:
                        entry["nom"] = label
                    resources.append(entry)

        # 2. Attributs classiques (image, music, imageV)
        for attribute in ATTRIBUTES:
            value = props.get(attribute)
            if not value or (attribute == "music" and local_music):
                continue

            if attribute == "image" and props.get("circuit") and local_circuit_prefix:
                url = f"{local_circuit_prefix}{value.lstrip('/')}"
            else:
                url = build_url(value, lang, base_url or "", next_base_url)

            if not url:
                continue

            found_media = True
            unique_key = (attribute, url)
            if unique_key in seen:
                continue

            seen.add(unique_key)
            entry = {"type": attribute, "url": url}
            if label:
                entry["nom"] = label
            resources.append(entry)

        # 3. Fallback `notfound` si image absente (Ace Attorney / Ghost Trick)
        notfound = props.get("notfound")
        if not found_media and notfound and ABSOLUTE_URL_RE.match(notfound):
            unique_key = ("image", notfound)
            if unique_key not in seen:
                seen.add(unique_key)
                entry = {"type": "image", "url": notfound}
                if label:
                    entry["nom"] = label
                resources.append(entry)
            found_media = True

        # 4. Cas Wikipédia (ex: Ballon d'or) : propriété `lien` sans image statique
        lien = props.get("lien")
        if not found_media and lien and WIKI_URL_RE.match(lien):
            unique_key = ("wikipedia-api", lien)
            if unique_key not in seen:
                seen.add(unique_key)
                entry = {"type": "wikipedia-api", "lien": lien}
                if label:
                    entry["nom"] = label
                resources.append(entry)

    if not resources:
        return None, "aucune ressource exploitable dans data"

    return {
        "name": quiz_name,
        "path": rel,
        "baseUrl": base_url or "",
        "nextBaseUrl": next_base_url,
        "data": resources,
    }, None


def main():
    if not JS_DIR.is_dir():
        print(f"Dossier introuvable : {JS_DIR}")
        sys.exit(1)

    ace_base_url = load_ace_attorney_base_url()
    files = sorted(p for p in JS_DIR.rglob("quiz-*.js") if p.is_file())

    quizzes = []
    skipped = []
    total_images = 0
    total_audio = 0

    for path in files:
        quiz_data, skip_reason = process_quiz_file(path, ace_base_url)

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
    print(f"Images / API extraites : {total_images}")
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
