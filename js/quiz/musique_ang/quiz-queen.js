window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.queen = {
    name: "Musiques de Queen",
    async generateQuizQuestions() {
        if (!window.allQuizzes.queen._musicList) {
            window.allQuizzes.queen._musicList = await chargerDiscographieItunes(
                "Queen",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.queen._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};