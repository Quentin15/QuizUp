import os
import subprocess

# Dossier contenant les MP3
root_folder = os.path.abspath(os.path.join(os.path.dirname(__file__), "../sounds/")) # Choisir le dossier après sounds/

# Bitrate cible pour Opus
target_bitrate = "64k"  # suffisant pour 20s de musique

for dirpath, dirnames, filenames in os.walk(root_folder):
    for filename in filenames:
        if filename.lower().endswith(".mp3"):
            file_path = os.path.join(dirpath, filename)
            output_path = os.path.splitext(file_path)[0] + ".opus"
            
            # Conversion avec ffmpeg
            command = [
                "ffmpeg", "-y", "-i", file_path,
                "-c:a", "libopus",
                "-b:a", target_bitrate,
                output_path
            ]
            result = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            
            # Vérifier que le fichier de sortie a été créé
            if os.path.exists(output_path):
                os.remove(file_path)  # Supprime le MP3 original
                print(f"{filename} converti en {os.path.basename(output_path)} et MP3 supprimé")
            else:
                print(f"Erreur lors de la conversion de {filename}")