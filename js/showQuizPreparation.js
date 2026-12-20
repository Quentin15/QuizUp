/**
 * Affiche l'écran de préparation du quiz avec image, titre et bouton démarrer.
 */
function showQuizPreparation() {
  const quiz = QuizApp.quiz;
  const container = document.getElementById('quiz-questions');
  if (!container) return;

  if (!quiz) {
    container.innerHTML = `<h2>Quiz introuvable.</h2>`;
    return;
  }

  // Si c'est un quiz iTunes, on ne met pas src tout de suite pour éviter ERR_FILE_NOT_FOUND
  const imgSrcAttr = quiz.itunesArtist ? '' : `src="${escapeHTML(quiz.image)}"`;

  container.innerHTML = `
    <div class="quiz-container">
      <img 
        id="quiz-preparation-img"
        ${imgSrcAttr}
        alt="${escapeHTML(quiz.titre)}" 
        class="quiz-image"
        width="200"
      >
      <div class="quiz-title">${escapeHTML(quiz.titre)}</div>
      <p class="quiz-presentation-nbquestions">
        Nombre de questions : <strong>${escapeHTML(window.quizQuestions.length || '?')}</strong>
      </p>
      <br>
      <button id="start-quiz-btn" class="start-quiz-btn">Démarrer le quiz</button>
    </div>
  `;

  // Chargement dynamique de la pochette depuis iTunes si applicable
  if (quiz.itunesArtist && typeof getImageArtisteItunes === 'function') {
    const img = document.getElementById('quiz-preparation-img');
    getImageArtisteItunes(quiz.itunesArtist).then(url => {
      if (url) {
        img.src = url;
      } else if (quiz.image) {
        img.src = quiz.image;
      }
    });
  }

  document.getElementById('start-quiz-btn').addEventListener('click', () => {
    startQuiz(container);
  });
}