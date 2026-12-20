window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.goldman = {
    name: "Musiques de Jean-Jacques Goldman",
    async generateQuizQuestions() {
        if (!window.allQuizzes.goldman._musicList) {
            window.allQuizzes.goldman._musicList = await chargerDiscographieItunes(
                "Jean-Jacques Goldman",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.goldman._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};