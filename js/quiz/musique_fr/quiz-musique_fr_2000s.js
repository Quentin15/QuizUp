window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_fr_2000s = {
    name: "Musiques françaises des années 2000",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_fr_2000s._musicList) {
            window.allQuizzes.musique_fr_2000s._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_fr_2000s._musicList,
            {
                getQuestion: () => "Quel est le titre de cette musique ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => `sounds/Français/${item.artist}/${item.music}.opus`
            }
        );
    }
};
