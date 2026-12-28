const PRELOAD_BUFFER = 5; // Nombre de questions à précharger au lancement

/**
 * Récupère la source d'un média audio, que ce soit une chaîne ou un objet {url, ...}.
 */
function getMusicSrc(music) {
  return (typeof music === 'object' && music !== null && 'url' in music) ? music.url : music;
}

/**
 * Précharge les médias (images et musiques) d'un tableau de questions, avec barre de chargement.
 */
function preloadMediaBatch(questions) {
  const media = [];
  questions.forEach(q => {
    if (q.image) media.push({ type: 'image', src: q.image });
    if (q.music) media.push({ type: 'music', src: getMusicSrc(q.music) });
  });

  const total = media.length;
  if (total === 0) return Promise.resolve();

  const bar = document.getElementById('quiz-preload-bar');
  const progress = document.getElementById('quiz-preload-progress');
  const text = document.getElementById('quiz-preload-text');
  if (bar) bar.style.display = '';
  if (text) text.style.display = '';

  let loaded = 0;
  function updateBar() {
    loaded++;
    const percent = Math.round(100 * loaded / total);
    if (progress) progress.style.width = percent + '%';
    if (text) text.textContent = `Chargement du quiz… (${loaded}/${total})`;
  }

  return Promise.all(media.map(item => {
    return new Promise(res => {
      if (item.type === 'image') {
        const img = new Image();
        img.onload = img.onerror = () => { updateBar(); res(); };
        img.src = item.src;
      } else {
        const audio = new Audio();
        audio.preload = 'auto';
        audio.oncanplaythrough = audio.onerror = () => { updateBar(); res(); };
        audio.src = item.src;
        audio.load();
      }
    });
  })).then(() => {
    if (bar) bar.style.display = 'none';
    if (text) text.style.display = 'none';
  });
}

/**
 * Précharge en tâche de fond les médias des questions suivantes (buffer glissant, sans barre).
 */
function preloadBufferMedia(questions, fromIndex) {
  for (let i = fromIndex; i < fromIndex + PRELOAD_BUFFER && i < questions.length; i++) {
    const q = questions[i];
    if (q?.image) {
      const img = new Image();
      img.src = q.image;
    }
    if (q?.music) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = getMusicSrc(q.music);
      audio.load();
    }
  }
}

/**
 * Charge dynamiquement un quiz, prépare les questions et précharge les premiers médias.
 */
async function quizLoader(quizScriptName, quizId) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = quizScriptName;

    script.onload = async () => {
      setTimeout(async () => {
        const quizObj = window.allQuizzes?.[quizId];
        if (!quizObj || typeof quizObj.generateQuizQuestions !== 'function') {
          reject('Quiz non trouvé ou mal formaté');
          return;
        }

        try {
          window.currentQuiz = quizObj;
          await window.currentQuiz.generateQuizQuestions();

          const questions = window.quizQuestions;
          if (Array.isArray(questions) && questions.length > 0) {
            await preloadMediaBatch(questions.slice(0, PRELOAD_BUFFER));
            setTimeout(() => preloadBufferMedia(questions, PRELOAD_BUFFER), 0);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      }, 0);
    };

    script.onerror = () => reject('Erreur de chargement du script quiz');
    document.head.appendChild(script);
  });
}