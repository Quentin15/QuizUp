window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.olivia_rodrigo = {
    name: "Musiques de Olivia Rodrigo",
    async generateQuizQuestions() {
        if (!window.allQuizzes.olivia_rodrigo._musicList) {
            window.allQuizzes.olivia_rodrigo._musicList = await chargerDiscographieItunes(
                "Olivia Rodrigo",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.olivia_rodrigo._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};