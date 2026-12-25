registerImageQuiz("drapeau", {
  name: "Trouver le drapeau",
  question: "À quel pays ce drapeau appartient-il ?",
  loadItems: async () => {
    const countryList = await getAllCountries(["code", "name", "flag"]);
    if (!countryList || countryList.length === 0) {
      alert("Impossible de charger la liste des pays.");
      return [];
    }
    return countryList.map((country) => ({
      nom: country.name,
      image: `https://flagcdn.com/160x120/${country.code}.png`
    }));
  }
});