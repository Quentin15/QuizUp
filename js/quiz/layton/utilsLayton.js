/**
 * Enregistre un quiz musical Professeur Layton en s'appuyant sur registerMusicQuiz.
 * @param {string} slug - Identifiant court du jeu (ex: "ha", "ev", "bp", "dp", "dl", "am").
 * @param {string} title - Sous-titre du jeu (ex: "et l'Héritage des Aslantes").
 * @param {string} baseUrl - URL de base des MP3 pour cet album.
 * @param {Array<object>} items - Tableau des musiques (data).
 * @param {object} [extraQuestions={}] - Surcharges ou types de questions supplémentaires.
 */
function registerLaytonMusicQuiz(slug, title, baseUrl, items, extraQuestions = {}) {
  registerMusicQuiz(`musique_layton_${slug}`, {
    name: `Musiques de Professeur Layton ${title}`,
    baseUrl,
    items,
    questionsByType: {
      personnage: "Qui a cette musique pour thème ?",
      evenement: "À quelle occasion peut-on entendre cette musique ?",
      lieu: "Où peut-on entendre cette musique ?",
      ...extraQuestions
    }
  });
}