import subprocess
import os
import shutil  # <-- pour déplacer les fichiers

python_dir = os.path.dirname(os.path.abspath(__file__))
ytdlp_path = os.path.join(python_dir, "yt-dlp.exe")

def download_and_cut_audio(youtube_url, output_clip, start_time, duration):
    temp_audio = os.path.join(python_dir, "temp_audio.m4a")  # <-- utiliser m4a comme intermédiaire
    
    # Télécharger le meilleur audio et forcer m4a
    command_dl = [
        ytdlp_path,
        "-x",
        "--audio-format", "m4a",
        "--extractor-args", "youtube:player_client=android",
        "--no-check-certificates",
        "--user-agent", "Mozilla/5.0",
        "-o", temp_audio,
        youtube_url
    ]
    subprocess.run(command_dl, check=True)
    
    output_path = os.path.join(python_dir, output_clip)
    
    # Convertir / couper en Opus
    command_cut = [
        "ffmpeg",
        "-y",
        "-i", temp_audio,
        "-ss", str(start_time),
        "-t", str(duration),
        "-c:a", "libopus",
        "-b:a", "64k",
        output_path
    ]
    subprocess.run(command_cut, check=True)
    
    os.remove(temp_audio)

if __name__ == "__main__":
    youtube_jobs = [
        {
            "url": "https://youtu.be/I6OeAufKDBg?si=lw3UDTdNmRPHBVIy",
            "start": 88,
            "duration": 16,
            "title": "Logical 2",
            "artist": "Olivia Rodrigo"
        }
    ]

    # Génération des extraits
    for idx, job in enumerate(youtube_jobs, start=1):
        audio_clip = f"{job['title']}.opus"
        print(f"Traitement du lien {idx} : {job['url']} (start={job['start']}s, duration={job['duration']}s)")
        download_and_cut_audio(job['url'], audio_clip, job['start'], job['duration'])
        print(f"Extrait généré : {audio_clip}")
    
    for job in youtube_jobs:
        print(f'{{artist : "{job["artist"]}", music : "{job["title"]}"}}')

    # Déplacement dans ../sounds/Anglais/<Artist>/
    base_sounds_dir = os.path.join(python_dir, "..", "sounds", "Anglais")
    
    for job in youtube_jobs:
        artist_dir = os.path.join(base_sounds_dir, job["artist"])
        os.makedirs(artist_dir, exist_ok=True)  # crée le dossier si besoin
        source_file = os.path.join(python_dir, f"{job['title']}.opus")
        dest_file = os.path.join(artist_dir, f"{job['title']}.opus")
        shutil.move(source_file, dest_file)
        print(f"'{job['title']}.opus' déplacé vers '{artist_dir}'")

    print("Tous les extraits ont été générés et déplacés !")