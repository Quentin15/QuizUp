#!/usr/bin/env python3
"""Convertit les images PNG/JPG d'un dossier en WebP (supprime les originaux après succès)."""

from __future__ import annotations

from pathlib import Path
import argparse
import shutil
import subprocess
import sys

SUPPORTED_EXTS = {".png", ".jpg", ".jpeg"}


def convert_folder(input_folder: Path, quality: int = 85) -> None:
    if not shutil.which("ffmpeg"):
        print("Erreur : ffmpeg est introuvable dans le PATH.")
        sys.exit(1)

    if not input_folder.is_dir():
        print(f"Dossier introuvable : {input_folder}")
        sys.exit(1)

    converted = 0
    errors = 0

    for input_path in sorted(input_folder.iterdir()):
        if not input_path.is_file() or input_path.suffix.lower() not in SUPPORTED_EXTS:
            continue

        output_path = input_path.with_suffix(".webp")
        cmd = ["ffmpeg", "-y", "-i", str(input_path), "-q:v", str(quality), str(output_path)]

        result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8", errors="replace")
        if result.returncode != 0:
            errors += 1
            print(f"Erreur pour {input_path.name} :\n{result.stderr}")
        else:
            input_path.unlink()
            converted += 1
            print(f"{input_path.name} -> {output_path.name}")

    print(f"\nTerminé : {converted} image(s) convertie(s), {errors} erreur(s).")


def main() -> None:
    parser = argparse.ArgumentParser(description="Convertit des images PNG/JPG en WebP via ffmpeg.")
    parser.add_argument(
        "folder",
        nargs="?",
        type=Path,
        default=Path("./img/Zelda Ocarina of Time/"),
        help="Dossier contenant les images (défaut : ./img/Zelda Ocarina of Time/).",
    )
    parser.add_argument("-q", "--quality", type=int, default=85, help="Qualité WebP 0–100 (défaut : 85).")
    args = parser.parse_args()
    convert_folder(args.folder, args.quality)


if __name__ == "__main__":
    main()
