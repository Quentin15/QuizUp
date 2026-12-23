const ACE_ATTORNEY_BASE_URL = "https://static.wikia.nocookie.net/aceattorney/images/";

/**
 * Enregistre un quiz de personnages Ace Attorney en s'appuyant sur registerImageQuiz.
 * @param {string} slug - Identifiant court du jeu (ex: "aa", "aa2", "aa3").
 * @param {string} subtitle - Sous-titre du jeu (laisser vide "" pour le 1er opus).
 * @param {Array<object>} items - Tableau des personnages (data).
 */
function registerAceAttorneyQuiz(slug, subtitle, items) {
  const name = subtitle
    ? `Trouver le personnage de Ace Attorney ${subtitle}`
    : "Trouver le personnage de Ace Attorney";

  registerImageQuiz(`personnage_ace_attorney_${slug}`, {
    name,
    question: "Qui est-ce ?",
    items,
    getImage: (personnage) =>
      personnage.image ? `${ACE_ATTORNEY_BASE_URL}${personnage.image}` : personnage.notfound
  });
}