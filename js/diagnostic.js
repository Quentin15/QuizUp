(() => {
  "use strict";

  const quizzes = Array.isArray(window.QUIZ_DIAGNOSTIC)
    ? window.QUIZ_DIAGNOSTIC
    : [];

  const $ = id => document.getElementById(id);

  const results = $("results");
  const runButton = $("run");
  const retryButton = $("retry-errors");
  const showAll = $("show-all");
  const autoImages = $("auto-images");

  // Index mémoire (évite les querySelectorAll répétés)
  const states = new Map();          // itemKey -> { images, audio, api, quizPath, category }
  const quizMeta = new Map();        // quizPath -> { section, badge, resources, category }
  const categoryMeta = new Map();    // category -> { section, badge, resources }
  const urlTestCache = new Map();    // cacheKey -> { status, url? }

  // Paramètres de performance & délais (identiques aux conditions réelles du quiz)
  const IMAGE_TIMEOUT = 20000;
  const AUDIO_TIMEOUT = 20000;
  const API_TIMEOUT = 15000;
  const CONCURRENCY = 6;

  let isRunning = false;
  let refreshRaf = null;
  let totalEntriesCount = 0;

  const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif)(\?.*)?(#.*)?$/i;
  const AUDIO_EXT_RE = /\.(mp3|wav|ogg|m4a|aac|flac|opus)(\?.*)?(#.*)?$/i;
  const WIKI_PAGE_RE = /^https?:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/([^#?]+)/i;

  const HTML_ESC = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  // --------------------------------------------------
  // UTILITAIRES
  // --------------------------------------------------

  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, ch => HTML_ESC[ch]);

  const getName = (item, index) =>
    item?.nom ?? item?.name ?? item?.title ?? item?.question ?? `Entrée ${index + 1}`;

  function getStatusText(status, type) {
    if (status === "ok") {
      if (type === "api") return "✓ API accessible (réponse OK)";
      return type === "image"
        ? "✓ Image chargée (prête pour le quiz)"
        : "✓ Audio exploitable (prêt pour le quiz)";
    }
    if (status === "timeout") {
      return type === "api"
        ? "⌛ Délai dépassé : l'API n'a pas répondu"
        : "⌛ Délai dépassé : aucune réponse du navigateur";
    }
    if (status === "error") {
      if (type === "api") return "✗ API inaccessible ou erreur HTTP";
      return type === "image"
        ? "✗ Image inaccessible ou invalide"
        : "✗ Fichier audio inaccessible ou invalide";
    }
    if (status === "pending") return "Vérification en cours…";
    return "Ressource non testée";
  }

  function getStatusClass(status) {
    if (status === "ok") return "ok";
    if (status === "error" || status === "timeout") return "bad";
    if (status === "pending") return "pending";
    return "muted";
  }

  function formatBadge(resources, quizType = "") {
    const total = resources.length;
    if (!total) {
      if (quizType === "text-only") {
        return { text: "Sans média externe", className: "muted" };
      }
      return { text: "Aucune ressource", className: "muted" };
    }

    let bad = 0;
    let pending = 0;
    let untested = 0;
    for (let i = 0; i < total; i++) {
      const s = resources[i].status;
      if (s === "error" || s === "timeout") bad++;
      else if (s === "pending") pending++;
      else if (s === "not-tested") untested++;
    }

    if (bad) return { text: `${bad} erreur(s)`, className: "bad" };
    if (pending) return { text: "Vérification en cours", className: "pending" };
    if (untested) return { text: "Ressources non testées", className: "pending" };
    return { text: "Aucune erreur détectée", className: "ok" };
  }

  // --------------------------------------------------
  // API WIKIPÉDIA, TYRADEX, ZELDA WIKI & ITUNES (JSONP)
  // --------------------------------------------------

  const ZELDA_API_EN = "https://zeldawiki.wiki/w/api.php";
  const ZELDA_API_FR = "https://zelda.fandom.com/fr/api.php";
  const ZELDA_BASE_EXCLUDE = [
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
  const ZELDA_ALL_TAGS = [
    ...new Set(Object.values(ZELDA_GAME_TAGS).flatMap(c => [...c.primary, ...c.fallback]))
  ].map(t => t.toLowerCase());

  function getZeldaTagConfig(gameTag = "OoT") {
    const key = Object.keys(ZELDA_GAME_TAGS).find(k => k.toLowerCase() === String(gameTag).toLowerCase());
    if (key) return ZELDA_GAME_TAGS[key];
    const base = String(gameTag).replace(/(3D|HD)$/i, "");
    return { primary: [base], fallback: [`${base}3D`, `${base}HD`] };
  }

  async function resolveZeldaFileUrl(apiBase, fileName) {
    if (!fileName) return null;
    const prefix = apiBase === ZELDA_API_FR ? "Fichier:" : "File:";
    const fileTitle = /^(Fichier|File):/i.test(fileName) ? fileName : `${prefix}${fileName}`;
    try {
      const url = `${apiBase}?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&titles=${encodeURIComponent(fileTitle)}`;
      const data = await (await fetch(url)).json();
      return Object.values(data.query?.pages || {})[0]?.imageinfo?.[0]?.url || null;
    } catch {
      return null;
    }
  }

  async function resolveZeldaLocationImage(loc) {
    const useFandom = loc.source === "fandom";
    if (loc.fileName) {
      const url = await resolveZeldaFileUrl(useFandom ? ZELDA_API_FR : ZELDA_API_EN, loc.fileName);
      if (url) return url;
    }
    if (!loc.en || useFandom) return null;

    const { primary, fallback } = getZeldaTagConfig(loc.gameTag || "OoT");
    const allowed = new Set([...primary, ...fallback].map(t => t.toLowerCase()));
    const excludeRe = new RegExp(`(\\b|_)(${[...ZELDA_BASE_EXCLUDE, ...ZELDA_ALL_TAGS.filter(t => !allowed.has(t))].join("|")})(\\b|_)`, "i");
    const primaryRes = primary.map(t => new RegExp(`^File:${t}[_\\s]`, "i"));
    const fallbackRes = fallback.map(t => new RegExp(`^File:${t}[_\\s]`, "i"));
    const matchesPrimary = t => primaryRes.some(re => re.test(t));
    const matchesFallback = t => fallbackRes.some(re => re.test(t));
    const matchRe = loc.fileMatch ? new RegExp(loc.fileMatch, "i") : null;
    const words = loc.en.toLowerCase().replace(/'s\b/g, "").replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/).filter(w => w.length > 2 && !["the", "inside", "bottom"].includes(w));
    const matchesPlace = t => words.some(w => t.toLowerCase().includes(w));

    try {
      const listUrl = `${ZELDA_API_EN}?action=query&format=json&origin=*&prop=images&imlimit=500&redirects=1&titles=${encodeURIComponent(loc.en)}`;
      const listData = await (await fetch(listUrl)).json();
      const imgs = (Object.values(listData.query?.pages || {})[0]?.images || []).filter(
        img => /\.(png|jpe?g|webp)$/i.test(img.title) && !excludeRe.test(img.title)
      );
      const rules = [
        t => matchRe && matchesPrimary(t) && matchRe.test(t),
        t => matchRe && matchesFallback(t) && matchRe.test(t),
        t => matchesPrimary(t) && matchesPlace(t),
        t => matchesFallback(t) && matchesPlace(t),
        t => matchesPrimary(t),
        t => matchesFallback(t)
      ];
      const candidate = rules.map(r => imgs.find(i => r(i.title))).find(Boolean);
      return candidate ? await resolveZeldaFileUrl(ZELDA_API_EN, candidate.title) : null;
    } catch {
      return null;
    }
  }

  function testItunesJsonp(url, timeoutMs) {
    return new Promise((resolve, reject) => {
      const cb = `diagItunes_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
      const script = document.createElement("script");
      let settled = false;

      const cleanup = () => {
        clearTimeout(timer);
        delete window[cb];
        script.remove();
      };

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("timeout"));
      }, timeoutMs);

      window[cb] = response => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(Array.isArray(response?.results) && response.results.length > 0);
      };

      script.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("network"));
      };

      script.src = `${url}&callback=${cb}`;
      document.body.appendChild(script);
    });
  }

  async function resolveWikiImage(wikiUrl) {
    const match = String(wikiUrl || "").match(WIKI_PAGE_RE);
    if (!match) return null;

    const [, lang, rawTitle] = match;
    const encodedTitle = encodeURIComponent(decodeURIComponent(rawTitle));
    const langsToTry = lang === "fr" ? ["fr", "en"] : [lang];

    for (const l of langsToTry) {
      try {
        const res = await fetch(`https://${l}.wikipedia.org/api/rest_v1/page/summary/${encodedTitle}`);
        if (!res.ok) continue;
        const json = await res.json();
        const img = json.originalimage?.source || json.thumbnail?.source;
        if (img) return img;
      } catch {
        // essaie la langue suivante
      }
    }
    return null;
  }

  async function resolveTyradexSampleImage(gen) {
    const apiUrl = gen
      ? `https://tyradex.app/api/v1/gen/${gen}`
      : `https://tyradex.app/api/v1/pokemon`;

    try {
      const res = await fetch(apiUrl);
      if (!res.ok) return null;
      const data = await res.json();
      const regionPattern = /\b(Hisui|Galar|Alola|Paldea)\b/i;

      const sample = data.find(
        p => p.name?.fr && !/^missingno\.?$/i.test(p.name.fr) && !regionPattern.test(p.name.fr)
      );
      if (!sample) return null;

      return `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(sample.pokedex_id).padStart(3, "0")}.png`;
    } catch {
      return null;
    }
  }

  // --------------------------------------------------
  // RÉSOLUTION DES URL & COLLECTE DES RESSOURCES
  // --------------------------------------------------

  function resolveUrl(raw, item, quiz) {
    if (typeof raw !== "string" || !raw.trim()) return null;
    raw = raw.trim();

    if (/^(https?:|file:|data:|blob:)/i.test(raw)) return raw;

    if (item?.lang && String(quiz.path || "").toLowerCase().includes("zelda")) {
      return `https://cdn.wikimg.net/${encodeURIComponent(item.lang)}/zeldawiki/images/${raw.replace(/^\/+/, "")}`;
    }

    const base = quiz.baseUrl || quiz.base_url || quiz.assetsBaseUrl;
    try {
      return new URL(raw, base || document.baseURI).href;
    } catch {
      return null;
    }
  }

  function collectResources(item, quiz) {
    const images = [];
    const audio = [];
    const api = [];
    const seen = new Set();

    function add(type, raw, key = "", extra = {}) {
      if (typeof raw !== "string" || !raw.trim()) return;

      let finalType = String(type || "").toLowerCase();
      if (["music", "audio", "sound", "son"].includes(finalType)) {
        finalType = "music";
      } else if (["image", "imagev", "img", "picture", "thumbnail"].includes(finalType)) {
        finalType = "image";
      } else if (!finalType) {
        if (/music|audio|sound|son/i.test(key) || AUDIO_EXT_RE.test(raw)) finalType = "music";
        else if (/image|img|picture|thumbnail/i.test(key) || IMAGE_EXT_RE.test(raw)) finalType = "image";
      }

      if (finalType !== "image" && finalType !== "music") return;

      const url = extra.tyradexGen !== undefined ? raw : resolveUrl(raw, item, quiz);
      if (!url) return;

      const uniqueKey = `${finalType}::${url}`;
      if (seen.has(uniqueKey)) return;
      seen.add(uniqueKey);

      const resource = {
        type: finalType,
        key,
        url,
        wikiUrl: extra.wikiUrl || null,
        tyradexGen: extra.tyradexGen,
        status: "not-tested",
        timer: null,
        cleanup: null
      };

      if (finalType === "image") images.push(resource);
      else audio.push(resource);
    }

    function walk(value, key = "") {
      if (typeof value === "string") {
        add("", value, key);
        return;
      }
      if (!value || typeof value !== "object") return;
      if (typeof value.url === "string" && value.type) {
        add(value.type, value.url, value.type);
        return;
      }
      if (Array.isArray(value)) {
        for (let i = 0; i < value.length; i++) walk(value[i], String(i));
        return;
      }
      for (const [k, v] of Object.entries(value)) walk(v, k);
    }

    // Erreur de configuration détectée statiquement par generer_diagnostic.py
    if (item?.type === "config-error") {
      api.push({
        type: "api",
        key: "config-error",
        url: item.error || "Configuration invalide",
        status: "error",
        timer: null,
        cleanup: null
      });
      return { images, audio, api };
    }

    // Lieux Zelda résolus via Zelda Wiki EN / Fandom FR
    if (item?.type === "zelda-wiki-api") {
      const label = item.fileName || item.en || item.nom || "Zelda Wiki";
      images.push({
        type: "image",
        key: "zelda-wiki-api",
        url: `${item.source === "fandom" ? "Fandom FR" : "Zelda Wiki EN"} : ${label}`,
        zeldaLoc: item,
        status: "not-tested",
        timer: null,
        cleanup: null
      });
      return { images, audio, api };
    }

    // Sonde API iTunes via JSONP (contourne CORS sur file://)
    if (item?.type === "itunes-api" && item.artist) {
      const country = item.country || "FR";
      api.push({
        type: "api",
        key: "itunes-api",
        isItunesJsonp: true,
        url: `https://itunes.apple.com/search?term=${encodeURIComponent(item.artist)}&country=${encodeURIComponent(country)}&entity=musicArtist&limit=1`,
        status: "not-tested",
        timer: null,
        cleanup: null
      });
      return { images, audio, api };
    }

    walk(item);

    // Fallback API Wikipédia (ex: Ballon d'or)
    if (images.length === 0 && typeof item?.lien === "string" && WIKI_PAGE_RE.test(item.lien.trim())) {
      add("image", item.lien.trim(), "wikipedia-api", { wikiUrl: item.lien.trim() });
    }

    // Fallback API Tyradex (ex: Pokémon)
    if (
      images.length === 0 &&
      (quiz.type === "tyradex-api" || typeof item?.gen === "number" || item?.gen === null)
    ) {
      const genLabel = item?.gen ? `Génération ${item.gen}` : "Toutes générations";
      add(
        "image",
        `https://tyradex.app/api/v1/${item?.gen ? `gen/${item.gen}` : "pokemon"}`,
        `tyradex-api (${genLabel})`,
        { tyradexGen: item?.gen ?? null }
      );
    }

    // Sondes API texte / JSON
    if (
      images.length === 0 &&
      audio.length === 0 &&
      ["json-api", "countries-api", "departements-api"].includes(item?.type)
    ) {
      const apiUrl =
        item.apiUrl ||
        quiz.baseUrl ||
        (item.type === "departements-api" ? "https://geo.api.gouv.fr/departements?limit=1" : "") ||
        (item.type === "countries-api" ? "https://restcountries.com/v3.1/all?fields=name" : "");

      if (apiUrl) {
        api.push({
          type: "api",
          key: item.type,
          url: apiUrl,
          status: "not-tested",
          timer: null,
          cleanup: null
        });
      }
    }

    return { images, audio, api };
  }

  // --------------------------------------------------
  // COMPTEURS & BADGES (throttlé via requestAnimationFrame)
  // --------------------------------------------------

  function updateUIStats() {
    refreshRaf = null;

    let total = 0;
    let ok = 0;
    let bad = 0;

    for (const meta of quizMeta.values()) {
      const resList = meta.resources;
      for (let i = 0; i < resList.length; i++) {
        const s = resList[i].status;
        total++;
        if (s === "ok") ok++;
        else if (s === "error" || s === "timeout") bad++;
      }

      if (meta.badge) {
        const info = formatBadge(resList, meta.quizType);
        meta.badge.textContent = info.text;
        meta.badge.className = `quiz-status status ${info.className}`;
      }
    }

    for (const cat of categoryMeta.values()) {
      if (cat.badge) {
        const info = formatBadge(cat.resources);
        cat.badge.textContent = info.text;
        cat.badge.className = `category-status status ${info.className}`;
      }
    }

    const done = ok + bad;
    $("resource-ok").textContent = ok;
    $("resource-bad").textContent = bad;
    $("entry-count").textContent = totalEntriesCount;

    const progress = $("progress");
    progress.max = Math.max(total, 1);
    progress.value = done;
    $("progress-label").textContent = `${done} / ${total} ressources vérifiées`;
  }

  function scheduleRefresh() {
    if (refreshRaf !== null) return;
    refreshRaf = requestAnimationFrame(updateUIStats);
  }

  function updateResourceStatus(card, type, index, resource) {
    const attr = type === "image"
      ? "data-image-status"
      : type === "api"
        ? "data-api-status"
        : "data-audio-status";

    const el = card.querySelector(`[${attr}="${index}"]`);
    if (!el) return;
    el.textContent = getStatusText(resource.status, type);
    el.className = `status ${getStatusClass(resource.status)}`;
  }

  function finishResource(resource, card, index, status) {
    if (resource.status !== "pending") return;
    resource.status = status;

    if (resource.timer) {
      clearTimeout(resource.timer);
      resource.timer = null;
    }
    if (typeof resource.cleanup === "function") {
      resource.cleanup();
      resource.cleanup = null;
    }

    updateResourceStatus(card, resource.type, index, resource);
    scheduleRefresh();
  }

  // --------------------------------------------------
  // TESTS UNITAIRES (identiques aux conditions du quiz)
  // --------------------------------------------------

  function testSingleImage(card, image, index, useCache = true) {
    return new Promise(resolve => {
      const previewImg = card.querySelector(`[data-image="${index}"]`);
      const urlLabel = card.querySelector(`[data-image-url="${index}"]`);

      const cacheKey = image.wikiUrl
        ? `wiki::${image.wikiUrl}`
        : image.tyradexGen !== undefined
          ? `tyradex::${image.tyradexGen}`
          : image.zeldaLoc
            ? `zelda::${image.zeldaLoc.nom}`
            : `image::${image.url}`;

      if (image.timer) clearTimeout(image.timer);
      if (typeof image.cleanup === "function") {
        image.cleanup();
        image.cleanup = null;
      }

      image.status = "pending";
      updateResourceStatus(card, "image", index, image);
      scheduleRefresh();

      const finish = (status, saveToCache = true) => {
        if (image.status !== "pending") return;
        if (saveToCache) urlTestCache.set(cacheKey, { status, url: image.url });
        finishResource(image, card, index, status);
        resolve();
      };

      if (useCache && urlTestCache.has(cacheKey)) {
        const cached = urlTestCache.get(cacheKey);
        if (cached.url) {
          image.url = cached.url;
          if (urlLabel) urlLabel.textContent = cached.url;
          if (previewImg && autoImages.checked) previewImg.src = cached.url;
        }
        finish(cached.status, false);
        return;
      }

      const startLoad = targetUrl => {
        if (image.status !== "pending") return;
        if (urlLabel) urlLabel.textContent = targetUrl;

        // Même objet Image que lors du préchargement du quiz
        const loader = previewImg && autoImages.checked ? previewImg : new Image();
        loader.decoding = "async";

        const check = () => {
          if (loader.naturalWidth > 0 && loader.naturalHeight > 0) finish("ok");
          else if (loader.complete) finish("error");
        };

        const onLoad = () => check();
        const onError = () => finish("error");

        loader.addEventListener("load", onLoad, { once: true });
        loader.addEventListener("error", onError, { once: true });

        image.cleanup = () => {
          loader.removeEventListener("load", onLoad);
          loader.removeEventListener("error", onError);
        };

        loader.removeAttribute("src");
        loader.src = targetUrl;
        if (loader.complete) check();
      };

      image.timer = setTimeout(() => finish("timeout"), IMAGE_TIMEOUT);

      if (image.wikiUrl) {
        resolveWikiImage(image.wikiUrl).then(resolved => {
          if (!resolved) return finish("error");
          image.url = resolved;
          startLoad(resolved);
        });
      } else if (image.tyradexGen !== undefined) {
        resolveTyradexSampleImage(image.tyradexGen).then(resolved => {
          if (!resolved) return finish("error");
          image.url = resolved;
          startLoad(resolved);
        });
      } else if (image.zeldaLoc) {
        resolveZeldaLocationImage(image.zeldaLoc).then(resolved => {
          if (!resolved) return finish("error");
          image.url = resolved;
          startLoad(resolved);
        });
      } else {
        startLoad(image.url);
      }
    });
  }

  function testSingleAudio(card, sound, index, useCache = true) {
    return new Promise(resolve => {
      const audioEl = card.querySelector(`[data-audio="${index}"]`);
      if (!audioEl) return resolve();

      const cacheKey = `audio::${sound.url}`;

      if (sound.timer) clearTimeout(sound.timer);
      if (typeof sound.cleanup === "function") {
        sound.cleanup();
        sound.cleanup = null;
      }

      sound.status = "pending";
      updateResourceStatus(card, "music", index, sound);
      scheduleRefresh();

      const finish = (status, saveToCache = true) => {
        if (sound.status !== "pending") return;
        if (saveToCache) urlTestCache.set(cacheKey, status);
        finishResource(sound, card, index, status);
        resolve();
      };

      if (useCache && urlTestCache.has(cacheKey)) {
        audioEl.src = sound.url;
        finish(urlTestCache.get(cacheKey), false);
        return;
      }

      // Même comportement que createAudio() dans utils.js
      const check = () => {
        if (audioEl.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) finish("ok");
        else if (audioEl.error) finish("error");
      };

      const onCanPlay = () => check();
      const onError = () => finish("error");

      audioEl.addEventListener("canplay", onCanPlay);
      audioEl.addEventListener("canplaythrough", onCanPlay);
      audioEl.addEventListener("error", onError);

      sound.cleanup = () => {
        audioEl.removeEventListener("canplay", onCanPlay);
        audioEl.removeEventListener("canplaythrough", onCanPlay);
        audioEl.removeEventListener("error", onError);
      };

      sound.timer = setTimeout(() => {
        check();
        if (sound.status === "pending") {
          finish(audioEl.error ? "error" : "timeout");
        }
      }, AUDIO_TIMEOUT);

      audioEl.preload = "auto";
      audioEl.pause();
      audioEl.src = sound.url;
      audioEl.load();
      check();
    });
  }

  function testSingleApi(card, apiRes, index, useCache = true) {
    return new Promise(resolve => {
      if (apiRes.key === "config-error") return resolve();

      const cacheKey = `api::${apiRes.url}`;

      if (apiRes.timer) clearTimeout(apiRes.timer);
      apiRes.status = "pending";
      updateResourceStatus(card, "api", index, apiRes);
      scheduleRefresh();

      const finish = (status, saveToCache = true) => {
        if (apiRes.status !== "pending") return;
        if (saveToCache) urlTestCache.set(cacheKey, status);
        finishResource(apiRes, card, index, status);
        resolve();
      };

      if (useCache && urlTestCache.has(cacheKey)) {
        finish(urlTestCache.get(cacheKey), false);
        return;
      }

      if (apiRes.isItunesJsonp) {
        testItunesJsonp(apiRes.url, API_TIMEOUT)
          .then(ok => finish(ok ? "ok" : "error"))
          .catch(err => finish(err?.message === "timeout" ? "timeout" : "error"));
        return;
      }

      const controller = new AbortController();
      apiRes.timer = setTimeout(() => {
        controller.abort();
        finish("timeout");
      }, API_TIMEOUT);

      fetch(apiRes.url, { signal: controller.signal })
        .then(res => finish(res.ok ? "ok" : "error"))
        .catch(() => finish("error"));
    });
  }

  // --------------------------------------------------
  // WORKER POOL (concurrence continue sans temps mort)
  // --------------------------------------------------

  async function runTaskPool(tasks, concurrency = CONCURRENCY) {
    let cursor = 0;
    const workerCount = Math.min(concurrency, tasks.length);

    const workers = Array.from({ length: workerCount }, async () => {
      while (cursor < tasks.length) {
        const idx = cursor++;
        await tasks[idx]();
      }
    });

    await Promise.all(workers);
  }

  function collectTasksFromSections(sections, retryOnly = false) {
    const tasks = [];
    const useCache = !retryOnly;

    for (const section of sections) {
      const cards = section.querySelectorAll(".item");
      for (const card of cards) {
        const state = states.get(card.dataset.key);
        if (!state) continue;

        state.images.forEach((img, i) => {
          if (retryOnly && img.status !== "error" && img.status !== "timeout") return;
          tasks.push(() => testSingleImage(card, img, i, useCache));
        });

        state.audio.forEach((snd, i) => {
          if (retryOnly && snd.status !== "error" && snd.status !== "timeout") return;
          tasks.push(() => testSingleAudio(card, snd, i, useCache));
        });

        state.api.forEach((apiRes, i) => {
          if (retryOnly && apiRes.status !== "error" && apiRes.status !== "timeout") return;
          tasks.push(() => testSingleApi(card, apiRes, i, useCache));
        });
      }
    }

    return tasks;
  }

  async function runSections(sections, retryOnly = false, clearCache = false) {
    if (isRunning) return;
    isRunning = true;
    runButton.disabled = true;
    retryButton.disabled = true;

    if (clearCache) urlTestCache.clear();

    const tasks = collectTasksFromSections(sections, retryOnly);
    await runTaskPool(tasks, CONCURRENCY);

    isRunning = false;
    runButton.disabled = false;
    retryButton.disabled = false;
    updateUIStats();
  }

  // --------------------------------------------------
  // CRÉATION DES CARTES & RENDU PAR CATÉGORIE
  // --------------------------------------------------

  function makeCard(quiz, item, index, resources) {
    const key = `${quiz.path}::${index}`;
    states.set(key, {
      images: resources.images,
      audio: resources.audio,
      api: resources.api
    });

    const card = document.createElement("article");
    card.className = "item";
    card.dataset.key = key;

    const imageHtml = resources.images.map((image, i) => {
      if (!autoImages.checked) {
        return `
          <div class="preview" style="display:grid;place-items:center">
            Aperçu désactivé (test réel actif)
          </div>
          <div class="status muted" data-image-status="${i}">Image non testée</div>
          <div class="muted" data-image-url="${i}">${esc(image.url)}</div>`;
      }
      return `
        <img class="preview" alt="${esc(getName(item, index))}" data-image="${i}">
        <div class="status pending" data-image-status="${i}">Image en attente…</div>
        <div class="muted" data-image-url="${i}">${esc(image.url)}</div>`;
    }).join("");

    const audioHtml = resources.audio.map((sound, i) => `
      <div class="audio-block">
        <div class="muted">${esc(sound.key || "Musique")}</div>
        <audio controls preload="none" data-audio="${i}"></audio>
        <div class="status pending" data-audio-status="${i}">Audio en attente de vérification…</div>
        <div class="muted">${esc(sound.url)}</div>
      </div>
    `).join("");

    const apiHtml = resources.api.map((apiRes, i) => `
      <div class="api-block">
        <div class="muted">${esc(apiRes.key || "API")}</div>
        <div class="status ${getStatusClass(apiRes.status)}" data-api-status="${i}">${esc(apiRes.key === "config-error" ? "✗ Configuration invalide" : getStatusText(apiRes.status, "api"))}</div>
        <div class="muted">${esc(apiRes.url)}</div>
      </div>
    `).join("");

    const hasMedia = resources.images.length || resources.audio.length || resources.api.length;

    card.innerHTML = `
      ${imageHtml}
      <strong>${esc(getName(item, index))}</strong>
      <div class="muted">${esc(item?.type ?? "type non précisé")} · ligne ${index + 1}</div>
      ${!hasMedia ? '<div class="status muted">Aucune image ou musique déclarée</div>' : ""}
      ${audioHtml}
      ${apiHtml}
      <details>
        <summary>Données de l'entrée</summary>
        <pre class="muted">${esc(JSON.stringify(item, null, 2))}</pre>
      </details>
    `;

    return card;
  }

  function render() {
    results.innerHTML = "";
    states.clear();
    quizMeta.clear();
    categoryMeta.clear();
    totalEntriesCount = 0;

    // Regroupement par catégorie (sous-dossier de js/quiz/)
    const byCategory = new Map();
    for (const quiz of quizzes) {
      const cat = quiz.category || "Autres";
      if (!byCategory.has(cat)) byCategory.set(cat, []);
      byCategory.get(cat).push(quiz);
    }

    const fragment = document.createDocumentFragment();

    for (const [category, catQuizzes] of byCategory.entries()) {
      const catDetails = document.createElement("details");
      catDetails.className = "category-group";
      catDetails.open = true;

      const catSummary = document.createElement("summary");
      catSummary.className = "category-head";
      catSummary.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;padding:0.75rem 1rem;font-weight:700;text-transform:capitalize;";

      catSummary.innerHTML = `
        <div>
          <span>${esc(category)}</span>
          <span class="muted" style="font-weight:400;font-size:0.88em;margin-left:8px;text-transform:none;">
            ${catQuizzes.length} quiz
          </span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;text-transform:none;">
          <button type="button" class="run-category">Tester la catégorie</button>
          <span class="category-status status pending">Non testé</span>
        </div>
      `;

      const catBadge = catSummary.querySelector(".category-status");
      const catResources = [];
      const catSections = [];

      const catContainer = document.createElement("div");
      catContainer.className = "category-quizzes";

      catSummary.querySelector(".run-category").addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        runSections(catSections, false, false);
      });

      for (const quiz of catQuizzes) {
        const section = document.createElement("section");
        section.className = "quiz";
        section.dataset.path = quiz.path || "";

        const data = Array.isArray(quiz.data) ? quiz.data : [];
        totalEntriesCount += data.length;

        const header = document.createElement("div");
        header.className = "quiz-head";
        header.innerHTML = `
          <div>
            <strong>${esc(quiz.name || quiz.path || "Quiz sans nom")}</strong>
            <div class="muted">${data.length} entrées</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="run-quiz">Tester</button>
            <div class="quiz-status status pending">Non testé</div>
          </div>
        `;

        const quizBadge = header.querySelector(".quiz-status");
        const quizResources = [];

        header.querySelector(".run-quiz").addEventListener("click", () => {
          runSections([section], false, false);
        });

        const details = document.createElement("details");
        details.open = false;

        const summary = document.createElement("summary");
        summary.textContent = "Afficher / masquer les entrées";

        const grid = document.createElement("div");
        grid.className = "items";

        for (let i = 0; i < data.length; i++) {
          const item = data[i];
          const resources = collectResources(item, quiz);
          const hasMedia = resources.images.length || resources.audio.length || resources.api.length;

          if (!showAll.checked && !hasMedia) continue;

          quizResources.push(...resources.images, ...resources.audio, ...resources.api);
          catResources.push(...resources.images, ...resources.audio, ...resources.api);

          grid.appendChild(makeCard(quiz, item, i, resources));
        }

        details.append(summary, grid);
        section.append(header, details);
        catContainer.appendChild(section);

        catSections.push(section);
        quizMeta.set(quiz.path || "", { section, badge: quizBadge, resources: quizResources, quizType: quiz.type || "" });
      }

      categoryMeta.set(category, { section: catDetails, badge: catBadge, resources: catResources });
      catDetails.append(catSummary, catContainer);
      fragment.appendChild(catDetails);
    }

    results.appendChild(fragment);
    $("quiz-count").textContent = quizzes.length;
    updateUIStats();
  }

  // --------------------------------------------------
  // ÉVÉNEMENTS & INITIALISATION
  // --------------------------------------------------

  runButton.addEventListener("click", () => {
    const allSections = [...quizMeta.values()].map(m => m.section);
    runSections(allSections, false, true);
  });

  retryButton.addEventListener("click", () => {
    const allSections = [...quizMeta.values()].map(m => m.section);
    runSections(allSections, true, false);
  });

  showAll.addEventListener("change", render);
  autoImages.addEventListener("change", render);

  if (!quizzes.length) {
    results.innerHTML = `
      <p class="error-list">
        Aucun quiz trouvé. Lance d'abord generer_diagnostic.py,
        puis recharge cette page.
      </p>`;
  } else {
    render();
  }
})();