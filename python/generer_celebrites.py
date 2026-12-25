#!/usr/bin/env python3
"""
Convertit le dataset CSV Pantheon (https://pantheon.world/data/datasets)
en un fichier unique `data/pantheon.js` trié par popularité (HPI décroissant).

À lancer depuis la racine du projet :
    python python/generer_celebrites.py
"""

from __future__ import annotations

from pathlib import Path
import csv
import json
import sys

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = Path(__file__).resolve().parent / "pantheon.csv"
OUT_PATH = ROOT / "data" / "pantheon.js"


def main() -> None:
    if not CSV_PATH.is_file():
        print(f"Fichier introuvable : {CSV_PATH}")
        sys.exit(1)

    rows: list[dict] = []
    skipped = 0

    with CSV_PATH.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            try:
                birthyear = int(float(row.get("birthyear") or 0))
                hpi = float(row.get("hpi") or 0)
            except ValueError:
                skipped += 1
                continue

            nom = (row.get("name") or "").strip()
            if not nom or not birthyear:
                skipped += 1
                continue

            slug = (row.get("slug") or "").strip()
            gender = (row.get("gender") or "").strip().upper()
            image = (row.get("image") or "").strip()
            occupation = (row.get("occupation") or "").strip().upper()

            item: dict = {
                "nom": nom,
                "birthyear": birthyear,
                "hpi": round(hpi, 2),
                "sexe": "F" if gender.startswith("F") else "M",
            }
            if slug:
                item["wiki"] = slug.replace("_", " ")
            if image:
                item["image"] = image
            if occupation:
                item["occupation"] = occupation

            rows.append(item)

    # Tri global par popularité Pantheon (HPI décroissant)
    rows.sort(key=lambda x: x["hpi"], reverse=True)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(
        "/* Fichier généré automatiquement par generer_celebrites.py */\n"
        "window.PANTHEON_DATA = "
        + json.dumps(rows, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )

    print("=" * 50)
    print("GÉNÉRATION DE PANTHEON.JS TERMINÉE")
    print("=" * 50)
    print(f"Célébrités exportées : {len(rows)}")
    print(f"Lignes ignorées      : {skipped}")
    print(f"Fichier généré       : {OUT_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()