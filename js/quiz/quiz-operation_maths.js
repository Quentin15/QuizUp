window.allQuizzes = window.allQuizzes || {};

window.allQuizzes.operation_maths = {
    name: "Opérations mathématiques",
    async generateQuizQuestions() {
        if (!window.allQuizzes.operation_maths._questionsList) {
            window.allQuizzes.operation_maths._questionsList = this.genererListeQuestions(200);
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.operation_maths._questionsList,
            {
                getQuestion: q => q.question,
                getCorrectAnswer: q => q.reponse.toString(),
                getWrongPool: (_, q) => this.genererMauvaisesReponses(q)
            }
        );
    },

    genererListeQuestions(nombre) {
        const operations = ['+', '-', '*', '/'];
        const questions = [];

        while (questions.length < nombre) {
            const operation = operations[Math.floor(Math.random() * operations.length)];
            let a, b, reponse;

            if (operation === '*') {
                a = Math.floor(Math.random() * 1001);
                b = Math.floor(Math.random() * 10) + 1; // b ∈ [1,10]
                reponse = a * b;
            } else if (operation === '/') {
                b = Math.floor(Math.random() * 10) + 1; // b ∈ [1,10]
                const maxQuotient = Math.floor(1000 / b);
                const quotient = Math.floor(Math.random() * (maxQuotient + 1));
                a = b * quotient;
                reponse = quotient;
            } else {
                a = Math.floor(Math.random() * 1001);
                b = Math.floor(Math.random() * 1001);
                switch (operation) {
                    case '+': reponse = a + b; break;
                    case '-': reponse = a - b; break; // peut être négatif
                }
            }

            // On ne filtre plus les résultats négatifs pour la soustraction
            if (Number.isInteger(reponse) && a <= 1000) {
                questions.push({
                    question: `${a} ${operation === '*' ? '×' : operation} ${b} = ?`,
                    reponse: reponse,
                    operation: operation
                });
            }
        }
        return questions;
    },

    genererMauvaisesReponses(question) {
        const mauvaises = [];
        const correct = question.reponse;
        const unite = Math.abs(correct % 10); // pour les négatifs, chiffre des unités positif

        while (mauvaises.length < 3) {
            // Décale de ±10, ±20, etc., pour garder le même chiffre des unités
            const decalage = (Math.floor(Math.random() * 20) + 1) * 10 * (Math.random() < 0.5 ? 1 : -1);
            const candidate = correct + decalage;
            if (
                candidate !== correct &&
                !mauvaises.includes(candidate) &&
                Math.abs(candidate % 10) === unite
            ) {
                mauvaises.push(candidate);
            }
        }
        return mauvaises;
    }
};
