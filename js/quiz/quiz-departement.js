registerMultiQuiz("departement", {
  name: "Trouver le département",
  loadItems: async () => {
    const list = await getDepartements();
    if (!list?.length) return [];
    return list.map(({ nom, code }) => ({
      nom,
      code,
      _mode: Math.random() < 0.5 ? "nom" : "code"
    }));
  },
  questionTypes: [
    {
      applies: (d) => d._mode === "nom",
      getQuestion: (d) => `Quel département a pour numéro <strong>${d.code}</strong> ?`,
      getCorrectAnswer: (d) => d.nom,
      getWrongPool: (list) => list.map((x) => x.nom)
    },
    {
      applies: (d) => d._mode === "code",
      getQuestion: (d) => `Quel est le numéro du département <strong>${d.nom}</strong> ?`,
      getCorrectAnswer: (d) => d.code,
      getWrongPool: (list) => list.map((x) => x.code)
    }
  ]
});