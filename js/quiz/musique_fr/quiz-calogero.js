window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.calogero = {
    name: "Musiques de Calogero",
    async generateQuizQuestions() {
        if (!window.allQuizzes.calogero._musicList) {
            window.allQuizzes.calogero._musicList = await chargerDiscographieItunes(
                "Calogero",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.calogero._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};