// ==============================
//  GESTIONNAIRE PRINCIPAL DU QUIZ
// ==============================

const QuizApp = {
  get quizId() { return getQuizParam(); },
  get quiz() { return quizzes[this.quizId]; },
  get hasMusic() { return this.quiz && this.quiz.music; }
};

// Préchargement des sons principaux
const soundCorrect = createAudio('sounds/right.opus', 0.15);
const soundWrong   = createAudio('sounds/wrong.opus', 0.15);
const soundShows   = createAudio('sounds/questionShows.opus', 0.3);

/**
- Démarre le quiz dans le conteneur donné.
- @param {HTMLElement} container - Élément HTML où afficher le quiz.
 */
function startQuiz(container) {
  console.log(`[Quiz: ${QuizApp.quizId}] ${window.quizQuestions.length} questions`, window.quizQuestions);
  // --- Initialisation de la musique d’ambiance si besoin ---
  if (!QuizApp.hasMusic) {
    const ambianceAudio = document.getElementById('quiz-ambiance');
    if (ambianceAudio) {
      ambianceAudio.volume = 0.3;
      ambianceAudio.play().catch(() => {});
    }
  }

  let current = 0;
  let score = 0;
  let finished = false;

  // --- Récupération unique du logo iTunes pour tout le quiz ---
  const quizRef = QuizApp.quiz;
  let quizLogoUrl = quizRef.itunesArtist ? '' : quizRef.image;

  if (quizRef.itunesArtist && typeof getImageArtisteItunes === 'function') {
    getImageArtisteItunes(quizRef.itunesArtist).then(url => {
      quizLogoUrl = url || quizRef.image;
      const logoImg = container.querySelector('.quiz-logo');
      if (logoImg && quizLogoUrl) {
        logoImg.src = quizLogoUrl;
      }
    });
  }

  /**
   * Révèle l'image floutée (si le quiz utilise blur: true).
   */
  function revealImage() {
    const img = container.querySelector('.quiz-image-large, .quiz-image');
    if (img) img.classList.add('revealed');
  }

  /**
- Affiche la question courante et gère toute la logique d'affichage/réponse.
   */
  function renderQuestion() {
    if (finished) return;

    soundShows.currentTime = 0;
    soundShows.play().catch(() => {});

    const timeLimit = 10; // secondes par question
    const q = window.quizQuestions[current];
    const quiz = QuizApp.quiz;

    // Précharge les médias des prochaines questions (glissant)
    preloadBufferMedia(window.quizQuestions, current + 1);

    // --- Affichage de l’en-tête et du média ---
    const logoSrcAttr = quizLogoUrl ? `src="${quizLogoUrl}"` : '';

    container.innerHTML = `
      <div class="quiz-header">
        <div class="quiz-title-img">
          <img ${logoSrcAttr} class="quiz-logo" alt="Logo du quiz">
          <span class="quiz-title">${quiz.titre || quiz.name}</span>
        </div>
        <div class="quiz-timer-container" id="quiz-timer-container"></div>
        <div class="quiz-score">Score : ${score} / ${window.quizQuestions.length}</div>
      </div>
      <br>
      <div class="quiz-question">${q.question}</div>
      ${getMediaHtml(q)}
      ${quiz.layout === "gd-img" ? "" : '<div class="quiz-answers-grid" id="answers-grid"></div>'}
    `;

    if (q.partition) {
      if (QuizApp.quizId === "musique_zelda_ww") renderWindPartition(q);
      else if (QuizApp.quizId === "musique_zelda_oot" || QuizApp.quizId === "musique_zelda_mm") renderOcarinaPartition(q);
      else renderSpiritPartition(q);
    }
    playAudioSegment(q);

    // --------- KaTeX auto-render pour la question ---------
    if (window.renderMathInElement) {
      const questionEl = container.querySelector('.quiz-question');
      renderMathInElement(questionEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false
      });
    }

    // --- Affichage du timer circulaire ---
    renderTimer(timeLimit);

    let timerStopped = false;
    let timerFinished = false;
    let soundPlayed = false;

    // =========================
    // TIMER ROBUSTE BASÉ SUR L'HORLOGE RÉELLE
    // =========================
    let startTime;
    const duration = timeLimit * 1000;

    /**
- Affiche les boutons de réponse et gère les clics.
     */
    function showAnswers() {
      const answersGrid =
        container.querySelector('.quiz-answers-col #answers-grid') ||
        container.querySelector('#answers-grid');
      answersGrid.innerHTML = q.answers.map((ans, i) => {
        if (typeof ans === "string" && (ans.includes("http") || ans.includes(".webp"))) {
          return `<button data-index="${i}">
            <img src="${ans}" class="quiz-answer-img" alt="Réponse" style="width:70px;height:auto;max-height:70px;">
          </button>`;
        } else {
          return `<button data-index="${i}">${ans}</button>`;
        }
      }).join('');

      // --------- KaTeX auto-render pour les réponses ---------
      if (window.renderMathInElement) {
        renderMathInElement(answersGrid, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false
        });
      }

      updateTimerDisplay(1, timeLimit);
      startTime = performance.now();
      timerStopped = false;
      requestAnimationFrame(animateTimer);

      function animateTimer() {
        if (timerStopped) return;
        const now = performance.now();
        const elapsed = now - startTime;
        const progress = Math.max(0, 1 - elapsed / duration);
        const secondsLeft = Math.max(0, timeLimit - Math.floor(elapsed / 1000));

        updateTimerDisplay(progress, secondsLeft);

        if (progress > 0) {
          requestAnimationFrame(animateTimer);
        } else {
          handleWrongAnswer();
        }
      }

      answersGrid.querySelectorAll('button').forEach(btn => {
        btn.onclick = function () {
          if (timerStopped) return;
          timerStopped = true;
          answersGrid.querySelectorAll('button').forEach(b => b.disabled = true);

          const idx = Number(this.getAttribute('data-index'));
          if (idx === q.correct) {
            handleCorrectAnswer(this);
          } else {
            this.classList.add('incorrect');
            handleWrongAnswer();
          }
        };
      });
    }

    // --- Gestion du retour de visibilité pour jouer le son si besoin ---
    function onVisibility() {
      if (!document.hidden && timerFinished && !soundPlayed) {
        soundWrong.currentTime = 0;
        soundWrong.play().catch(() => {});
        soundPlayed = true;
        document.removeEventListener('visibilitychange', onVisibility);
      }
    }
    document.addEventListener('visibilitychange', onVisibility);

    /**
- Gère la bonne réponse.
- @param {HTMLElement} btn - Le bouton cliqué.
     */
    function handleCorrectAnswer(btn) {
      document.removeEventListener('visibilitychange', onVisibility);
      soundCorrect.currentTime = 0;
      soundCorrect.play().catch(() => {});
      btn.classList.add('correct');
      revealImage();
      score++;
      container.querySelector('.quiz-score').textContent = `Score : ${score} / ${window.quizQuestions.length}`;

      setTimeout(() => {
        current++;
        if (current < window.quizQuestions.length) {
          renderQuestion();
        } else {
          showQuizResult(true);
        }
      }, 2000);
    }

    /**
- Gère la mauvaise réponse ou le temps écoulé.
     */
    function handleWrongAnswer() {
      if (timerFinished) return;
      timerStopped = true;
      timerFinished = true;

      if (!document.hidden && !soundPlayed) {
        soundWrong.currentTime = 0;
        soundWrong.play().catch(() => {});
        soundPlayed = true;
        document.removeEventListener('visibilitychange', onVisibility);
      }

      const answersGrid = container.querySelector('#answers-grid');
      answersGrid.querySelectorAll('button').forEach(button => {
        button.disabled = true;
      });

      setTimeout(() => {
        answersGrid.querySelectorAll('button')[q.correct].classList.add('correct');
        revealImage();
      }, 1500);

      setTimeout(() => {
        showQuizResult(false);
      }, 4000);
    }

    /**
- Gère la disponibilité du média (image ou audio).
     */
    function onMediaReady() {
      setTimeout(showAnswers, (quiz.moreTime ? 2000 : 1200));
    }

    // --- Gestion du média prêt (y compris en cas d'erreur de chargement) ---
    if (q.image) {
      const img = container.querySelector('.quiz-image-large') ||
        container.querySelector('.quiz-image');
      img.onload = onMediaReady;
      img.onerror = onMediaReady;
      if (img.complete) onMediaReady();
    } else if (q.music) {
      const audioEl = container.querySelector('.quiz-audio');
      audioEl.oncanplaythrough = onMediaReady;
      audioEl.onerror = onMediaReady;
      if (audioEl.readyState >= 3) onMediaReady();
    } else {
      onMediaReady();
    }
  }

  /**
- Affiche le résultat du quiz.
- @param {boolean} allCorrect - Vrai si toutes les réponses sont correctes.
   */
  function showQuizResult(allCorrect) {
    container.innerHTML = `
      <div class="quiz-container">
        <h2>Quiz terminé !</h2>
        <div class="quiz-score">
          ${allCorrect
            ? `Bravo, tu as répondu correctement à toutes les questions !`
            : `Tu as obtenu <strong>${score}</strong> bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''}.`}
        </div>
        <a href="quiz-questions.html?quiz=${encodeURIComponent(QuizApp.quizId)}" class="quiz-next-btn" style="margin-top:30px; display:block; text-decoration: none;">Réessayer</a>
        <a href="categories.html" class="quiz-next-btn" style="margin-top:30px; display:block; text-decoration: none;">Retour aux catégories</a>
      </div>
    `;
    saveRecord(QuizApp.quiz.titre, score);
  }

  /**
- Génère le HTML pour l'image, l'audio ou la partition de la question.
- @param {Object} q - Question courante.
- @returns {string} - HTML du média.
   */
  function getMediaHtml(q) {
    const quiz = QuizApp.quiz;
    const blurClass = quiz.blur ? ' quiz-logo-blur' : '';

    if (quiz.layout === "gd-img" && q.image) {
      return `
        <div class="quiz-media-row">
          <div class="quiz-image-col">
            <img src="${q.image}" class="quiz-image-large${blurClass}" alt="Image de la question">
          </div>
          <div class="quiz-answers-col">
            <div id="answers-grid"></div>
          </div>
        </div>
      `;
    }
    if (q.partition) {
      return `<div class="quiz-partition"></div>`;
    } else if (q.image) {
      return `<img src="${q.image}" class="quiz-image${blurClass}" alt="Image de la question">`;
    } else if (q.music) {
      const url = q.music.url || q.music;
      return `
        <audio id="quiz-audio" class="quiz-audio" preload="auto">
          <source src="${url}">
          Votre navigateur ne supporte pas l'audio.
        </audio>
      `;
    }
    return '';
  }

  /**
- Joue un segment audio pour la question si besoin.
- @param {Object} q - Question courante.
   */
  function playAudioSegment(q) {
    const audio = document.getElementById('quiz-audio');
    if (!audio) return;

    let start = 0, duree = null;
    if (typeof q.music === 'object' && q.music !== null) {
      start = q.music.start || 0;
      duree = q.music.duree || null;
    }

    const startAudio = () => {
      audio.currentTime = start;
      audio.play().catch(() => {});
    };
    if (audio.readyState >= 1) {
      startAudio();
    } else {
      audio.addEventListener('loadedmetadata', startAudio, { once: true });
    }

    if (duree !== null) {
      audio.addEventListener('timeupdate', function stopAt() {
        if (audio.currentTime >= start + duree) {
          audio.pause();
          audio.removeEventListener('timeupdate', stopAt);
        }
      });
    }
  }

  /**
- Met à jour l'affichage du timer circulaire.
- @param {number} progress - Progrès entre 1 et 0.
- @param {number} secondsLeft - Secondes restantes.
   */
  const TIMER_RADIUS = 30;
  const TIMER_CIRCUMFERENCE = 2 * Math.PI * TIMER_RADIUS;

  function updateTimerDisplay(progress, secondsLeft) {
    const timerValue = document.getElementById('timer-value');
    if (timerValue) timerValue.textContent = secondsLeft;
    const timerBar = container.querySelector('.quiz-timer-bar');
    if (timerBar) {
      timerBar.setAttribute('stroke-dashoffset', TIMER_CIRCUMFERENCE * (1 - progress));
      timerBar.setAttribute('stroke', getTimerColor(progress));
    }
  }

  /**
- Affiche le timer SVG.
- @param {number} seconds - Durée en secondes.
   */
  function renderTimer(seconds) {
    const center = 40;
    const timerContainer = container.querySelector('#quiz-timer-container');
    timerContainer.innerHTML = `
      <svg class="quiz-timer-svg" width="80" height="80" viewBox="0 0 80 80">
        <circle class="quiz-timer-bg" cx="${center}" cy="${center}" r="${TIMER_RADIUS}" fill="none"/>
        <circle
            class="quiz-timer-bar"
            cx="${center}" cy="${center}" r="${TIMER_RADIUS}"
            fill="none"
            stroke="#28a745"
            stroke-dasharray="${TIMER_CIRCUMFERENCE}"
            stroke-dashoffset="0"
        />
      </svg>
      <div class="quiz-timer-value" id="timer-value">${seconds}</div>
    `;
  }

  // --- Lancement du quiz ---
  renderQuestion();
}

// ==============================
//  INITIALISATION SUR DOMContentLoaded
// ==============================

document.addEventListener('DOMContentLoaded', async () => {
  if (document.getElementById('quiz-presentation')) {
    showQuizPresentation();
  }
  if (document.getElementById('quiz-questions')) {
    const quizContainer = document.getElementById('quiz-questions');
    if (!QuizApp.quiz) {
      quizContainer.innerHTML = `<h2>Quiz introuvable.</h2>`;
      return;
    }
    try {
      await quizLoader(QuizApp.quiz.jsFile, QuizApp.quizId);
      showQuizPreparation();
    } catch (e) {
      quizContainer.innerHTML = `<h2>${escapeHTML(e)}</h2>`;
    }
  }
});