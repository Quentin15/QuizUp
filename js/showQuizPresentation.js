/**
 * Affiche la présentation du quiz sélectionné.
 */
function showQuizPresentation() {
  const quiz = QuizApp.quiz;
  const quizId = QuizApp.quizId;
  const container = document.getElementById('quiz-presentation');
  if (!container) return;

  if (quiz) {
    // Si un artiste iTunes est défini, on ne met pas src tout de suite pour éviter ERR_FILE_NOT_FOUND
    const imgSrcAttr = quiz.itunesArtist ? '' : `src="${escapeHTML(quiz.image)}"`;

    container.innerHTML = `
      <section class="quiz-presentation-content">
        <img 
          id="quiz-presentation-img"
          ${imgSrcAttr}
          alt="${escapeHTML(quiz.titre)}" 
          class="quiz-presentation-image"
          width="150"
        >
        <h1 class="quiz-presentation-title">${escapeHTML(quiz.titre)}</h1>
        <p class="quiz-presentation-description">${escapeHTML(quiz.description || '')}</p>
        <a 
          href="quiz-questions.html?quiz=${encodeURIComponent(quizId)}" 
          class="start-btn quiz-start-btn"
        >Commencer le quiz</a>
      </section>
    `;

    // Chargement dynamique de la pochette depuis iTunes si applicable
    if (quiz.itunesArtist && typeof getImageArtisteItunes === 'function') {
      const img = document.getElementById('quiz-presentation-img');
      getImageArtisteItunes(quiz.itunesArtist).then(url => {
        if (url) {
          img.src = url;
        } else if (quiz.image) {
          img.src = quiz.image;
        }
      });
    }
  } else {
    container.innerHTML = `
      <section class="quiz-presentation-error">
        <h1>Quiz introuvable</h1>
        <p>Ce quiz n'existe pas ou n'est pas encore disponible.</p>
      </section>
    `;
  }
}