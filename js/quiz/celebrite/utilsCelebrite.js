/**
 * Enregistre un quiz de célébrités en s'appuyant sur registerImageQuiz.
 * @param {string} slug - Identifiant court du quiz ("" pour "celebrite", sinon "XXe", "XIXe", etc.).
 * @param {string} subtitle - Fin du titre (ex: "(0 – 2023)", "née au XXe siècle").
 * @param {Array<object>} items - Tableau des célébrités (data).
 * @param {string} [baseUrl=""] - URL de base si les images sont relatives.
 * @param {object} [options={}] - Options supplémentaires (ex: { filterBySex: false }).
 */
function registerCelebriteQuiz(slug, subtitle, items, baseUrl = "", { filterBySex = true } = {}) {
  const getSex = (p) => p.sexe || "M";

  registerImageQuiz(slug ? `celebrite_${slug}` : "celebrite", {
    name: `Trouver la célébrité ${subtitle}`,
    layout: "gd-img",
    baseUrl,
    items,
    getWrongPool: (list, p) => {
      const targetSex = getSex(p);
      return list
        .filter((i) => i.nom !== p.nom && (!filterBySex || getSex(i) === targetSex))
        .map((i) => i.nom);
    }
  });
}