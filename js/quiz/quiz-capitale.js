window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.capitale = {
    name: "Trouver la capitale",
    async generateQuizQuestions() {
        if (!window.allQuizzes.capitale._countryList) {
            const countryList = await getAllCountries(['code', 'name', 'capital']);
            if (!countryList || countryList.length === 0) {
                alert("Impossible de charger la liste des pays.");
                return;
            }
            // On stocke le nom du pays (fr), code, et capitale traduite
            window.allQuizzes.capitale._countryList = countryList.map(country => ({
                name: country.name, // nom en français
                code: country.code,
                capital: capitalesFr[country.capital] || country.capital // traduction si dispo
            }));
        }
        window.quizQuestions = generateQuiz(
          window.allQuizzes.capitale._countryList,
          {
              getQuestion: country => `Quelle est la capitale ${paysAvecDeterminant[country.name] || country.name} ?`,
              getCorrectAnswer: c => c.capital,
              getWrongPool: list => list.map(c => c.capital).filter(Boolean)
          }
      );
    }
};

