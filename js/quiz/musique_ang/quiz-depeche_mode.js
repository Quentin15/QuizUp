window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.depeche_mode = {
    name: "Musiques de Depeche Mode",
    async generateQuizQuestions() {
        if (!window.allQuizzes.depeche_mode._musicList) {
            window.allQuizzes.depeche_mode._musicList = await chargerDiscographieItunes(
                "Depeche Mode",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.depeche_mode._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};
