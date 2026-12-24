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