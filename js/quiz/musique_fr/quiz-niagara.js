window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.niagara = {
    name: "Musiques de Niagara",
    async generateQuizQuestions() {
        if (!window.allQuizzes.niagara._musicList) {
            window.allQuizzes.niagara._musicList = await chargerDiscographieItunes(
                "Niagara",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.niagara._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};