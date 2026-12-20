const data = [
    { question: "Calculer : \\(\\lvert\\sqrt{49}\\rvert\\)", correct: "\\(7\\)", wrongs: ["\\(5\\)", "\\(6\\)", "\\(8\\)"] },
    { question: "Que vaut  \\(\\lim_{x \\to +\\infty} (e^{-x})\\)  ?", correct: "\\(0^+\\)", wrongs: ["\\(-\\infty\\)", "\\(1\\)", "\\(+\\infty\\)"] },
    { question: "Quelle proposition est un groupe ?", correct: "\\((\\mathbb{Z},+)\\)", wrongs: ["\\((\\mathbb{Z},\\times)\\)", "\\((\\mathbb{N},+)\\)", "\\((\\mathbb{R},\\times)\\)"] },
    { question: "Quel est ce théorème : Si ABC est un triangle rectangle en A, alors \\(BC^2=AB^2+AC^2\\) ?", correct: "Théorème de Pythagore", wrongs: ["Théorème de Fermat", "Théorème de Rolle", "Théorème de Thalès"] },
    { question: "Un triangle équilatéral possède trois...", correct: "côtés égaux", wrongs: ["angles droits", "médianes confondues", "centres de symétrie"] },
    { question: "Quelle est la contraposée de \\(P \\Longrightarrow Q\\) ?", correct: "\\(\\lnot Q \\Longrightarrow \\lnot P\\)", wrongs: ["\\(Q \\Longrightarrow P\\)", "\\(\\neg P \\land Q\\)", "\\(P \\lor Q\\)"] },
]

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.maths = {
    name: "Mathématiques",
    async generateQuizQuestions() {
        if (!window.allQuizzes.maths._questionsList) {
            window.allQuizzes.maths._questionsList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.maths._questionsList,
            {
                getQuestion: q => q.question,
                getCorrectAnswer: q => q.correct,
                getWrongPool: (qList,q) => q.wrongs
            }
        );
    }
};
