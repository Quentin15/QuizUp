#!/usr/bin/env python3
"""
Génère l'inventaire complet des quiz et de leurs ressources pour diagnostic.html.

Couvre :
- les médias (images, audio distants et locaux, fallbacks Wikipédia / notfound)
- les API externes (iTunes JSONP, Wikidata SPARQL, Zelda Wiki / Fandom, Tyradex,
  FlagCDN, RestCountries, API Gouv Départements, JSON Conjugaison)
- les erreurs de structure détectées en statique (ex: tableau `data` manquant)
- les quiz texte / procéduraux sans média externe

À lancer depuis la racine du projet :
    python python/generer_diagnostic.py
"""

from __future__ import annotations

from pathlib import Path
from urllib.parse import unquote, urljoin
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
JS_DIR = ROOT / "js"
QUIZ_DIR = JS_DIR / "quiz"
OUTPUT = JS_DIR / "diagnostic-data.js"
ACE_ATTORNEY_UTILS = QUIZ_DIR / "ace attorney" / "utilsAceAttorney.js"

ATTRIBUTES = ("image", "music", "imageV")
ABSOLUTE_URL_RE = re.compile(r"^(https?:|file:|data:|blob:)", re.IGNORECASE)
DATA_DECL_RE = re.compile(r"\b(?:const|let|var)\s+(?:data|LIEUX_[A-Z0-9_]+)\s*=\s*")
WIKI_URL_RE = re.compile(r"^https?://[a-z-]+\.wikipedia\.org/wiki/", re.IGNORECASE)
EXCLUDE_FILES = {"quiz-personnage_ace_attorney_TEMP.js"}

WIKIDATA_PROBE_URL = (
    "https://query.wikidata.org/sparql?format=json&query="
    "SELECT%20%3Fitem%20WHERE%20%7B%20wd%3AQ937%20wdt%3AP31%20%3Fitem%20%7D%20LIMIT%201"
)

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
    (
        "site.api.espn.com/apis/site/v2/sports/soccer/",
        "json-api",
        "https://site.api.espn.com/apis/site/v2/sports/soccer/",
        {
            "nom": "Test API ESPN — Clubs Ligue 1 & 2",
            "type": "json-api",
            "apiUrl": "https://site.api.espn.com/apis/site/v2/sports/soccer/fra.1/teams?limit=100",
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


def extract_quiz_category(path: Path) -> str:
    """Détermine la catégorie d'affichage à partir du sous-dossier dans js/quiz/."""
    rel_parts = path.relative_to(QUIZ_DIR).parts
    if len(rel_parts) <= 1:
        return "Général"
    return rel_parts[0]


def extract_quiz_name(clean_source: str, slug: str) -> str:
    """Extrait le titre du quiz depuis `name:` ou les helpers `register*Quiz`."""
    if slug == "trouver_pokemon":
        return "Trouver le Pokémon (Gen 1–9)"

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

    return slug.replace("_", " ").capitalize()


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

    base_url = extract_string_field(clean_source, "baseUrl") or extract_constant(clean_source, "baseUrl")
    next_base_url = extract_constant(clean_source, "nextBaseUrl") or ""
    if base_url is not None:
        return base_url, next_base_url

    for tpl_match in re.finditer(r"`(https?://[^`]*\$\{[^`]+)`", clean_source):
        tpl = tpl_match.group(1)

        lang_match = re.match(r"^(https?://[^$]+)\$\{[^}]+\.lang\}([^$]+)\$\{[^}]+\}$", tpl)
        if lang_match:
            return lang_match.group(1), lang_match.group(2)

        simple_match = re.match(r"^(https?://[^$]+)\$\{[^}]+\}([^$]*)$", tpl)
        if simple_match:
            return simple_match.group(1), simple_match.group(2)

    return None, ""


def extract_array(clean_source: str) -> str | None:
    """Extrait le tableau suivant `const/let/var data = [...]` ou `LIEUX_* = [...]`."""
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


def extract_local_music_pattern(clean_source: str) -> str | None:
    r"""
    Retourne le template de chemin local pour les quiz musicaux :
    - `registerLocalMusicQuiz(..., { folder, ext })` -> `"sounds/{folder}/{artist}/{music}.{ext}"`
    - `getMusic: (item) => `sounds/.../${item.title}.opus`` -> `"sounds/.../{title}.opus"`
    """
    if re.search(r"\bregisterLocalMusicQuiz\s*\(", clean_source):
        folder = extract_string_field(clean_source, "folder")
        if folder:
            ext = extract_string_field(clean_source, "ext") or "opus"
            return f"sounds/{folder}/{{artist}}/{{music}}.{ext}"

    match = re.search(
        r"\bgetMusic\s*:\s*\([^)]*\)\s*=>\s*`(sounds/[^`]+)`",
        clean_source,
    )
    if match:
        return re.sub(r"\$\{\w+\.(\w+)\}", r"{\1}", match.group(1))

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


def get_entry_label(props: dict[str, str], fallback_url: str = "") -> str | None:
    """Retourne un libellé lisible pour l'affichage dans diagnostic.html."""
    for key in ("nom", "fr", "titre", "circuit", "music", "title"):
        if props.get(key):
            return props[key]
    if fallback_url:
        filename = unquote(fallback_url.split("?")[0].rstrip("/").split("/")[-1])
        return Path(filename).stem if filename else None
    return None


def make_quiz_entry(
    quiz_name: str,
    rel: str,
    category: str,
    data: list[dict],
    quiz_type: str = "",
    base_url: str = "",
    next_base_url: str = "",
) -> dict:
    entry = {
        "name": quiz_name,
        "category": category,
        "path": rel,
        "baseUrl": base_url,
        "nextBaseUrl": next_base_url,
        "data": data,
    }
    if quiz_type:
        entry["type"] = quiz_type
    return entry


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

    slug = path.stem.removeprefix("quiz-")
    quiz_name = extract_quiz_name(clean_source, slug)
    category = extract_quiz_category(path)
    rel = path.relative_to(ROOT).as_posix()

    # 1. Quiz iTunes (API testée via JSONP dans diagnostic.js)
    itunes_artist = extract_call_string_arg(clean_source, "registerItunesQuiz", 1)
    if itunes_artist:
        country = extract_call_string_arg(clean_source, "registerItunesQuiz", 2) or "FR"
        return make_quiz_entry(
            quiz_name,
            rel,
            category,
            [
                {
                    "type": "itunes-api",
                    "nom": f"Test API iTunes — {itunes_artist} ({country})",
                    "artist": itunes_artist,
                    "country": country,
                }
            ],
            quiz_type="itunes-api",
            base_url="https://itunes.apple.com/",
        ), None

    # 2. Quiz célébrités dynamiques (Wikidata SPARQL)
    if re.search(r"\bregisterCelebriteQuiz\s*\(", clean_source):
        return make_quiz_entry(
            quiz_name,
            rel,
            category,
            [
                {
                    "nom": f"Test API Wikidata SPARQL — {quiz_name}",
                    "type": "json-api",
                    "apiUrl": WIKIDATA_PROBE_URL,
                }
            ],
            quiz_type="json-api",
            base_url="https://query.wikidata.org/sparql",
        ), None

    # 3. Quiz 100 % API (sans tableau `data` en brut)
    for marker, api_type, api_base, sample in API_PROBES:
        if marker in clean_source:
            return make_quiz_entry(
                quiz_name,
                rel,
                category,
                [sample],
                quiz_type=api_type,
                base_url=api_base,
            ), None

    # 4. Extraction du tableau de données (`data` ou `LIEUX_*`)
    array = extract_array(clean_source)
    if not array:
        # Détecte un quiz qui référence `items: data` sans déclarer `data`
        if re.search(r"\bitems\s*:\s*data\b", clean_source):
            return make_quiz_entry(
                quiz_name,
                rel,
                category,
                [
                    {
                        "type": "config-error",
                        "nom": "Tableau de données manquant",
                        "error": "Le quiz référence `items: data`, mais aucun tableau `data` n'est déclaré dans le fichier.",
                    }
                ],
                quiz_type="config-error",
            ), None

        return make_quiz_entry(
            quiz_name,
            rel,
            category,
            [],
            quiz_type="text-only",
        ), None

    # 5. Quiz de lieux Zelda résolus via Zelda Wiki EN / Fandom FR
    is_zelda_location_api = "resolveZeldaLocationImage" in clean_source
    if is_zelda_location_api:
        default_tag_match = re.search(
            r"""resolveZeldaLocationImage\s*\(\s*\{[^}]*\bgameTag\s*:\s*['"]([^'"]+)['"]""",
            clean_source,
        )
        default_game_tag = default_tag_match.group(1) if default_tag_match else None
        target_keys = {"fr", "en", "fileName", "source", "image", "gameTag", "fileMatch"}
        resources = []
        seen = set()

        for obj in extract_objects(array):
            props = extract_object_properties(obj, target_keys)
            nom = props.get("fr")
            if not nom:
                continue

            if props.get("image"):
                entry = {"type": "image", "nom": nom, "url": props["image"]}
                key = ("image", props["image"])
            else:
                entry = {"type": "zelda-wiki-api", "nom": nom}
                if default_game_tag and not props.get("gameTag"):
                    entry["gameTag"] = default_game_tag
                for opt in ("en", "fileName", "source", "gameTag", "fileMatch"):
                    if props.get(opt):
                        entry[opt] = props[opt]
                key = ("zelda-wiki-api", nom)

            if key in seen:
                continue
            seen.add(key)
            resources.append(entry)

        return make_quiz_entry(
            quiz_name,
            rel,
            category,
            resources,
            quiz_type="zelda-wiki-api",
        ), None

    base_url, next_base_url = extract_base_urls(clean_source, ace_base_url)
    local_music_tpl = extract_local_music_pattern(clean_source)
    local_circuit_prefix = extract_local_circuit_prefix(clean_source)
    has_wiki_links = "fetchWikiImage" in clean_source

    if base_url is None and not local_music_tpl and not has_wiki_links:
        return make_quiz_entry(
            quiz_name,
            rel,
            category,
            [],
            quiz_type="text-only",
        ), None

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
        found_media = False

        # Audio local (`registerLocalMusicQuiz` / Spartan Total Warrior)
        if local_music_tpl:
            try:
                local_url = local_music_tpl.format(**props)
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
                    else:
                        label = get_entry_label(props, local_url)
                        if label:
                            entry["nom"] = label
                    resources.append(entry)

        # Attributs classiques (`image`, `music`, `imageV`)
        for attribute in ATTRIBUTES:
            value = props.get(attribute)
            if not value or (attribute == "music" and local_music_tpl):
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
            label = get_entry_label(props, url)
            if label:
                entry["nom"] = label
            resources.append(entry)

        # Fallback `notfound` si image absente (Ace Attorney / Ghost Trick)
        notfound = props.get("notfound")
        if not found_media and notfound and ABSOLUTE_URL_RE.match(notfound):
            unique_key = ("image", notfound)
            if unique_key not in seen:
                seen.add(unique_key)
                entry = {"type": "image", "url": notfound}
                label = get_entry_label(props, notfound)
                if label:
                    entry["nom"] = label
                resources.append(entry)
            found_media = True

        # Cas Wikipédia (ex: Ballon d'or)
        lien = props.get("lien")
        if not found_media and lien and WIKI_URL_RE.match(lien):
            unique_key = ("wikipedia-api", lien)
            if unique_key not in seen:
                seen.add(unique_key)
                entry = {"type": "wikipedia-api", "lien": lien}
                label = get_entry_label(props)
                if label:
                    entry["nom"] = label
                resources.append(entry)

    if not resources:
        return make_quiz_entry(
            quiz_name,
            rel,
            category,
            [],
            quiz_type="text-only",
        ), None

    return make_quiz_entry(
        quiz_name,
        rel,
        category,
        resources,
        base_url=base_url or "",
        next_base_url=next_base_url,
    ), None


def main():
    if not JS_DIR.is_dir():
        print(f"Dossier introuvable : {JS_DIR}")
        sys.exit(1)

    ace_base_url = load_ace_attorney_base_url()
    files = sorted(p for p in JS_DIR.rglob("quiz-*.js") if p.is_file())

    quizzes = []
    skipped = []
    stats = {
        "image": 0,
        "music": 0,
        "api": 0,
        "error": 0,
        "text_only": 0,
    }

    for path in files:
        quiz_data, skip_reason = process_quiz_file(path, ace_base_url)

        if skip_reason:
            skipped.append((path, skip_reason))
            continue

        quizzes.append(quiz_data)

        if quiz_data.get("type") == "text-only":
            stats["text_only"] += 1
            continue

        for res in quiz_data["data"]:
            rtype = res.get("type", "")
            if rtype == "music":
                stats["music"] += 1
            elif rtype == "config-error":
                stats["error"] += 1
            elif rtype.endswith("-api"):
                stats["api"] += 1
            else:
                stats["image"] += 1

    total_resources = stats["image"] + stats["music"] + stats["api"] + stats["error"]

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
    print("GÉNÉRATION DU DIAGNOSTIC TERMINÉE")
    print("=" * 50)
    print(f"Fichiers quiz trouvés : {len(files)}")
    print(f"Quiz inclus dans le diagnostic : {len(quizzes)}")
    print(f" - Images statiques : {stats['image']}")
    print(f" - Fichiers audio : {stats['music']}")
    print(f" - Sondes API (iTunes, Wikidata, Zelda Wiki, etc.) : {stats['api']}")
    print(f" - Erreurs de config détectées : {stats['error']}")
    print(f" - Quiz texte / procéduraux (sans média) : {stats['text_only']}")
    print(f"Total des contrôles : {total_resources}")
    print(f"Fichier généré : {OUTPUT.relative_to(ROOT)}")

    if skipped:
        print("\nFichiers exclus (brouillons / commentés) :")
        for skipped_path, reason in skipped:
            print(f" - {skipped_path.relative_to(ROOT)} : {reason}")

    print("\nTu peux maintenant ouvrir diagnostic.html.")


if __name__ == "__main__":
    main()
