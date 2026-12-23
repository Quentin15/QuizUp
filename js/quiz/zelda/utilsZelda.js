// ============================================================================
// 1. CONFIGURATION GLOBALE ZELDA
// ============================================================================

const API_WIKI_EN = "https://zeldawiki.wiki/w/api.php";
const API_FANDOM_FR = "https://zelda.fandom.com/fr/api.php";
const EXCLUDE_REGEX = /(\b|_)(map|carte|icon|icône|sprite|logo|artwork|concept|render|model|modèle|remake|hd|badge|thumb|key|tp|ww|mm|botw|totk|alttp|ss)(\b|_)/i;
const SVG_NS = "http://www.w3.org/2000/svg";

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

async function getImageZeldaWikiEN(nomFR, titreEN, gameTag = "OoT", fileMatch = "") {
  if (!titreEN) return null;

  const tagStrict = new RegExp(`^File:${gameTag}[_\\s]`, "i");
  const tagAlt = new RegExp(`^File:${gameTag === "OoT3D" ? "OoT" : `${gameTag}3D`}[_\\s]`, "i");
  const matchRegex = fileMatch ? new RegExp(fileMatch, "i") : null;

  const placeWords = titreEN
    .toLowerCase()
    .replace(/'s\b/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !["the", "inside", "bottom"].includes(w));

  const matchesPlace = (title) => placeWords.some((w) => title.toLowerCase().includes(w));

  try {
    const listUrl =
      `${API_WIKI_EN}?action=query&format=json&origin=*` +
      `&prop=images&imlimit=500&redirects=1&titles=${encodeURIComponent(titreEN)}`;
    const listData = await (await fetch(listUrl)).json();
    const images = (Object.values(listData.query?.pages || {})[0]?.images || []).filter(
      (img) => /\.(png|jpe?g|webp)$/i.test(img.title) && !EXCLUDE_REGEX.test(img.title)
    );

    const priorityRules = [
      (t) => matchRegex && tagStrict.test(t) && matchRegex.test(t),
      (t) => matchRegex && tagAlt.test(t) && matchRegex.test(t),
      (t) => tagStrict.test(t) && matchesPlace(t),
      (t) => tagAlt.test(t) && matchesPlace(t),
      (t) => tagStrict.test(t),
      (t) => tagAlt.test(t)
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