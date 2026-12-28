// ============================================================================
// 1. CONFIGURATION GLOBALE ZELDA
// ============================================================================

const API_WIKI_EN = "https://zeldawiki.wiki/w/api.php";
const API_FANDOM_FR = "https://zelda.fandom.com/fr/api.php";
const BASE_EXCLUDE_TERMS = [
  "map", "carte", "icon", "icône", "sprite", "logo",
  "artwork", "concept", "render", "model", "modèle",
  "remake", "hd", "badge", "thumb", "key"
];
const ZELDA_GAME_TAGS = {
  OoT: { primary: ["OoT"], fallback: ["OoT3D"] },
  MM: { primary: ["MM"], fallback: ["MM3D"] },
  WW: { primary: ["TWW", "WW"], fallback: ["TWWHD", "WWHD"] },
  TWW: { primary: ["TWW", "WW"], fallback: ["TWWHD", "WWHD"] },
  TP: { primary: ["TP"], fallback: ["TPHD"] },
  SS: { primary: ["SS"], fallback: ["SSHD"] },
  ST: { primary: ["ST"], fallback: [] },
  PH: { primary: ["PH"], fallback: [] },
  BotW: { primary: ["BotW"], fallback: [] },
  TotK: { primary: ["TotK"], fallback: [] },
  ALttP: { primary: ["ALttP"], fallback: [] },
  ALBW: { primary: ["ALBW"], fallback: [] },
  TMC: { primary: ["TMC"], fallback: [] },
  LA: { primary: ["LA"], fallback: ["LANS"] },
  EoW: { primary: ["EoW"], fallback: [] }
};
const ALL_ZELDA_TAG_TERMS = [
  ...new Set(
    Object.values(ZELDA_GAME_TAGS).flatMap((cfg) => [...cfg.primary, ...cfg.fallback])
  )
].map((t) => t.toLowerCase());
const SVG_NS = "http://www.w3.org/2000/svg";

function getZeldaGameTagConfig(gameTag = "OoT") {
  const key = Object.keys(ZELDA_GAME_TAGS).find(
    (k) => k.toLowerCase() === String(gameTag || "").toLowerCase()
  );
  if (key) return ZELDA_GAME_TAGS[key];
  const tag = String(gameTag || "OoT").trim();
  const base = tag.replace(/(3D|HD)$/i, "");
  return { primary: [base], fallback: [`${base}3D`, `${base}HD`] };
}

function buildZeldaTagMatchers(gameTag = "OoT") {
  const { primary, fallback } = getZeldaGameTagConfig(gameTag);
  const toRegex = (tag) => new RegExp(`^File:${tag}[_\\s]`, "i");
  const primaryRegexes = primary.map(toRegex);
  const fallbackRegexes = fallback.map(toRegex);
  const matchesPrimary = (title) => primaryRegexes.some((re) => re.test(title));
  const matchesFallback = (title) => fallbackRegexes.some((re) => re.test(title));
  return {
    primary,
    fallback,
    matchesPrimary,
    matchesFallback,
    matchesAny: (title) => matchesPrimary(title) || matchesFallback(title)
  };
}

function buildZeldaExcludeRegex(gameTag = "OoT") {
  const { primary, fallback } = getZeldaGameTagConfig(gameTag);
  const allowed = new Set([...primary, ...fallback].map((t) => t.toLowerCase()));
  const otherTags = ALL_ZELDA_TAG_TERMS.filter((t) => !allowed.has(t));
  const terms = [...BASE_EXCLUDE_TERMS, ...otherTags];
  return new RegExp(`(\\b|_)(${terms.join("|")})(\\b|_)`, "i");
}

const OCARINA_NOTES = {
  B: { heightClass: "height-b", rotation: "180deg" },
  D: { heightClass: "height-d", rotation: "90deg" },
  G: { heightClass: "height-g", rotation: "-90deg" },
  H: { heightClass: "height-h", rotation: "0deg" }
};

const WIND_WAKER_FILLS = {
  H: { d: "M20 2 L38 20 L2 20 Z", cx: 20, cy: 13 },
  B: { d: "M20 38 L38 20 L2 20 Z", cx: 20, cy: 27 },
  D: { d: "M38 20 L20 38 L20 2 Z", cx: 27, cy: 20 },
  G: { d: "M2 20 L20 2 L20 38 Z", cx: 13, cy: 20 }
};

const SPIRIT_NOTES = {
  V: { color: "#9ED71F", className: "height-green" },
  G: { color: "#D5D5D5", className: "height-grey" },
  B: { color: "#83D7CD", className: "height-blue" },
  O: { color: "#ED7634", className: "height-orange" },
  J: { color: "#EEF34B", className: "height-yellow" },
  P: { color: "#C4A5DB", className: "height-purple" }
};

// ============================================================================
// 2. HELPERS D'ENREGISTREMENT DE QUIZ
// ============================================================================

/**
 * Enregistre un quiz musical Zelda en s'appuyant sur registerMusicQuiz.
 * @param {string} slug - Identifiant court du jeu (ex: "mm", "oot", "ss").
 * @param {string} title - Nom du jeu (ex: "Majora's Mask").
 * @param {string} baseUrl - URL de base des MP3 pour cet album.
 * @param {Array<object>} items - Tableau des musiques (data).
 * @param {object} [extraQuestions={}] - Surcharges ou types de questions supplémentaires.
 */
function registerZeldaMusicQuiz(slug, title, baseUrl, items, extraQuestions = {}) {
  registerMusicQuiz(`musique_zelda_${slug}`, {
    name: `Musiques de Zelda ${title}`,
    baseUrl,
    items,
    questionsByType: {
      personnage: "Qui a cette musique pour thème ?",
      evenement: "À quelle occasion peut-on entendre cette musique ?",
      lieu: "Où peut-on entendre cette musique ?",
      melodie: "Quelle est cette mélodie ?",
      ...extraQuestions
    }
  });
}

// ============================================================================
// 3. HELPERS DE PARTITIONS (OCARINA, WIND WAKER, SPIRIT TRACKS)
// ============================================================================

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
}

function getPartitionBox(withStaffLines = true) {
  const container = document.querySelector(".quiz-partition");
  if (!container) return null;

  container.innerHTML = withStaffLines
    ? `<div id="notes">
         <div class="line line1"></div>
         <div class="line line2"></div>
         <div class="line line3"></div>
         <div class="line line4"></div>
         <div id="notes-box"></div>
       </div>`
    : `<div class="windwaker-notes">
         <div class="windwaker-notes-box"></div>
       </div>`;

  return container.querySelector(withStaffLines ? "#notes-box" : ".windwaker-notes-box");
}

function renderOcarinaPartition(q) {
  if (!q.partition) return;
  const notesBox = getPartitionBox(true);
  if (!notesBox) return;

  q.partition.split("").forEach((note, i) => {
    const el = document.createElement("span");
    el.setAttribute("data-x", i);

    if (note === "A") {
      el.className = "ocarina-note note-blue height-a";
      el.innerHTML = `<span class="a-label">A</span>`;
    } else {
      const cfg = OCARINA_NOTES[note] || { heightClass: "height-a", rotation: "0deg" };
      el.className = `ocarina-note ${cfg.heightClass}`;
      const svg = createSvgEl("svg", { class: "triangle-svg", viewBox: "0 0 22 22" });
      svg.style.transform = `rotate(${cfg.rotation})`;
      svg.appendChild(createSvgEl("polygon", {
        points: "11,3 20,19 2,19",
        fill: "#444",
        transform: "translate(0, -2)"
      }));
      el.appendChild(svg);
    }

    notesBox.appendChild(el);
  });
}

function renderWindPartition(q) {
  if (!q.partition) return;
  const notesBox = getPartitionBox(false);
  if (!notesBox) return;

  q.partition.split("").forEach((note) => {
    const wrapper = document.createElement("span");
    wrapper.className = "windwaker-note";

    const svg = createSvgEl("svg", { viewBox: "0 0 40 40", width: "40", height: "40" });
    svg.appendChild(createSvgEl("path", {
      d: "M20 2 L38 20 L20 38 L2 20 Z",
      fill: "#444",
      stroke: "#444",
      "stroke-width": "2"
    }));

    if (note === "M") {
      svg.appendChild(createSvgEl("path", { d: "M20 2 L38 20 L20 38 L2 20 Z", fill: "#ffd700" }));
      svg.appendChild(createSvgEl("circle", { cx: "20", cy: "20", r: "6", fill: "#000" }));
    } else {
      const fill = WIND_WAKER_FILLS[note];
      if (fill) {
        svg.appendChild(createSvgEl("path", { d: fill.d, fill: "#ffd700" }));
        svg.appendChild(createSvgEl("circle", { cx: fill.cx, cy: fill.cy, r: "6", fill: "#000" }));
      }
    }

    wrapper.appendChild(svg);
    notesBox.appendChild(wrapper);
  });
}

function renderSpiritPartition(q) {
  if (!q.partition) return;
  const notesBox = getPartitionBox(true);
  if (!notesBox) return;

  q.partition.split("").forEach((note) => {
    const cfg = SPIRIT_NOTES[note];
    if (!cfg) return;

    const el = document.createElement("span");
    el.className = `spirit-note ${cfg.className}`;
    const svg = createSvgEl("svg", { viewBox: "0 0 24 24" });
    svg.appendChild(createSvgEl("rect", {
      x: "5",
      y: "5",
      width: "14",
      height: "14",
      rx: "1",
      fill: cfg.color,
      transform: "rotate(45 12 12)"
    }));
    el.appendChild(svg);
    notesBox.appendChild(el);
  });
}

// ============================================================================
// 4. RÉSOLUTION D'IMAGES DE LIEUX (ZELDA WIKI & FANDOM)
// ============================================================================

async function getImageByFileName(apiBase, fileName) {
  if (!fileName) return null;
  const prefix = apiBase === API_FANDOM_FR ? "Fichier:" : "File:";
  const fileTitle = /^(Fichier|File):/i.test(fileName) ? fileName : `${prefix}${fileName}`;

  try {
    const url =
      `${apiBase}?action=query&format=json&origin=*` +
      `&prop=imageinfo&iiprop=url&titles=${encodeURIComponent(fileTitle)}`;
    const data = await (await fetch(url)).json();
    return Object.values(data.query?.pages || {})[0]?.imageinfo?.[0]?.url || null;
  } catch {
    return null;
  }
}

async function getZeldaImagePool(apiBase, pageTitle, gameTag = "OoT") {
  const excludeRegex = buildZeldaExcludeRegex(gameTag);
  const listUrl =
    `${apiBase}?action=query&format=json&origin=*` +
    `&prop=images&imlimit=500&redirects=1&titles=${encodeURIComponent(pageTitle)}`;
  const listData = await (await fetch(listUrl)).json();
  const images = (Object.values(listData.query?.pages || {})[0]?.images || []).filter(
    (img) => /\.(png|jpe?g|webp)$/i.test(img.title)
  );

  const validImages = [];
  const excludedImages = [];
  for (const img of images) {
    if (excludeRegex.test(img.title)) excludedImages.push(img);
    else validImages.push(img);
  }

  if (apiBase === API_WIKI_EN) {
    const { matchesPrimary, matchesFallback } = buildZeldaTagMatchers(gameTag);
    const rank = (t) => (matchesPrimary(t) ? 2 : matchesFallback(t) ? 1 : 0);
    validImages.sort((a, b) => rank(b.title) - rank(a.title));
  }

  return { validImages, excludedImages };
}

async function getImageZeldaWikiEN(nomFR, titreEN, gameTag = "OoT", fileMatch = "") {
  if (!titreEN) return null;

  const { matchesPrimary, matchesFallback } = buildZeldaTagMatchers(gameTag);
  const matchRegex = fileMatch ? new RegExp(fileMatch, "i") : null;

  const placeWords = titreEN
    .toLowerCase()
    .replace(/'s\b/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !["the", "inside", "bottom"].includes(w));

  const matchesPlace = (title) => placeWords.some((w) => title.toLowerCase().includes(w));

  try {
    const { validImages: images } = await getZeldaImagePool(API_WIKI_EN, titreEN, gameTag);

    const priorityRules = [
      (t) => matchRegex && matchesPrimary(t) && matchRegex.test(t),
      (t) => matchRegex && matchesFallback(t) && matchRegex.test(t),
      (t) => matchesPrimary(t) && matchesPlace(t),
      (t) => matchesFallback(t) && matchesPlace(t),
      (t) => matchesPrimary(t),
      (t) => matchesFallback(t)
    ];

    const candidate = priorityRules
      .map((rule) => images.find((img) => rule(img.title)))
      .find(Boolean);

    if (!candidate) return null;

    const imgUrl = await getImageByFileName(API_WIKI_EN, candidate.title);
    return imgUrl ? { nom: nomFR, image: imgUrl } : null;
  } catch {
    return null;
  }
}

async function resolveZeldaLocationImage(lieu) {
  if (lieu.image) return { nom: lieu.fr, image: lieu.image };

  const useFandom = lieu.source === "fandom";

  if (lieu.fileName) {
    const imgUrl = await getImageByFileName(useFandom ? API_FANDOM_FR : API_WIKI_EN, lieu.fileName);
    if (imgUrl) return { nom: lieu.fr, image: imgUrl };
  }

  if (lieu.en && !useFandom) {
    return getImageZeldaWikiEN(lieu.fr, lieu.en, lieu.gameTag || "OoT", lieu.fileMatch || "");
  }

  return null;
}

/**
 * Construit l'URL brute d'une mini-map hébergée sur GitHub.
 *
 * @param {string} baseUrl - URL raw.githubusercontent.com jusqu'au dossier Minimap/
 * @param {object} item - L'objet lieu (map, en, mapFolder optionnel)
 * @param {object} options - Config propre au jeu (overworldFolder, dungeonsFolder, prefix, suffix)
 */
function buildZeldaMapUrl(baseUrl, item, options = {}) {
  if (!baseUrl || !item?.map) return null;

  const {
    overworldFolder = "Overworld",
    dungeonsFolder = "Dungeon Map",
    prefix = "THE LEGEND OF ZELDA",
    suffix = "_all.png",
  } = options;

  const cleanBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const typeCode = item.map.split("#")[2]; // "#HASH#3#0" -> ["", "HASH", "3", "0"]

  let folder;
  if (typeCode === "3") {
    folder = overworldFolder;
  } else if (typeCode === "4" && item.en) {
    folder = `${dungeonsFolder}/${item.en}`;
  } else {
    return null;
  }

  // Ajoute le sous-dossier optionnel (ex: "1F", "B1", etc.)
  if (item.mapFolder) {
    folder = `${folder}/${item.mapFolder}`;
  }

  const folderPath = folder
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");

  const fileName = encodeURIComponent(`${prefix}${item.map}${suffix}`);

  return `${cleanBase}${folderPath}/${fileName}`;
}