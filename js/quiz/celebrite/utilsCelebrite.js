const WIKIPEDIA_API_URL = "https://en.wikipedia.org/w/api.php";
const CELEBRITE_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Récupère les données Pantheon chargées via <script src="data/pantheon.js"></script>
 * (déjà triées par HPI décroissant).
 */
async function loadPantheonDataset() {
  if (!Array.isArray(window.PANTHEON_DATA)) {
    throw new Error("window.PANTHEON_DATA introuvable : vérifie que data/pantheon.js est bien chargé.");
  }
  return window.PANTHEON_DATA;
}

function readCelebriteCache(cacheKey) {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return null;
    if (Date.now() - parsed.savedAt > CELEBRITE_CACHE_TTL_MS) return null;
    return parsed.items;
  } catch {
    return null;
  }
}

function writeCelebriteCache(cacheKey, items) {
  if (!Array.isArray(items) || items.length === 0) return;
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), items }));
  } catch {
    // Ignore si localStorage est plein ou bloqué
  }
}

function stripWikiDisambiguation(title) {
  return String(title || "").replace(/\s*\([^)]+\)\s*$/, "").trim();
}

/**
 * Récupère par lots de 50 :
 * - la miniature Wikipédia (pageimages)
 * - le titre français de l'article (langlinks lllang=fr)
 * Le tout en une seule requête compatible CORS (origin=*).
 */
async function fetchWikiDataBatch(titles, thumbSize = 400) {
  if (!titles.length) return {};

  const params = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    prop: "pageimages|langlinks",
    pithumbsize: String(thumbSize),
    lllang: "fr",
    lllimit: "500",
    redirects: "1",
    titles: titles.slice(0, 50).join("|")
  });

  const res = await fetch(`${WIKIPEDIA_API_URL}?${params}`);
  if (!res.ok) return {};

  const data = await res.json();
  const pages = data.query?.pages || {};
  const normalized = Object.fromEntries((data.query?.normalized || []).map((n) => [n.to, n.from]));
  const redirects = Object.fromEntries((data.query?.redirects || []).map((r) => [r.to, r.from]));

  const map = {};
  for (const page of Object.values(pages)) {
    const src = page.thumbnail?.source || null;
    const frTitle = page.langlinks?.[0]?.["*"]
      ? stripWikiDisambiguation(page.langlinks[0]["*"])
      : null;

    if (!src && !frTitle) continue;

    const info = { image: src, frName: frTitle };
    const title = page.title || "";
    map[title] = info;

    const afterNorm = normalized[title] || title;
    const original = redirects[afterNorm] || afterNorm;
    map[original] = info;
  }
  return map;
}

/**
 * Récupère `count` célébrités Pantheon dans [minYear, maxYear], triées par HPI,
 * avec images, noms français via l'API Wikipédia et équilibrage par métier.
 */
async function chargerCelebritesPantheon({
  count = 100,
  minYear = 1,
  maxYear = 2023,
  imageWidth = 400,
  maxPerOccupation = null,
  excludeOccupations = [],
  cacheKey
} = {}) {
  if (cacheKey) {
    const cached = readCelebriteCache(cacheKey);
    if (cached && cached.length >= count) {
      return cached.slice(0, count);
    }
  }

  const dataset = await loadPantheonDataset();
  const excludedSet = new Set(excludeOccupations.map((o) => o.toUpperCase()));
  const occupationCounts = {};

  const candidates = [];
  for (const p of dataset) {
    if (p.birthyear < minYear || p.birthyear > maxYear) continue;

    const occ = (p.occupation || "").toUpperCase();
    if (occ && excludedSet.has(occ)) continue;

    if (maxPerOccupation && occ) {
      const current = occupationCounts[occ] || 0;
      if (current >= maxPerOccupation) continue;
      occupationCounts[occ] = current + 1;
    }

    candidates.push(p);
    // Marge de 40 % pour compenser les célébrités sans image
    if (candidates.length >= Math.ceil(count * 1.4)) break;
  }

  const titles = candidates.map((p) => p.wiki || p.nom);

  const wikiData = {};
  for (let i = 0; i < titles.length; i += 50) {
    const batch = await fetchWikiDataBatch(titles.slice(i, i + 50), imageWidth);
    Object.assign(wikiData, batch);
  }

  const results = [];
  for (const p of candidates) {
    const info = wikiData[p.wiki] || wikiData[p.nom] || {};
    const image = p.image || info.image;
    if (!image) continue;

    const item = { nom: info.frName || p.nom, image };
    if (p.sexe === "F") item.sexe = "F";

    results.push(item);
    if (results.length >= count) break;
  }

  if (cacheKey && results.length > 0) {
    writeCelebriteCache(cacheKey, results);
  }

  return results;
}

/**
 * Enregistre un quiz de célébrités basé sur le dataset Pantheon (trié par HPI).
 *
 * @param {string} slug - Identifiant court ("" pour "celebrite", sinon "XXe", "XXIe", etc.).
 * @param {string} subtitle - Fin du titre (ex: "(0 – 2023)", "née au XXe siècle").
 * @param {object} config - `{ count, minYear, maxYear, imageWidth?, maxPerOccupation?, excludeOccupations? }`.
 * @param {object} [options={}] - Options supplémentaires (ex: `{ filterBySex: false }`).
 */
function registerCelebriteQuiz(slug, subtitle, config = {}, { filterBySex = true } = {}) {
  const getSex = (p) => p.sexe || "M";
  const cfg = {
    count: 100,
    minYear: 1,
    maxYear: 2023,
    maxPerOccupation: 10,
    excludeOccupations: [],
    ...config
  };
  const excludedKey = cfg.excludeOccupations.map((o) => o.toUpperCase()).sort().join(",") || "none";
  const cacheKey = `pantheon-cache-v3-${slug || "all"}-${cfg.count}-${cfg.minYear}-${cfg.maxYear}-${cfg.maxPerOccupation || "any"}-${excludedKey}`;

  registerImageQuiz(slug ? `celebrite_${slug}` : "celebrite", {
    name: `Trouver la célébrité ${subtitle}`,
    layout: "gd-img",
    loadItems: () => chargerCelebritesPantheon({ ...cfg, cacheKey }),
    getWrongPool: (list, p) => {
      const targetSex = getSex(p);
      return list
        .filter((i) => i.nom !== p.nom && (!filterBySex || getSex(i) === targetSex))
        .map((i) => i.nom);
    }
  });
}