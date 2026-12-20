window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.led_zeppelin = {
    name: "Musiques de Led Zeppelin",
    async generateQuizQuestions() {
        if (!window.allQuizzes.led_zeppelin._musicList) {
            window.allQuizzes.led_zeppelin._musicList = await chargerDiscographieItunes(
                "Led Zeppelin",
                "FR"
            );
        }

        window.quizQuestions = generateQuiz(
            window.allQuizzes.led_zeppelin._musicList,
            {
                getQuestion: () => "Quel est le titre de cette chanson ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => item.previewUrl
            }
        );
    }
};