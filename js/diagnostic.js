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

  const states = new Map();
  const urlTestCache = new Map();

  // Délais de sécurité et concurrence max par quiz
  const IMAGE_TIMEOUT = 30000;
  const AUDIO_TIMEOUT = 30000;
  const API_TIMEOUT = 15000;
  const CONCURRENCY = 5;

  let isRunning = false;

  const imageExtensions =
    /\.(png|jpe?g|gif|webp|svg|avif)(\?.*)?(#.*)?$/i;

  const audioExtensions =
    /\.(mp3|wav|ogg|m4a|aac|flac|opus)(\?.*)?(#.*)?$/i;

  const wikiPageRegex =
    /^https?:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/([^#?]+)/i;

  // --------------------------------------------------
  // UTILITAIRES
  // --------------------------------------------------

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }

  function getName(item, index) {
    return item?.nom
      ?? item?.name
      ?? item?.title
      ?? item?.question
      ?? `Entrée ${index + 1}`;
  }

  function getStatusText(status, type) {
    if (status === "ok") {
      if (type === "api") return "✓ API accessible (réponse OK)";
      return type === "image"
        ? "✓ Image chargée"
        : "✓ Fichier audio exploitable";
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

    if (status === "pending") {
      return "Vérification en cours…";
    }

    return "Ressource non testée";
  }

  function getStatusClass(status) {
    if (status === "ok") return "ok";
    if (status === "error") return "bad";
    if (status === "timeout") return "bad";
    if (status === "pending") return "pending";
    return "muted";
  }

  // --------------------------------------------------
  // API WIKIPÉDIA
  // --------------------------------------------------

  async function resolveWikiImage(wikiUrl) {
    const match = String(wikiUrl || "").match(wikiPageRegex);
    if (!match) return null;

    const [, lang, rawTitle] = match;
    const encodedTitle = encodeURIComponent(decodeURIComponent(rawTitle));
    const langsToTry = lang === "fr" ? ["fr", "en"] : [lang];

    for (const l of langsToTry) {
      const apiUrl = `https://${l}.wikipedia.org/api/rest_v1/page/summary/${encodedTitle}`;
      try {
        const res = await fetch(apiUrl);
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

  // --------------------------------------------------
  // API TYRADEX (POKÉMON)
  // --------------------------------------------------

  async function resolveTyradexSampleImage(gen) {
    const apiUrl = gen
      ? `https://tyradex.app/api/v1/gen/${gen}`
      : `https://tyradex.app/api/v1/pokemon`;

    try {
      const res = await fetch(apiUrl);
      if (!res.ok) return null;
      const data = await res.json();
      const regionPattern = /\b(Hisui|Galar|Alola|Paldea)\b/i;

      const filtered = data.filter(
        p =>
          p.name?.fr &&
          !/^missingno\.?$/i.test(p.name.fr) &&
          !regionPattern.test(p.name.fr)
      );

      if (!filtered.length) return null;
      const sample = filtered[0];
      return `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(sample.pokedex_id).padStart(3, "0")}.png`;
    } catch {
      return null;
    }
  }

  // --------------------------------------------------
  // RÉSOLUTION DES URL
  // --------------------------------------------------

  function resolveUrl(raw, item, quiz) {
    if (typeof raw !== "string" || !raw.trim()) return null;

    raw = raw.trim();

    if (/^(https?:|file:|data:|blob:)/i.test(raw)) {
      return raw;
    }

    // Convention Zelda.
    if (
      item?.lang &&
      String(quiz.path || "").toLowerCase().includes("zelda")
    ) {
      return `https://cdn.wikimg.net/${encodeURIComponent(item.lang)}/zeldawiki/images/${raw.replace(/^\/+/, "")}`;
    }

    const base =
      quiz.baseUrl ||
      quiz.base_url ||
      quiz.assetsBaseUrl;

    try {
      return new URL(raw, base || document.baseURI).href;
    } catch {
      return null;
    }
  }

  // --------------------------------------------------
  // COLLECTE DES RESSOURCES
  // --------------------------------------------------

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
        if (/music|audio|sound|son/i.test(key) || audioExtensions.test(raw)) {
          finalType = "music";
        } else if (/image|img|picture|thumbnail/i.test(key) || imageExtensions.test(raw)) {
          finalType = "image";
        }
      }

      if (finalType !== "image" && finalType !== "music") return;

      const url = extra.tyradexGen !== undefined
        ? raw
        : resolveUrl(raw, item, quiz);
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
        element: null,
        cleanup: null
      };

      if (finalType === "image") {
        images.push(resource);
      } else {
        audio.push(resource);
      }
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
        value.forEach((entry, index) => {
          walk(entry, String(index));
        });
        return;
      }

      Object.entries(value).forEach(([k, v]) => {
        walk(v, k);
      });
    }

    walk(item);

    // Fallback API Wikipédia (ex: Ballon d'or)
    if (
      images.length === 0 &&
      typeof item?.lien === "string" &&
      wikiPageRegex.test(item.lien.trim())
    ) {
      add("image", item.lien.trim(), "wikipedia-api", {
        wikiUrl: item.lien.trim()
      });
    }

    // Fallback API Tyradex (ex: Pokémon)
    if (
      images.length === 0 &&
      (quiz.type === "tyradex-api" || typeof item?.gen === "number" || item?.gen === null)
    ) {
      const genLabel = item?.gen ? `Génération ${item.gen}` : "Toutes générations";
      add("image", `https://tyradex.app/api/v1/${item?.gen ? `gen/${item.gen}` : "pokemon"}`, `tyradex-api (${genLabel})`, {
        tyradexGen: item?.gen ?? null
      });
    }

    // Sondes API texte / JSON (conjugaison, capitales, départements)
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
          element: null,
          cleanup: null
        });
      }
    }

    return { images, audio, api };
  }

  // --------------------------------------------------
  // ÉTATS
  // --------------------------------------------------

  function getItemState(key) {
    if (!states.has(key)) {
      states.set(key, {
        images: [],
        audio: [],
        api: []
      });
    }

    return states.get(key);
  }

  function allResources() {
    return [...states.values()].flatMap(state => [
      ...state.images,
      ...state.audio,
      ...state.api
    ]);
  }

  function setCounters() {
    const resources = allResources();

    const ok = resources.filter(r => r.status === "ok").length;
    const bad = resources.filter(r => r.status === "error").length;
    const timeout = resources.filter(r => r.status === "timeout").length;

    const done = ok + bad + timeout;

    $("resource-ok").textContent = ok;
    $("resource-bad").textContent = bad + timeout;

    $("progress").max = Math.max(resources.length, 1);
    $("progress").value = done;

    $("progress-label").textContent =
      `${done} / ${resources.length} ressources vérifiées`;

    $("entry-count").textContent = quizzes.reduce(
      (count, quiz) =>
        count + (Array.isArray(quiz.data) ? quiz.data.length : 0),
      0
    );
  }

  function updateQuizBadges() {
    document.querySelectorAll(".quiz").forEach(section => {
      const path = section.dataset.path;

      const resources = [...states.entries()]
        .filter(([key]) => key.startsWith(`${path}::`))
        .flatMap(([, state]) => [
          ...state.images,
          ...state.audio,
          ...state.api
        ]);

      const bad = resources.filter(
        r => r.status === "error" || r.status === "timeout"
      ).length;

      const pending = resources.filter(
        r => r.status === "pending"
      ).length;

      const untested = resources.filter(
        r => r.status === "not-tested"
      ).length;

      const badge = section.querySelector(".quiz-status");
      if (!badge) return;

      let text;
      let className;

      if (bad) {
        text = `${bad} erreur(s)`;
        className = "bad";
      } else if (pending) {
        text = "Vérification en cours";
        className = "pending";
      } else if (untested) {
        text = "Ressources non testées";
        className = "pending";
      } else if (resources.length) {
        text = "Aucune erreur détectée";
        className = "ok";
      } else {
        text = "Aucune ressource";
        className = "muted";
      }

      badge.textContent = text;
      badge.className = `quiz-status status ${className}`;
    });
  }

  function refresh() {
    setCounters();
    updateQuizBadges();
  }

  // --------------------------------------------------
  // AFFICHAGE DES STATUTS
  // --------------------------------------------------

  function updateResourceStatus(card, type, index, resource) {
    let selector;
    if (type === "image") {
      selector = `[data-image-status="${index}"]`;
    } else if (type === "api") {
      selector = `[data-api-status="${index}"]`;
    } else {
      selector = `[data-audio-status="${index}"]`;
    }

    const element = card.querySelector(selector);
    if (!element) return;

    element.textContent = getStatusText(resource.status, type);
    element.className = `status ${getStatusClass(resource.status)}`;
  }

  // --------------------------------------------------
  // FIN D'UN TEST
  // --------------------------------------------------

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

    refresh();
  }

  // --------------------------------------------------
  // TEST UNITAIRE IMAGE (Promise + cache)
  // --------------------------------------------------

  function testSingleImage(card, image, index, useCache = true) {
    return new Promise(resolve => {
      const img = card.querySelector(`[data-image="${index}"]`);
      const urlLabel = card.querySelector(`[data-image-url="${index}"]`);
      if (!img) return resolve();

      const cacheKey = image.wikiUrl
        ? `wiki::${image.wikiUrl}`
        : image.tyradexGen !== undefined
          ? `tyradex::${image.tyradexGen}`
          : `image::${image.url}`;

      if (image.timer) clearTimeout(image.timer);
      if (typeof image.cleanup === "function") {
        image.cleanup();
        image.cleanup = null;
      }

      image.status = "pending";
      image.element = img;
      updateResourceStatus(card, "image", index, image);
      refresh();

      const finish = (status, saveToCache = true) => {
        if (image.status !== "pending") return;
        if (saveToCache) {
          urlTestCache.set(cacheKey, { status, url: image.url });
        }
        finishResource(image, card, index, status);
        resolve();
      };

      // Réutilise le résultat si cette URL a déjà été testée
      if (useCache && urlTestCache.has(cacheKey)) {
        const cached = urlTestCache.get(cacheKey);
        if (cached.url) {
          image.url = cached.url;
          if (urlLabel) urlLabel.textContent = cached.url;
          img.src = cached.url;
        }
        finish(cached.status, false);
        return;
      }

      const startImageLoad = targetUrl => {
        if (image.status !== "pending") return;
        if (urlLabel) urlLabel.textContent = targetUrl;

        const checkImage = () => {
          if (img.naturalWidth > 0 && img.naturalHeight > 0) finish("ok");
          else if (img.complete) finish("error");
        };

        const onLoad = () => checkImage();
        const onError = () => finish("error");

        img.addEventListener("load", onLoad);
        img.addEventListener("error", onError);

        image.cleanup = () => {
          img.removeEventListener("load", onLoad);
          img.removeEventListener("error", onError);
        };

        img.removeAttribute("src");
        img.src = targetUrl;
        if (img.complete) checkImage();
      };

      image.timer = setTimeout(() => finish("timeout"), IMAGE_TIMEOUT);

      if (image.wikiUrl) {
        resolveWikiImage(image.wikiUrl).then(resolvedUrl => {
          if (!resolvedUrl) return finish("error");
          image.url = resolvedUrl;
          startImageLoad(resolvedUrl);
        });
      } else if (image.tyradexGen !== undefined) {
        resolveTyradexSampleImage(image.tyradexGen).then(resolvedUrl => {
          if (!resolvedUrl) return finish("error");
          image.url = resolvedUrl;
          startImageLoad(resolvedUrl);
        });
      } else {
        startImageLoad(image.url);
      }
    });
  }

  // --------------------------------------------------
  // TEST UNITAIRE AUDIO (Promise + cache)
  // --------------------------------------------------

  function testSingleAudio(card, sound, index, useCache = true) {
    return new Promise(resolve => {
      const audio = card.querySelector(`[data-audio="${index}"]`);
      if (!audio) return resolve();

      const cacheKey = `audio::${sound.url}`;

      if (sound.timer) clearTimeout(sound.timer);
      if (typeof sound.cleanup === "function") {
        sound.cleanup();
        sound.cleanup = null;
      }

      sound.status = "pending";
      sound.element = audio;
      updateResourceStatus(card, "music", index, sound);
      refresh();

      const finish = (status, saveToCache = true) => {
        if (sound.status !== "pending") return;
        if (saveToCache) {
          urlTestCache.set(cacheKey, status);
        }
        finishResource(sound, card, index, status);
        resolve();
      };

      // Réutilise le résultat si cette URL a déjà été testée
      if (useCache && urlTestCache.has(cacheKey)) {
        audio.src = sound.url;
        finish(urlTestCache.get(cacheKey), false);
        return;
      }

      const checkAudio = () => {
        if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) finish("ok");
        else if (audio.error) finish("error");
      };

      const onCanPlay = () => checkAudio();
      const onError = () => finish("error");

      audio.addEventListener("canplay", onCanPlay);
      audio.addEventListener("error", onError);

      sound.cleanup = () => {
        audio.removeEventListener("canplay", onCanPlay);
        audio.removeEventListener("error", onError);
      };

      sound.timer = setTimeout(() => {
        checkAudio();
        if (sound.status === "pending") {
          finish(audio.error ? "error" : "timeout");
        }
      }, AUDIO_TIMEOUT);

      audio.preload = "auto";
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio.src = sound.url;
      audio.load();
      checkAudio();
    });
  }

  // --------------------------------------------------
  // TEST UNITAIRE API TEXTE/JSON (Promise + cache)
  // --------------------------------------------------

  function testSingleApi(card, apiRes, index, useCache = true) {
    return new Promise(resolve => {
      const cacheKey = `api::${apiRes.url}`;

      if (apiRes.timer) clearTimeout(apiRes.timer);

      apiRes.status = "pending";
      updateResourceStatus(card, "api", index, apiRes);
      refresh();

      const finish = (status, saveToCache = true) => {
        if (apiRes.status !== "pending") return;
        if (saveToCache) {
          urlTestCache.set(cacheKey, status);
        }
        finishResource(apiRes, card, index, status);
        resolve();
      };

      if (useCache && urlTestCache.has(cacheKey)) {
        finish(urlTestCache.get(cacheKey), false);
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
  // EXÉCUTION QUIZ PAR QUIZ
  // --------------------------------------------------

  async function runQuizSection(section, retryOnly = false) {
    const cards = [...section.querySelectorAll(".item")];
    const tasks = [];
    const useCache = !retryOnly;

    for (const card of cards) {
      const state = states.get(card.dataset.key);
      if (!state) continue;

      state.images.forEach((image, index) => {
        if (retryOnly && image.status !== "error" && image.status !== "timeout") return;
        tasks.push(() => testSingleImage(card, image, index, useCache));
      });

      state.audio.forEach((sound, index) => {
        if (retryOnly && sound.status !== "error" && sound.status !== "timeout") return;
        tasks.push(() => testSingleAudio(card, sound, index, useCache));
      });

      state.api.forEach((apiRes, index) => {
        if (retryOnly && apiRes.status !== "error" && apiRes.status !== "timeout") return;
        tasks.push(() => testSingleApi(card, apiRes, index, useCache));
      });
    }

    for (let i = 0; i < tasks.length; i += CONCURRENCY) {
      const batch = tasks.slice(i, i + CONCURRENCY);
      await Promise.all(batch.map(fn => fn()));
    }
  }

  async function runAll(retryOnly = false) {
    if (isRunning) return;
    isRunning = true;
    runButton.disabled = true;
    retryButton.disabled = true;

    if (!retryOnly) {
      urlTestCache.clear();
    }

    const sections = [...document.querySelectorAll(".quiz")];
    for (const section of sections) {
      await runQuizSection(section, retryOnly);
    }

    isRunning = false;
    runButton.disabled = false;
    retryButton.disabled = false;
    refresh();
  }

  // --------------------------------------------------
  // CRÉATION DES CARTES
  // --------------------------------------------------

  function makeCard(quiz, item, index, resources) {
    const key = `${quiz.path}::${index}`;
    const state = getItemState(key);

    state.images = resources.images;
    state.audio = resources.audio;
    state.api = resources.api;

    const card = document.createElement("article");
    card.className = "item";
    card.dataset.key = key;

    const imageHtml = resources.images.map((image, i) => {
      if (!autoImages.checked) {
        return `
          <div class="preview" style="display:grid;place-items:center">
            Aperçu désactivé
          </div>
          <div class="status muted" data-image-status="${i}">
            Image non testée
          </div>`;
      }

      return `
        <img
          class="preview"
          alt="${esc(getName(item, index))}"
          data-image="${i}"
        >
        <div class="status pending" data-image-status="${i}">
          Image en attente…
        </div>
        <div class="muted" data-image-url="${i}">${esc(image.url)}</div>`;
    }).join("");

    const audioHtml = resources.audio.map((sound, i) => `
      <div class="audio-block">
        <div class="muted">${esc(sound.key || "Musique")}</div>

        <audio
          controls
          preload="none"
          data-audio="${i}"
        ></audio>

        <div class="status pending" data-audio-status="${i}">
          Audio en attente de vérification…
        </div>

        <div class="muted">${esc(sound.url)}</div>
      </div>
    `).join("");

    const apiHtml = resources.api.map((apiRes, i) => `
      <div class="api-block">
        <div class="muted">${esc(apiRes.key || "API")}</div>
        <div class="status pending" data-api-status="${i}">
          API en attente de vérification…
        </div>
        <div class="muted">${esc(apiRes.url)}</div>
      </div>
    `).join("");

    const hasMedia =
      resources.images.length || resources.audio.length || resources.api.length;

    card.innerHTML = `
      ${imageHtml}

      <strong>${esc(getName(item, index))}</strong>

      <div class="muted">
        ${esc(item?.type ?? "type non précisé")} · ligne ${index + 1}
      </div>

      ${!hasMedia
        ? '<div class="status muted">Aucune image ou musique déclarée</div>'
        : ""}

      ${audioHtml}

      ${apiHtml}

      <details>
        <summary>Données de l'entrée</summary>
        <pre class="muted">${esc(JSON.stringify(item, null, 2))}</pre>
      </details>
    `;

    return card;
  }

  // --------------------------------------------------
  // AFFICHAGE DES QUIZ
  // --------------------------------------------------

  function render() {
    results.innerHTML = "";
    states.clear();

    quizzes.forEach(quiz => {
      const section = document.createElement("section");
      section.className = "quiz";
      section.dataset.path = quiz.path || "";

      const header = document.createElement("div");
      header.className = "quiz-head";

      header.innerHTML = `
        <div>
          <strong>${esc(quiz.name || quiz.path || "Quiz sans nom")}</strong>

          <div class="muted">
            ${Array.isArray(quiz.data) ? quiz.data.length : 0} entrées
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="run-quiz">Tester</button>
          <div class="quiz-status status pending">
            Non testé
          </div>
        </div>
      `;

      header.querySelector(".run-quiz").addEventListener("click", async () => {
        if (isRunning) return;
        isRunning = true;
        runButton.disabled = true;
        retryButton.disabled = true;
        await runQuizSection(section, false);
        isRunning = false;
        runButton.disabled = false;
        retryButton.disabled = false;
        refresh();
      });

      const details = document.createElement("details");
      details.open = false;

      const summary = document.createElement("summary");
      summary.textContent = "Afficher / masquer les entrées";

      const grid = document.createElement("div");
      grid.className = "items";

      const data = Array.isArray(quiz.data) ? quiz.data : [];

      data.forEach((item, index) => {
        const resources = collectResources(item, quiz);

        const hasMedia =
          resources.images.length || resources.audio.length || resources.api.length;

        if (!showAll.checked && !hasMedia) return;

        const card = makeCard(quiz, item, index, resources);

        grid.appendChild(card);
      });

      details.append(summary, grid);

      section.append(header, details);

      results.appendChild(section);
    });

    $("quiz-count").textContent = quizzes.length;

    refresh();
  }

  // --------------------------------------------------
  // ÉVÉNEMENTS
  // --------------------------------------------------

  runButton.addEventListener("click", () => {
    runAll(false);
  });

  retryButton.addEventListener("click", () => {
    runAll(true);
  });

  showAll.addEventListener("change", render);
  autoImages.addEventListener("change", render);

  // --------------------------------------------------
  // INITIALISATION
  // --------------------------------------------------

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