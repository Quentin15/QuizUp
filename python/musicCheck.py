
import requests
from bs4 import BeautifulSoup
# --- Playlist ---
songs = [
    {"artist": "Soprano", "music": "Roule"},
    {"artist": "Kendji Girac", "music": "Les yeux de la Mama"},
    {"artist": "Vianney", "music": "Je m'en vais"},
    {"artist": "Louane", "music": "Jour 1"},
    {"artist": "Hoshi", "music": "Ta marinière"},
    {"artist": "Bigflo et Oli", "music": "Dommage"},
    {"artist": "Amir", "music": "J'ai cherché"},
    {"artist": "Christophe Maé", "music": "Il est où le bonheur"},
    {"artist": "Joyce Jonathan § Vianney", "music": "Les filles d'aujourd'hui"},
    {"artist": "Élisa Tovati § Tom Dice", "music": "Il nous faut"},
    {"artist": "Calogero", "music": "Le portrait"},
    {"artist": "Zaz", "music": "On ira"},
    {"artist": "Zaz", "music": "Je veux"},
    {"artist": "Stromae", "music": "Formidable"},
    {"artist": "Kyo", "music": "Le Graal"},
    {"artist": "Max Boublil", "music": "J'aime les moches"},
    {"artist": "Emmanuel Moire", "music": "Beau malheur"},
    {"artist": "Stromae", "music": "Papaoutai"},
    {"artist": "Vianney", "music": "Pas là"},
    {"artist": "Louane", "music": "Avenir"},
    {"artist": "Calogero", "music": "Un jour au mauvais endroit"},
    {"artist": "Trois Cafés Gourmands", "music": "À nos souvenirs"},
    {"artist": "Angèle", "music": "Taxi"},
    {"artist": "Vianney", "music": "Beau-papa"},
    {"artist": "Amel Bent", "music": "Ma philosophie"},
    {"artist": "Calogero", "music": "Nathan"},
    {"artist": "Louise Attaque", "music": "Je t'emmène au vent"},
    {"artist": "Maëlle", "music": "Toi"},
    {"artist": "Gaël Faye", "music": "Tôt le matin"},
    {"artist": "Clémentine § Oscar Anton", "music": "Nuit d'été"},
    {"artist": "Orelsan", "music": "Épiphanie"},
    {"artist": "Ben Mazué", "music": "Quand je marche"},
    {"artist": "Jérémy Frérot § Ben Mazué", "music": "Gaffe aux autres"}
]


HEADERS = {"User-Agent": "SingleDateLookup/1.0 (contact: mon_email@example.com)"}

def get_singles_with_rowspan(url):
    r = requests.get(url, headers=HEADERS)
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")

    singles = []

    # Chercher le header "Single" (ou "Singles")
    singles_header = None
    for header in soup.find_all(["h2", "h3"]):
        if "Single" in header.text:
            singles_header = header
            break

    if not singles_header:
        return singles

    table = singles_header.find_next("table", {"class": "wikitable"})
    if not table:
        return singles

    current_year = None
    rowspan_count = 0  # combien de lignes restantes pour cette année

    for row in table.find_all("tr")[1:]:  # ignorer l'entête
        cols = row.find_all("td")
        if not cols:
            continue

        # Titre = première colonne
        title = cols[0].get_text(strip=True).strip('"')

        # Vérifier la deuxième colonne pour l'année
        year_td = cols[1]
        year_text = year_td.get_text(strip=True) if year_td else None

        if year_text:
            current_year = year_text.split()[0][:4]  # prendre seulement l'année YYYY
            rowspan_attr = year_td.get("rowspan")
            rowspan_count = int(rowspan_attr) if rowspan_attr else 1
        elif rowspan_count == 0:
            # au cas où aucune année n'a encore été définie
            current_year = None

        if current_year:
            singles.append((title, current_year))

        if rowspan_count > 0:
            rowspan_count -= 1  # décrémenter le nombre de lignes restantes

    return singles

# Exemple avec Vianney
url = "https://fr.wikipedia.org/wiki/Discographie_de_Vianney"
singles = get_singles_with_rowspan(url)
for title, year in singles:
    print(title, "->", year)