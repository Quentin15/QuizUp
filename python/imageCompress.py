import os
import subprocess

input_folder = "./img/Zelda Ocarina of Time/"
quality = 85  # qualité WebP lossy (0-100)

for filename in os.listdir(input_folder):
    # Traite uniquement les PNG et JPG
    if not filename.lower().endswith((".png", ".jpg", ".jpeg")):
        continue

    input_path = os.path.join(input_folder, filename)
    output_path = os.path.splitext(input_path)[0] + ".webp"

    # Commande ffmpeg pour convertir PNG -> WebP lossy
    cmd = [
        "ffmpeg",
        "-y",
        "-i", input_path,
        "-q:v", str(quality),  # qualité visuelle
        output_path
    ]

    result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if result.returncode != 0:
        print(f"Erreur pour {filename}:")
        print(result.stderr.decode())
    else:
        # Supprime le PNG original après conversion réussie
        os.remove(input_path)
        print(f"{filename} -> {os.path.basename(output_path)}")