import requests
import os

python_dir = os.path.dirname(os.path.abspath(__file__))

headers = {
    "User-Agent": "Mozilla/5.0",
    "Content-Type": "application/json"
}

chaines = [
    "https://www.youtube.com/@OliviaRodrigo"
]


def get_channel_data(handle):
    url = "https://www.youtube.com/youtubei/v1/browse?key=AIzaSyFakeKeyJustToTrigger"

    payload = {
        "context": {
            "client": {
                "clientName": "WEB",
                "clientVersion": "2.2024.0"
            }
        },
        "browseId": handle
    }

    r = requests.post(url, json=payload, headers=headers)

    # ⚠️ fallback si bloqué
    if r.status_code != 200:
        print("Erreur HTTP :", r.status_code)
        return None

    return r.json()


def extract_logo_and_name(json_data):
    try:
        # navigation vers les infos (structure YouTube interne)
        tabs = json_data["header"]["c4TabbedHeaderRenderer"]

        name = tabs["title"]
        logo = tabs["avatar"]["thumbnails"][-1]["url"]

        return name, logo
    except Exception:
        return None, None


def download(url, path):
    r = requests.get(url)
    with open(path, "wb") as f:
        f.write(r.content)


for url in chaines:
    print("Traitement :", url)

    # on récupère le handle
    handle = url.split("@")[-1]

    data = get_channel_data(handle)

    if not data:
        print("Erreur API")
        continue

    name, logo = extract_logo_and_name(data)

    if not logo:
        print("Impossible de récupérer les infos")
        continue

    file_path = os.path.join(python_dir, f"{name}.png")

    download(logo, file_path)

    print("OK ->", file_path)

print("Terminé")