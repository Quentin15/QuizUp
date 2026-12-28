const BASE_LINK = "category.html?quiz=";
const BASE_IMAGE = "images/";
const IMAGE_EXT = ".webp";

// =========================
// Données
// =========================
const categories = [
  {
    nom: "Pokémon",
    image: "trouver_pokemon_all",
    sousCategories: [
      {
        nom: "Trouver le Pokémon",
        image: "trouver_pokemon_all",
        sousCategories: [
          { nom: "Toute génération", lien: "trouver_pokemon_all" },
          { nom: "1ère génération", lien: "trouver_pokemon_gen_1" },
          { nom: "2ème génération", lien: "trouver_pokemon_gen_2" },
          { nom: "3ème génération", lien: "trouver_pokemon_gen_3" },
          { nom: "4ème génération", lien: "trouver_pokemon_gen_4" },
          { nom: "5ème génération", lien: "trouver_pokemon_gen_5" },
          { nom: "6ème génération", lien: "trouver_pokemon_gen_6" },
          { nom: "7ème génération", lien: "trouver_pokemon_gen_7" },
          { nom: "8ème génération", lien: "trouver_pokemon_gen_8" },
          { nom: "9ème génération", lien: "trouver_pokemon_gen_9" }
        ]
      },
      {
        nom: "Musiques de Pokémon",
        image: "musique_pokemon_gen_1",
        sousCategories: [
          { nom: "Pokémon Rouge, Vert, Jaune et Bleu", lien: "musique_pokemon_gen_1" }
        ]
      },
    ]
  },
  {
    nom: "Culture Générale",
    image: "drapeau",
    sousCategories: [
      { nom: "Drapeaux", lien: "drapeau" },
      { nom: "Capitales", lien: "capitale" },
      { nom: "Pays de l'ONU", lien: "pays" },
      { nom: "Départements français", lien: "departement" },
      { nom: "Conjugaison française", lien: "conjugaison" },
      { nom: "Littérature française du XXe siècle", lien: "litterature_fr_XXe" },
      { nom: "Tableau périodique des éléments", lien: "tableau_periodique" }
    ]
  },
  {
    nom: "Zelda",
    image: "personnage_zelda_oot",
    sousCategories: [
      {
        nom: "Personnages de Zelda",
        image: "personnage_zelda_oot",
        sousCategories: [
          { nom: "Zelda Ocarina Of Time", lien: "personnage_zelda_oot" },
          { nom: "Zelda Majora's Mask", lien: "personnage_zelda_mm" },
          { nom: "Zelda The Wind Waker", lien: "personnage_zelda_ww" },
          { nom: "Zelda Spirit Tracks", lien: "personnage_zelda_st" },
          { nom: "Zelda Skyward Sword", lien: "personnage_zelda_ss" },
          { nom: "Zelda Twilight Princess", lien: "personnage_zelda_tp" },
        ]
      },
      {
        nom: "Musiques de Zelda",
        image: "musique_zelda_oot",
        sousCategories: [
          { nom: "Zelda Ocarina Of Time", lien: "musique_zelda_oot" },
          { nom: "Zelda Majora's Mask", lien: "musique_zelda_mm" },
          { nom: "Zelda The Wind Waker", lien: "musique_zelda_ww" },
          { nom: "Zelda Skyward Sword", lien: "musique_zelda_ss" },
          { nom: "Zelda Spirit Tracks", lien: "musique_zelda_st" },
        ]
      },
      {
        nom: "Lieux de Zelda",
        image: "lieu_zelda_oot",
        sousCategories: [
          { nom: "Zelda Ocarina Of Time", lien: "lieu_zelda_oot"},
          { nom: "Zelda Majora's Mask", lien: "lieu_zelda_mm"}
        ]
      },
    ]
  },
  {
    nom: "Musiques anglaises",
    image: "musique_ang",
    sousCategories: [
      { nom: "Musiques anglaises", lien: "musique_ang" },
      { nom: "Chanteurs anglais", lien: "chanteur_ang" },
      { nom: "Albums anglais", lien: "album_ang" },
      { nom: "Led Zeppelin", lien: "led_zeppelin", itunesArtist: "Led Zeppelin" },
      { nom: "Pink Floyd", lien: "pink_floyd", itunesArtist: "Pink Floyd" },
      { nom: "Depeche Mode", lien: "depeche_mode", itunesArtist: "Depeche Mode" },
      { nom: "Olivia Rodrigo", lien: "olivia_rodrigo", itunesArtist: "Olivia Rodrigo" },
      { nom: "Queen", lien: "queen", itunesArtist: "Queen" }
    ]
  },
  {
    nom: "Musiques françaises",
    image: "musique_fr",
    sousCategories: [
      { nom: "Musiques françaises des années 2000", lien: "musique_fr_2000s" },
      { nom: "Musiques françaises des années 2010", lien: "musique_fr_2010s" },
      { nom: "Trouver l'artiste ayant chanté en 2010", lien: "chanteur_fr_2010s" },
      { nom: "Niagara", lien: "niagara", itunesArtist: "Niagara" },
      { nom: "Calogero", lien: "calogero", itunesArtist: "Calogero" },
      { nom: "Jean-Jacques Goldman", lien: "goldman", itunesArtist: "Jean-Jacques Goldman" },
      { nom: "Grégory Lemarchal", lien: "lemarchal", itunesArtist: "Grégory Lemarchal" }
    ]
  },
  {
    nom: "F-Zero X",
    image: "f_zero_x",
    sousCategories: [
      { nom: "F-Zero X", lien: "f_zero_x" },
      { nom: "Musiques de F-Zero X", lien: "musique_f_zero_x" },
    ]
  },
  {
    nom: "Professeur Layton",
    image: "musique_layton_mm",
    sousCategories: [
      { nom: "Professeur Layton et le Masque des Miracles", lien: "musique_layton_mm" },
      { nom: "Professeur Layton et l'Héritage des Aslantes", lien: "musique_layton_ha" }
    ]
  },
  {
    nom: "Ghost Trick",
    image: "personnage_ghost_trick",
    sousCategories: [
      { nom: "Musiques de Ghost Trick", lien: "musique_ghost_trick" },
      { nom: "Personnages de Ghost Trick", lien: "personnage_ghost_trick"}
    ]
  },
  {
    nom: "Célébrités",
    image: "celebrite",
    sousCategories: [
      { nom: "0 – 2023", lien: "celebrite" },
      { nom: "XXe siècle", lien: "celebrite_XXe" },
      { nom: "XXIe siècle", lien: "celebrite_XXIe" },
    ]
  },
  {
    nom: "Auteurs",
    image: "auteur",
    sousCategories: [
      { nom: "Stephen King", lien: "stephen_king" }
    ]
  },
  {
    nom: "Mathématiques",
    image: "maths",
    sousCategories: [
      { nom: "Mathématiques", lien: "maths" },
      { nom: "Opérations", lien: "operation_maths" }
    ]
  },
  {
    nom: "Spartan Total Warrior",
    image: "spartan",
    sousCategories: [
      { nom: "Musiques de Spartan Total Warrior", lien: "musique_spartan" }
    ]
  },
  {
    nom: "Geist",
    image: "musique_geist",
    sousCategories: [
      { nom: "Musiques de Geist", lien: "musique_geist" }
    ]
  },
  {
    nom: "Consoles",
    image: "console_nintendo",
    sousCategories: [
      { nom: "Consoles de Nintendo", lien: "console_nintendo" }
    ]
  },
  {
    nom: "Ace Attorney",
    image: "ace_attorney",
    sousCategories: [
      { nom: "Personnages de Ace Attorney", lien: "personnage_ace_attorney_aa" },
      { nom: "Personnages de Ace Attorney Justice For All", lien: "personnage_ace_attorney_aa2" },
      { nom: "Personnages de Ace Attorney Trials And Tribulations", lien: "personnage_ace_attorney_aa3" },
      { nom: "Personnages de Ace Attorney Apollo Justice", lien: "personnage_ace_attorney_aa4" },
      { nom: "Personnages de Ace Attorney Dual Destinies", lien: "personnage_ace_attorney_aa5" }
    ]
  },
  {
    nom: "Autres",
    image: "alan_turing",
    sousCategories: [
      { nom: "Alan Turing", lien: "alan_turing" },
      { nom: "Joueurs du podium du ballon d'or (1980 – 2024)", lien: "ballon_or_1980_2024" },
      { nom: "Personnages de Clash Royal", lien: "personnage_clash_royal" },
      { nom: "Logos de YouTubers français", lien: "ytb_fr" },
    ]
  }
];

// =========================
// Sélecteurs
// =========================
const grid = document.querySelector('.quizup-grid');
const backBtn = document.getElementById('back-btn');
const title = document.querySelector('h1');

// =========================
// Helpers
// =========================
const createCard = ({ nom, image, lien, itunesArtist }, onClick) => {
  const card = document.createElement('a');
  card.className = 'quizup-card';

  const imgName = image || lien;
  card.href = lien ? BASE_LINK + lien : "#";

  const img = document.createElement('img');
  img.alt = nom;
  img.loading = 'lazy';

  if (itunesArtist && typeof getImageArtisteItunes === 'function') {
    // On ne charge pas le .webp local pour éviter ERR_FILE_NOT_FOUND
    getImageArtisteItunes(itunesArtist).then(url => {
      if (url) {
        img.src = url;
      } else {
        img.src = BASE_IMAGE + imgName + IMAGE_EXT;
      }
    });
  } else {
    img.src = BASE_IMAGE + imgName + IMAGE_EXT;
  }

  const titleDiv = document.createElement('div');
  titleDiv.className = 'quizup-title';
  titleDiv.textContent = nom;

  card.appendChild(img);
  card.appendChild(titleDiv);

  if (onClick) {
    card.addEventListener('click', onClick);
  }

  return card;
};

const clearGrid = () => {
  grid.textContent = '';
};

// =========================
// Affichage catégories
// =========================
function showCategories() {
  clearGrid();
  backBtn.style.display = 'none';
  title.textContent = "Choisir une catégorie de quiz";

  const fragment = document.createDocumentFragment();

  categories.forEach(cat => {
    const card = createCard(
      { nom: cat.nom, image: cat.image },
      (e) => {
        e.preventDefault();
        showSubcategories(cat);
      }
    );
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

// =========================
// Affichage sous-catégories
// =========================
function showSubcategories(cat) {
  clearGrid();
  backBtn.style.display = 'inline-block';
  title.textContent = cat.nom;

  const fragment = document.createDocumentFragment();

  cat.sousCategories.forEach(sub => {
    const hasSub = sub.sousCategories && sub.sousCategories.length > 0;
    fragment.appendChild(createCard(
      { nom: sub.nom, image: sub.image, lien: sub.lien, itunesArtist: sub.itunesArtist },
      hasSub ? (e) => {
        e.preventDefault();
        showSubcategories(sub);
      } : null
    ));
  });

  grid.appendChild(fragment);
}

// =========================
// Events
// =========================
backBtn.addEventListener('click', showCategories);

// =========================
// Init
// =========================
showCategories();