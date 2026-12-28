const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

const TIMER_COLOR_STOPS = [
  { stop: 1.0, color: [40, 167, 69] },
  { stop: 0.66, color: [255, 224, 102] },
  { stop: 0.33, color: [255, 152, 0] },
  { stop: 0.0, color: [220, 53, 69] }
];

const FR_DATE_FORMATTER = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/Paris'
});

/**
 * Échappe les caractères HTML spéciaux (protection XSS).
 * @param {*} str - Valeur à échapper.
 * @returns {string}
 */
function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => HTML_ESCAPES[c]);
}

/**
 * Mélange un tableau en place selon l'algorithme de Fisher-Yates.
 * @param {Array} array - Le tableau à mélanger.
 * @returns {Array} Le tableau mélangé.
 */
function shuffleArray(array) {
  if (!Array.isArray(array)) {
    console.error("shuffleArray: l'argument doit être un tableau.");
    return array;
  }
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Génère un tableau avec une valeur correcte et des valeurs uniques aléatoires.
 */
function generateUniqueArrayWithCorrect(size, correct, min, max, rule = 1) {
  if (Math.floor((max - min) / rule) < size - 1) {
    throw new Error("Pas assez de valeurs disponibles pour remplir le tableau");
  }

  const pool = [];
  for (let i = min; i <= max; i += rule) {
    if (i !== correct) pool.push(i);
  }

  const wrongs = pool.length <= size - 1 ? pool : shuffleArray(pool).slice(0, size - 1);
  wrongs.push(correct);
  return shuffleArray(wrongs);
}

/**
 * Calcule la couleur du timer en fonction du progrès (début vert, fin rouge).
 */
function getTimerColor(progress) {
  const clamped = Math.max(0, Math.min(1, progress));

  for (let i = 0; i < TIMER_COLOR_STOPS.length - 1; i++) {
    const start = TIMER_COLOR_STOPS[i];
    const end = TIMER_COLOR_STOPS[i + 1];
    if (clamped <= start.stop && clamped >= end.stop) {
      const t = 1 - (clamped - end.stop) / (start.stop - end.stop);
      const r = Math.round(start.color[0] + (end.color[0] - start.color[0]) * t);
      const g = Math.round(start.color[1] + (end.color[1] - start.color[1]) * t);
      const b = Math.round(start.color[2] + (end.color[2] - start.color[2]) * t);
      return `rgb(${r},${g},${b})`;
    }
  }

  const [r, g, b] = TIMER_COLOR_STOPS[TIMER_COLOR_STOPS.length - 1].color;
  return `rgb(${r},${g},${b})`;
}

/**
 * Convertit une date JJ/MM/AAAA en nombre pour comparaison.
 */
function dateToComparable(dateStr) {
  const [day, month, year] = dateStr.split('/');
  return Number(`${year}${month}${day}`);
}

/**
 * Sauvegarde le meilleur score pour une catégorie dans le localStorage.
 */
function saveRecord(categorie, score) {
  const date = FR_DATE_FORMATTER.format(new Date());
  let records = [];

  try {
    records = JSON.parse(localStorage.getItem('quizup-records') || '[]');
    if (!Array.isArray(records)) records = [];
  } catch {
    records = [];
  }

  const idx = records.findIndex(r => r.categorie === categorie);
  if (idx !== -1) {
    if (score > records[idx].score) {
      records[idx] = { categorie, score, date };
    }
  } else {
    records.push({ categorie, score, date });
  }

  records.sort((a, b) => b.score - a.score || dateToComparable(b.date) - dateToComparable(a.date));
  localStorage.setItem('quizup-records', JSON.stringify(records));
}

/**
 * Récupère la valeur du paramètre 'quiz' dans l'URL.
 */
function getQuizParam() {
  return new URLSearchParams(window.location.search).get('quiz');
}

/**
 * Formate une chaîne d'artistes séparés par '§' en une liste lisible en français.
 */
function formatArtists(artistString) {
  if (!artistString) return '';

  const artists = artistString
    .replace(/_$/, '.')
    .split('§')
    .map(a => a.trim())
    .filter(Boolean);

  if (artists.length <= 1) return artists[0] || '';
  if (artists.length === 2) return `${artists[0]} et ${artists[1]}`;
  return `${artists.slice(0, -1).join(', ')} et ${artists[artists.length - 1]}`;
}

/**
 * Gère un '@' final remplacé par '?'.
 */
function formatMusics(musicString) {
  return musicString ? musicString.replace(/@$/, '?') : '';
}

/**
 * Retourne n mauvaises réponses aléatoires différentes, excluant la bonne réponse.
 */
function getRandomWrongAnswers(arr, correct, n) {
  return shuffleArray(arr.filter(item => item !== correct)).slice(0, n);
}

/**
 * Génère un quiz à partir d'une liste d'items.
 */
function generateQuiz(itemList, {
  getQuestion,
  getCorrectAnswer,
  getWrongPool,
  getImage,
  getMusic,
  getPartition,
  formatAnswer = a => a,
  nWrong = 3
}) {
  return shuffleArray(itemList.map(item => {
    const correct = getCorrectAnswer(item);
    const uniqueWrongs = [...new Set(getWrongPool(itemList, item))].filter(w => w !== correct);
    const wrongs = uniqueWrongs.length <= nWrong
      ? uniqueWrongs
      : shuffleArray(uniqueWrongs).slice(0, nWrong);

    const allAnswersRaw = shuffleArray([correct, ...wrongs]);
    const questionObj = {
      question: getQuestion(item),
      answers: allAnswersRaw.map(formatAnswer),
      correct: allAnswersRaw.indexOf(correct)
    };

    if (getImage) questionObj.image = getImage(item);
    if (getMusic) questionObj.music = getMusic(item);
    if (getPartition) questionObj.partition = getPartition(item);
    return questionObj;
  }));
}

/**
 * Crée et configure un objet Audio.
 */
function createAudio(src, volume = 1) {
  const audio = new Audio(src);
  audio.volume = volume;
  audio.preload = 'auto';
  audio.load();
  return audio;
}

/**
 * Récupère l'image à jour d'une page Wikipédia depuis son URL.
 */
async function fetchWikiImage(wikiUrl, apiBase = typeof baseUrl !== 'undefined' ? baseUrl : 'https://fr.wikipedia.org/api/rest_v1/page/summary/') {
  const title = wikiUrl?.split('/wiki/')[1];
  if (!title) return null;

  try {
    const res = await fetch(`${apiBase}${title}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.originalimage?.source || json.thumbnail?.source || null;
  } catch {
    return null;
  }
}

/**
 * Effectue une requête HTTP via JSONP encapsulée dans une Promise.
 * Permet de contourner les restrictions CORS lors d'un appel à l'API iTunes
 * depuis un fichier local (file://) ou un serveur statique sans backend.
 *
 * @param {string} url - L'URL complète de l'API iTunes (sans le paramètre &callback=).
 * @returns {Promise<Object>} Les données JSON retournées par l'API.
 */
function fetchItunesJSONP(url, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
        const callbackName = "itunesCallback_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
        const script = document.createElement("script");
        script.id = callbackName;
        let settled = false;

        const cleanup = () => {
            clearTimeout(timer);
            delete window[callbackName];
            script.remove();
        };

        const timer = setTimeout(() => {
            if (settled) return;
            settled = true;
            cleanup();
            reject(new Error("timeout"));
        }, timeoutMs);

        window[callbackName] = function (response) {
            if (settled) return;
            settled = true;
            cleanup();
            resolve(response);
        };

        script.onerror = function () {
            if (settled) return;
            settled = true;
            cleanup();
            reject(new Error("Erreur réseau lors de l'appel à l'API iTunes"));
        };

        script.src = `${url}&callback=${callbackName}`;
        document.body.appendChild(script);
    });
}

/**
 * Nettoie un titre de chanson retourné par iTunes pour l'affichage dans le quiz.
 * Supprime les mentions entre parenthèses/crochets (y compris imbriquées)
 * ainsi que les suffixes de réédition après un tiret (ex: "- Remastered", "- Radio Edit").
 *
 * @param {string} titre - Le titre brut fourni par l'API iTunes.
 * @returns {string} Le titre nettoyé et prêt à être affiché comme réponse.
 */
function nettoyerTitre(titre) {
    let propre = titre || "";
    let precedent;

    // Supprime les parenthèses/crochets même imbriqués
    do {
        precedent = propre;
        propre = propre.replace(/\([^()]*\)|\[[^[\]]*\]/g, "");
    } while (propre !== precedent);

    return propre
        .replace(/\s*-\s*(remaster(ed)?|mono|stereo|single version|album version|radio edit|bonus track|demo|anniversary|deluxe|edition|\d{4}).*$/i, "")
        .replace(/["'«»)\]]+\s*$/, "")
        .replace(/\s+/g, " ")
        .trim();
}

/**
 * Génère une clé de comparaison normalisée pour détecter et éliminer les doublons.
 * Met en minuscules, supprime les accents, remplace "&" par "and" et retire
 * tous les espaces et caractères spéciaux (ex: "Rock & Roll" et "Rock and Roll" -> "rockandroll").
 *
 * @param {string} titre - Le titre de la chanson (déjà nettoyé de préférence).
 * @returns {string} La clé normalisée alphanumérique.
 */
function cleDeduplication(titre) {
    return titre
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]/g, "");
}

/**
 * Récupère les chansons studio les plus connues d'un artiste via l'API iTunes.
 * Inclut pour chaque titre le nom nettoyé, l'extrait audio (30 s) et la pochette d'album.
 *
 * @async
 * @param {string} artistName - Le nom exact de l'artiste ou du groupe (ex: "Led Zeppelin").
 * @param {string} [country="FR"] - Le code pays du catalogue iTunes (ex: "FR", "US", "GB", "JP").
 * @param {number} [maxTracks=50] - Nombre maximum de titres les plus populaires à conserver.
 * @returns {Promise<Array<{music: string, previewUrl: string, image: string|null}>>}
 * @throws {Error} Si l'artiste est introuvable ou en cas d'erreur réseau.
 */
async function chargerDiscographieItunes(artistName, country = "FR", maxTracks = 50) {
    // 1. Trouver l'ID officiel de l'artiste
    const artistRes = await fetchItunesJSONP(
        `https://itunes.apple.com/search?term=${encodeURIComponent(artistName)}&country=${country}&entity=musicArtist&limit=1`
    );
    if (!artistRes.results || artistRes.results.length === 0) {
        throw new Error(`Artiste introuvable sur iTunes : ${artistName}`);
    }
    const artistId = artistRes.results[0].artistId;

    // 2. Récupérer ses chansons (triées par popularité)
    const songsRes = await fetchItunesJSONP(
        `https://itunes.apple.com/lookup?id=${artistId}&country=${country}&entity=song&limit=200`
    );

    const motsExclus = [
        "live", "remix", "karaoké", "karaoke", "medley", "acoustic",
        "tour", "concert", "instrumental", "tribute", "cover", "demo", "session"
    ];
    const vus = new Set();

    return (songsRes.results || [])
        .filter(item => {
            if (item.wrapperType !== "track" || !item.previewUrl) return false;
            if (item.artistId !== artistId) return false;

            const titre = (item.trackName || "").toLowerCase();
            const album = (item.collectionName || "").toLowerCase();
            return !motsExclus.some(mot => titre.includes(mot) || album.includes(mot));
        })
        .map(item => {
            const titre = nettoyerTitre(item.trackName);
            return {
                music: titre ? titre.charAt(0).toUpperCase() + titre.slice(1) : '',
                previewUrl: item.previewUrl,
                image: item.artworkUrl100
                    ? item.artworkUrl100.replace("100x100", "600x600")
                    : null
            };
        })
        .filter(item => {
            const cle = cleDeduplication(item.music);
            if (!cle || vus.has(cle)) return false;
            vus.add(cle);
            return true;
        })
        .slice(0, maxTracks);
}

/**
 * Récupère l'URL de la pochette d'album la plus représentative d'un artiste sur iTunes.
 *
 * @async
 * @param {string} artistName - Le nom de l'artiste (ex: "Queen").
 * @param {string} [country="FR"] - Le code pays du catalogue iTunes.
 * @returns {Promise<string|null>} L'URL de la pochette en 600x600 ou null si introuvable.
 */
async function getImageArtisteItunes(artistName, country = "FR") {
    try {
        const res = await fetchItunesJSONP(
            `https://itunes.apple.com/search?term=${encodeURIComponent(artistName)}&country=${country}&media=music&entity=song&attribute=artistTerm&limit=5`
        );

        if (res.results && res.results.length > 0) {
            // On prend en priorité un résultat dont le nom d'artiste correspond exactement
            const target = artistName.toLowerCase();
            const exact = res.results.find(r => (r.artistName || "").toLowerCase() === target) || res.results[0];

            if (exact.artworkUrl100) {
                return exact.artworkUrl100.replace("100x100", "600x600");
            }
        }
        console.warn("Aucune image iTunes trouvée pour :", artistName, res);
    } catch (e) {
        console.warn("Impossible de récupérer la pochette iTunes pour :", artistName, e);
    }
    return null;
}

function registerImageQuiz(id, {
  name,
  layout = "tgd-img",
  baseUrl = "",
  question,
  questionsByType = {},
  defaultQuestion = "Qui est-ce ?",
  items,
  loadItems,
  resolveItem,
  getImage,
  getWrongPool
}) {
  const defaultGetImage = (item) => {
    if (!item.image) return null;
    return item.image.startsWith("http") ? item.image : `${baseUrl}${item.image}`;
  };

  const defaultGetWrongPool = (list, current) =>
    list
      .filter(
        (i) =>
          (!current.type || i.type === current.type) &&
          i.nom !== current.nom &&
          !(current.excluded || []).includes(i.nom)
      )
      .map((i) => i.nom);

  window.allQuizzes = window.allQuizzes || {};
  window.allQuizzes[id] = {
    name,
    layout,
    async generateQuizQuestions() {
      if (!this._data) {
        const rawItems = loadItems ? await loadItems() : items;
        if (resolveItem) {
          const results = await Promise.all(
            rawItems.map(async (item) => {
              const res = await resolveItem(item);
              if (!res) {
                console.warn("Image non trouvée :", item.fr || item.nom, item.en ? `(${item.en})` : "");
              }
              return res;
            })
          );
          this._data = results.filter(Boolean);
        } else {
          this._data = rawItems;
        }
      }

      window.quizQuestions = generateQuiz(this._data, {
        getQuestion: (item) =>
          item.question || question || questionsByType[item.type] || defaultQuestion,
        getCorrectAnswer: (item) => item.nom,
        getWrongPool: getWrongPool || defaultGetWrongPool,
        getImage: getImage || defaultGetImage
      });
    }
  };
}

const DEFAULT_MUSIC_QUESTIONS = {
  personnage: "Qui a cette musique pour thème ?",
  evenement: "À quelle occasion peut-on entendre cette musique ?",
  lieu: "Où peut-on entendre cette musique ?",
  melodie: "Quelle est cette mélodie ?"
};

function registerMusicQuiz(id, {
  name,
  baseUrl = "",
  items,
  loadItems,
  questionsByType = {},
  defaultQuestion = "Quelle est cette musique ?",
  defaultDuration = 20,
  getCorrectAnswer = (item) => item.nom,
  getWrongPool = (list, item) =>
    list
      .filter((i) => i.type === item.type && i.nom !== item.nom)
      .map((i) => i.nom),
  getMusic,
  formatAnswer
}) {
  const mergedQuestions = { ...DEFAULT_MUSIC_QUESTIONS, ...questionsByType };

  const defaultGetMusic = (item) =>
    item.music
      ? {
          url:
            item.music.includes("sounds/") || item.music.startsWith("http")
              ? item.music
              : `${baseUrl}${item.music}`,
          start: item.start || 0,
          duree: item.duree || defaultDuration
        }
      : null;

  window.allQuizzes = window.allQuizzes || {};
  window.allQuizzes[id] = {
    name,
    async generateQuizQuestions() {
      if (!this._musicList) {
        this._musicList = loadItems ? await loadItems() : items;
      }

      window.quizQuestions = generateQuiz(this._musicList, {
        getQuestion: (item) =>
          item.question || mergedQuestions[item.type] || defaultQuestion,
        getCorrectAnswer,
        getWrongPool,
        getMusic: getMusic || defaultGetMusic,
        getPartition: (item) => item.partition || null,
        ...(formatAnswer ? { formatAnswer } : {})
      });
    }
  };
}

/**
 * Enregistre un quiz combinant plusieurs types de questions à partir d'un même tableau data.
 * @param {string} id - Identifiant du quiz dans window.allQuizzes.
 * @param {object} config
 * @param {string} config.name - Nom affiché du quiz.
 * @param {Array<object>} config.items - Tableau de données (data).
 * @param {Array<object>} config.questionTypes - Liste des règles de génération par type de question.
 */
function registerMultiQuiz(id, { name, items, questionTypes }) {
  window.allQuizzes = window.allQuizzes || {};
  window.allQuizzes[id] = {
    name,
    async generateQuizQuestions() {
      const quizQuestions = questionTypes.flatMap((type) =>
        generateQuiz(
          items.filter(type.applies),
          {
            getQuestion: type.getQuestion,
            getCorrectAnswer: type.getCorrectAnswer,
            getWrongPool: type.getWrongPool,
            getImage: type.getImage
          }
        )
      );

      // Si une image est une Promise (fonction async comme resolveZeldaLocationImage), on la résout ici
      const resolvedQuestions = await Promise.all(
        quizQuestions.map(async (q) => {
          const img =
            q.image && typeof q.image.then === "function"
              ? await q.image
              : q.image;

          // Si resolveZeldaLocationImage renvoie un objet { image: "..." } ou { url: "..." }
          const imageUrl =
            typeof img === "string" ? img : img?.image || img?.url || img?.src || img;

          return { ...q, image: imageUrl };
        })
      );

      window.quizQuestions = shuffleArray(resolvedQuestions);
    }
  };
}