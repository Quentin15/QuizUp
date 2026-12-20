window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.drapeau = {
    name: "Trouver le drapeau",
    async generateQuizQuestions() {
        // Si la liste n'a pas encore été chargée, on la récupère
        if (!window.allQuizzes.drapeau._countryList) {
            const countryList = await getAllCountries(['code', 'name', 'flag']);
            if (!countryList || countryList.length === 0) {
                alert("Impossible de charger la liste des pays.");
                return;
            }
            window.allQuizzes.drapeau._countryList = countryList.map(country => ({
                name: country.name,
                code: country.code,
                image: `https://flagcdn.com/160x120/${country.code}.png`
            }));
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.drapeau._countryList,
            {
                getQuestion: () => "À quel pays ce drapeau appartient-il ?",
                getCorrectAnswer: c => c.name,
                getWrongPool: list => list.map(c => c.name),
                getImage: c => c.image
            }
        );
    }
};