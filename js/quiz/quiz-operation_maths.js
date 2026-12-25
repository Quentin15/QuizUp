window.allQuizzes = window.allQuizzes || {};

window.allQuizzes.operation_maths = {
  name: "Opérations mathématiques",

  async generateQuizQuestions() {
    // Régénère de nouvelles opérations à chaque partie
    const questionsList = this.genererListeQuestions(200);

    window.quizQuestions = generateQuiz(questionsList, {
      getQuestion: (q) => q.question,
      getCorrectAnswer: (q) => q.reponse.toString(),
      getWrongPool: (_, q) => this.genererMauvaisesReponses(q.reponse)
    });
  },

  genererListeQuestions(nombre) {
    const operations = ["+", "-", "*", "/"];
    const questions = [];

    for (let i = 0; i < nombre; i++) {
      const op = operations[Math.floor(Math.random() * operations.length)];
      let a, b, reponse;

      if (op === "*") {
        a = Math.floor(Math.random() * 1001);
        b = Math.floor(Math.random() * 10) + 1;
        reponse = a * b;
      } else if (op === "/") {
        b = Math.floor(Math.random() * 10) + 1;
        const maxQuotient = Math.floor(1000 / b);
        reponse = Math.floor(Math.random() * (maxQuotient + 1));
        a = b * reponse;
      } else {
        a = Math.floor(Math.random() * 1001);
        b = Math.floor(Math.random() * 1001);
        reponse = op === "+" ? a + b : a - b;
      }

      const symbole = op === "*" ? "×" : op === "/" ? "÷" : op;
      questions.push({
        question: `${a} ${symbole} ${b} = ?`,
        reponse
      });
    }

    return questions;
  },

  genererMauvaisesReponses(correct) {
    const mauvaises = new Set();
    const unite = Math.abs(correct % 10);

    while (mauvaises.size < 3) {
      const decalage =
        (Math.floor(Math.random() * 20) + 1) * 10 * (Math.random() < 0.5 ? 1 : -1);
      const candidate = correct + decalage;

      if (candidate !== correct && Math.abs(candidate % 10) === unite) {
        mauvaises.add(candidate.toString());
      }
    }

    return [...mauvaises];
  }
};