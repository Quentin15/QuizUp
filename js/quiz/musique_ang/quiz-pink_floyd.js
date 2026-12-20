window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.pink_floyd = {
    name: "Musiques de Pink Floyd",
    async generateQuizQuestions() {
        if (!window.allQuizzes.pink_floyd._musicList) {
            window.allQuizzes.pink_floyd._musicList = await chargerDiscographieItunes(
                "Pink Floyd",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.pink_floyd._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};
