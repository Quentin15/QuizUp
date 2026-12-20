window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.lemarchal = {
    name: "Musiques de Grégory Lemarchal",
    async generateQuizQuestions() {
        if (!window.allQuizzes.lemarchal._musicList) {
            window.allQuizzes.lemarchal._musicList = await chargerDiscographieItunes(
                "Grégory Lemarchal",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.lemarchal._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};