registerMultiQuiz("capitale", {
  name: "Trouver la capitale",
  loadItems: async () => {
    const countryList = await getAllCountries(["code", "name", "capital"]);
    if (!countryList?.length) return [];

    return countryList
      .filter((country) => country.capital)
      .map((country) => ({
        name: country.name,
        code: country.code,
        capital: capitalesFr[country.capital] || country.capital,
        _mode: Math.random() < 0.5 ? "capitale" : "pays"
      }));
  },
  questionTypes: [
    {
      applies: (c) => c._mode === "capitale",
      getQuestion: (c) =>
        `Quelle est la capitale ${paysAvecDeterminant[c.name] || c.name} ?`,
      getCorrectAnswer: (c) => c.capital,
      getWrongPool: (list) => list.map((x) => x.capital)
    },
    {
      applies: (c) => c._mode === "pays",
      getQuestion: (c) =>
        `De quel pays <strong>${c.capital}</strong> est-elle la capitale ?`,
      getCorrectAnswer: (c) => c.name,
      getWrongPool: (list) => list.map((x) => x.name)
    }
  ]
});