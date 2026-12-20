window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.departement = {
    name: "Trouver le département",
    async generateQuizQuestions() {
        // Si la liste n'a pas encore été chargée, on la récupère
        if (!window.allQuizzes.departement._departementList) {
            const departementList = await getDepartements();
            if (!departementList || departementList.length === 0) {
                alert("Impossible de charger la liste des départements.");
                return;
            }
            window.allQuizzes.departement._departementList = departementList.map(dep => ({
                nom: dep.nom,
                code: dep.code,
            }));
        }
        const quizQuestionsData = window.allQuizzes.departement._departementList.map(dep => {
            const _mode = Math.random() < 0.5 ? 'nom' : 'code';
            return { ...dep, _mode };
        });
        window.quizQuestions = generateQuiz(
            quizQuestionsData,
            {
                getQuestion: d => d._mode === 'nom' ? `Quel département a pour numéro <strong>${d.code}</strong> ?`
                        : `Quel est le numéro du département <strong>${d.nom}</strong> ?`,
                getCorrectAnswer: d => d._mode === 'code' ? d.code : d.nom,
                getWrongPool: (list, d) => list.map(x => x[d._mode === 'code' ? 'code' : 'nom']),
            }
        );
    }
};
