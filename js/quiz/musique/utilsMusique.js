/**
 * Enregistre un quiz de discographie via l'API iTunes.
 * @param {string} id - Identifiant du quiz (ex: "depeche_mode").
 * @param {string} artist - Nom exact de l'artiste (ex: "Depeche Mode").
 * @param {string} [country="FR"] - Code pays iTunes.
 */
function registerItunesQuiz(id, artist, country = "FR") {
  registerMusicQuiz(id, {
    name: `Musiques de ${artist}`,
    loadItems: () => chargerDiscographieItunes(artist, country),
    defaultQuestion: "Quel est le titre de cette chanson ?",
    getCorrectAnswer: (item) => item.music,
    getWrongPool: (list, item) =>
      list.filter((i) => i.music !== item.music).map((i) => i.music),
    getMusic: (item) => item.previewUrl,
    formatAnswer: formatMusics
  });
}

/**
 * Enregistre un quiz musical local (FR, Anglais, etc.) pour deviner l'artiste ou le titre.
 * @param {string} id - Identifiant du quiz (ex: "chanteur_ang", "musique_ang").
 * @param {object} config
 * @param {string} config.name - Nom du quiz.
 * @param {string} config.folder - Sous-dossier dans sounds/ (ex: "Anglais").
 * @param {Array<object>} config.items - Tableau des chansons (data).
 * @param {"artist"|"title"} [config.mode="artist"] - Ce qu'il faut deviner.
 * @param {string} [config.ext="opus"] - Extension des fichiers audio.
 */
function registerLocalMusicQuiz(id, {
  name,
  folder,
  items,
  mode = "artist",
  ext = "opus"
}) {
  const isTitle = mode === "title";

  registerMusicQuiz(id, {
    name,
    items,
    defaultQuestion: isTitle
      ? "Quel est le titre de cette musique ?"
      : "À qui doit-on cette musique ?",
    getCorrectAnswer: (item) => (isTitle ? item.music : item.artist),
    getWrongPool: (list, item) => {
      if (isTitle) {
        return list.filter((i) => i.music !== item.music).map((i) => i.music);
      }
      const isCollab = item.artist.includes("§");
      return list
        .filter((i) => i.artist !== item.artist && i.artist.includes("§") === isCollab)
        .map((i) => i.artist);
    },
    getMusic: (item) => `sounds/${folder}/${item.artist}/${item.music}.${ext}`,
    formatAnswer: isTitle ? formatMusics : formatArtists
  });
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