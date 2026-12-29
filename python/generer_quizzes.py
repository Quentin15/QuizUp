#!/usr/bin/env python3
"""
Génère automatiquement js/quizzes-data.js (registre `const quizzes = {...}`)
à partir des fichiers quiz-*.js présents dans js/quiz/.

À lancer depuis la racine du projet :
    python generer_quizzes.py
"""

from __future__ import annotations

from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
QUIZ_DIR = ROOT / "js" / "quiz"
QUIZZES_OUTPUT = ROOT / "js" / "quizzes-data.js"

# Variantes partageant un même fichier JS (ex: Pokémon)
EXTRA_QUIZZES = {
    "trouver_pokemon_all": {
        "titre": "Trouver le Pokémon (toute génération)",
        "image": "images/trouver_pokemon_all.webp",
        "description": "Testez vos connaissances sur les Pokémon !",
        "jsFile": "js/quiz/pokémon/quiz-trouver_pokemon.js",
    },
    **{
        f"trouver_pokemon_gen_{i}": {
            "titre": f"Trouver le Pokémon de la {i}{'ère' if i == 1 else 'ème'} génération",
            "image": f"images/trouver_pokemon_gen_{i}.webp",
            "description": f"Testez vos connaissances sur les Pokémon de la Génération {i} !",
            "jsFile": "js/quiz/pokémon/quiz-trouver_pokemon.js",
        }
        for i in range(1, 10)
    },
}

# Fichiers JS exclus du registre public `quizzes` (brouillons ou fichiers partagés)
EXCLUDE_FROM_REGISTRY = {
    "trouver_pokemon",
    "personnage_ace_attorney_TEMP",
}


def strip_comments(source: str) -> str:
    """Supprime les commentaires JS tout en préservant les chaînes."""
    pattern = re.compile(
        r"""//[^\n]*|/\*.*?\*/|(?P<quote>['"`])(?:\\.|(?!(?P=quote)).)*(?P=quote)""",
        re.DOTALL,
    )
    return pattern.sub(lambda m: m.group(0) if m.group("quote") else " ", source)


def _unescape_js_string(value: str) -> str:
    """Déséchappe les séquences JS basiques (\\', \\\", \\\\)."""
    return value.replace(r"\'", "'").replace(r'\"', '"').replace(r"\\", "\\")


def extract_string_field(source: str, field: str) -> str | None:
    """Extrait la valeur chaîne d'une propriété `field: "..."`."""
    pattern = (
        rf"""(?:["']{re.escape(field)}["']|\b{re.escape(field)}\b)\s*:\s*"""
        r"""(?P<quote>['"])(?P<value>(?:\\.|(?!(?P=quote)).)*)(?P=quote)"""
    )
    match = re.search(pattern, source, re.DOTALL)
    return _unescape_js_string(match.group("value")).strip() if match else None


def extract_second_string_arg(source: str, fn_name: str) -> str | None:
    """Extrait le 2e argument chaîne d'un appel `fn_name("...", "valeur")`."""
    pattern = (
        rf"""\b{re.escape(fn_name)}\s*\(\s*"""
        r"""(?P<id_quote>['"])(?:\\.|(?!(?P=id_quote)).)*(?P=id_quote)\s*,\s*"""
        r"""(?P<quote>['"])(?P<val>(?:\\.|(?!(?P=quote)).)*)(?P=quote)"""
    )
    match = re.search(pattern, source, re.DOTALL)
    return _unescape_js_string(match.group("val")).strip() if match else None


def extract_quiz_info(clean_source: str, slug: str, rel_path: str) -> dict:
    """
    Extrait automatiquement les métadonnées depuis `window.allQuizzes.<slug>`
    ou les helpers `register*Quiz`, et détecte musique/iTunes/layout.
    """
    quiz_def_match = re.search(
        rf"\bwindow\.allQuizzes\s*(?:\.\s*{re.escape(slug)}|\[\s*['\"]{re.escape(slug)}['\"]\s*\])\s*=\s*\{{",
        clean_source,
    )
    quiz_block = clean_source[quiz_def_match.start() :] if quiz_def_match else clean_source

    # Détection des helpers spécialisés `register*Quiz`
    register_itunes_artist = extract_second_string_arg(clean_source, "registerItunesQuiz")
    ace_subtitle = extract_second_string_arg(clean_source, "registerAceAttorneyQuiz")
    celebrite_subtitle = extract_second_string_arg(clean_source, "registerCelebriteQuiz")
    layton_title = extract_second_string_arg(clean_source, "registerLaytonMusicQuiz")
    zelda_music_title = extract_second_string_arg(clean_source, "registerZeldaMusicQuiz")
    is_local_music = bool(re.search(r"\bregisterLocalMusicQuiz\s*\(", clean_source))

    helper_titre = None
    if register_itunes_artist:
        helper_titre = f"Musiques de {register_itunes_artist}"
    elif ace_subtitle is not None:
        helper_titre = (
            f"Trouver le personnage de Ace Attorney {ace_subtitle}"
            if ace_subtitle
            else "Trouver le personnage de Ace Attorney"
        )
    elif celebrite_subtitle is not None:
        helper_titre = f"Trouver la célébrité {celebrite_subtitle}"
    elif layton_title:
        helper_titre = f"Musiques de Professeur Layton {layton_title}"
    elif zelda_music_title:
        helper_titre = f"Musiques de Zelda {zelda_music_title}"

    titre = (
        extract_string_field(quiz_block, "name")
        or helper_titre
        or slug.replace("_", " ").capitalize()
    )
    description = (
        extract_string_field(quiz_block, "description")
        or f"Testez vos connaissances sur {titre} !"
    )
    image = f"images/{slug}.webp"
    layout = extract_string_field(quiz_block, "layout") or (
        "gd-img" if celebrite_subtitle is not None else None
    )

    # Détection automatique de l'artiste iTunes (propriété `itunesArtist`, `registerItunesQuiz` ou appel `chargerDiscographieItunes`)
    itunes_artist = extract_string_field(quiz_block, "itunesArtist") or register_itunes_artist
    if not itunes_artist:
        match_itunes = re.search(
            r"""chargerDiscographieItunes\s*\(\s*(?P<quote>['"])(?P<artist>(?:\\.|(?!(?P=quote)).)*)(?P=quote)""",
            quiz_block,
        )
        if match_itunes:
            itunes_artist = _unescape_js_string(match_itunes.group("artist")).strip()

    info = {
        "titre": titre,
        "image": image,
        "description": description,
        "jsFile": rel_path,
    }

    if itunes_artist:
        info["itunesArtist"] = itunes_artist

    # Détection automatique de la musique (propriété `music:`, fonction `getMusic:` ou helpers musicaux)
    if (
        register_itunes_artist
        or layton_title
        or zelda_music_title
        or is_local_music
        or re.search(r"""(?:["']music["']|\bmusic\b)\s*:""", clean_source)
        or re.search(r"\bgetMusic\s*:", quiz_block)
    ):
        info["music"] = True

    if layout:
        info["layout"] = layout

    if re.search(r"\bmoreTime\s*:\s*true\b", quiz_block):
        info["moreTime"] = True

    if re.search(r"""(?:["']blur["']|\bblur\b)\s*:\s*true\b""", quiz_block):
        info["blur"] = True

    return info


def main():
    if not QUIZ_DIR.is_dir():
        print(f"Dossier introuvable : {QUIZ_DIR}")
        sys.exit(1)

    files = sorted(p for p in QUIZ_DIR.rglob("quiz-*.js") if p.is_file())
    registry_quizzes = {}
    skipped = []

    for path in files:
        slug = path.stem.removeprefix("quiz-")
        if slug in EXCLUDE_FROM_REGISTRY:
            skipped.append((path, "exclu manuellement"))
            continue

        rel_path = path.relative_to(ROOT).as_posix()

        try:
            source = path.read_text(encoding="utf-8-sig")
        except Exception as exc:
            skipped.append((path, f"lecture impossible : {exc}"))
            continue

        clean_source = strip_comments(source)
        registry_quizzes[slug] = extract_quiz_info(clean_source, slug, rel_path)

    # Ajout des variantes manuelles (Pokémon gen 1..9 & all)
    registry_quizzes.update(EXTRA_QUIZZES)

    content = (
        "/* Fichier généré automatiquement par generer_quizzes.py */\n"
        "const quizzes = "
        + json.dumps(registry_quizzes, ensure_ascii=False, indent=2)
        + ";\n"
    )

    try:
        QUIZZES_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        QUIZZES_OUTPUT.write_text(content, encoding="utf-8")
    except Exception as exc:
        print(f"Erreur d'écriture de {QUIZZES_OUTPUT} : {exc}")
        sys.exit(1)

    print("=" * 50)
    print("GÉNÉRATION DES QUIZ TERMINÉE")
    print("=" * 50)
    print(f"Fichiers quiz trouvés : {len(files)}")
    print(f"Quiz générés dans {QUIZZES_OUTPUT.relative_to(ROOT)} : {len(registry_quizzes)}")

    if skipped:
        print("\nFichiers ignorés :")
        for skipped_path, reason in skipped:
            print(f" - {skipped_path.relative_to(ROOT)} : {reason}")


if __name__ == "__main__":
    main()