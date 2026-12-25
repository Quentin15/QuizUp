window.allQuizzes = window.allQuizzes || {};

window.allQuizzes.departement = {
  name: "Trouver le département",
  async generateQuizQuestions() {
    if (!this._departementList) {
      const departementList = await getDepartements();
      if (!departementList || departementList.length === 0) {
        alert("Impossible de charger la liste des départements.");
        return;
      }
      this._departementList = departementList.map(({ nom, code }) => ({ nom, code }));
    }

    const quizQuestionsData = this._departementList.map((dep) => ({
      ...dep,
      _mode: Math.random() < 0.5 ? "nom" : "code"
    }));

    window.quizQuestions = generateQuiz(quizQuestionsData, {
      getQuestion: (d) =>
        d._mode === "nom"
          ? `Quel département a pour numéro <strong>${d.code}</strong> ?`
          : `Quel est le numéro du département <strong>${d.nom}</strong> ?`,
      getCorrectAnswer: (d) => (d._mode === "code" ? d.code : d.nom),
      getWrongPool: (list, d) => list.map((x) => x[d._mode === "code" ? "code" : "nom"])
    });
  }
};