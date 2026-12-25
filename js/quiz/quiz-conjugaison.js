window.allQuizzes = window.allQuizzes || {};

const CONJUGAISON_URL =
  "https://raw.githubusercontent.com/Drulac/Verbes-Francais-Conjugues/refs/heads/master/verbes_lowercase.json";

const VERBES_ETRE = new Set([
  "aller", "venir", "partir", "arriver", "sortir", "monter", "descendre",
  "naître", "mourir", "rester", "retourner", "tomber", "passer", "entrer",
  "rentrer", "devenir", "revenir", "advenir", "apparaître", "disparaître",
  "intervenir", "survenir", "échoir", "décéder", "accourir", "accroître",
  "éclore", "repaître", "renaître", "absenter", "ressortir", "repartir",
  "ressurgir", "resurgir", "repasser", "parvenir", "contrevenir", "convenir",
  "subvenir", "prévenir", "provenir", "circonvenir"
]);

const TEMPS_COMPOSES = new Set([
  "passé composé", "plus-que-parfait", "passé antérieur",
  "futur antérieur", "passé", "passé 1ère forme"
]);

const TEMPS_SANS_MODE = new Set([
  "futur antérieur", "futur simple", "passé simple",
  "passé composé", "passé antérieur"
]);

const PERSONNES_NORM = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
const PERSONNES_IMP = ["tu", "nous", "vous"];

const MAPPING_TEMPS_AUX = {
  indicatif: {
    "passé composé": "présent",
    "plus-que-parfait": "imparfait",
    "passé antérieur": "passé simple",
    "futur antérieur": "futur"
  },
  conditionnel: {
    "passé 1ère forme": "présent"
  },
  subjonctif: {
    "passé": "présent",
    "plus-que-parfait": "imparfait"
  },
  impératif: {
    "passé": "présent"
  },
  infinitif: {
    "passé": "présent"
  }
};

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const commenceParVoyelle = (mot) => /^[aeiouyàâäéèêëîïôöùûüÿœ]/i.test(mot.trim());

window.allQuizzes.conjugaison = {
  name: "Conjugaison française",

  async generateQuizQuestions() {
    if (!this._verbeList) {
      const response = await fetch(CONJUGAISON_URL);
      if (!response.ok) {
        alert("Impossible de charger la liste des verbes.");
        return;
      }
      const verbes = await response.json();
      this._auxiliaires = {
        etre: verbes.find((v) => v.infinitif?.présent?.[0] === "être"),
        avoir: verbes.find((v) => v.infinitif?.présent?.[0] === "avoir")
      };
      this._verbeList = verbes;
    }

    const questionsList = this.genererListeQuestions(200);
    window.quizQuestions = generateQuiz(questionsList, {
      getQuestion: (q) => q.question,
      getCorrectAnswer: (q) => q.bonneReponse,
      getWrongPool: (_, q) => q.distracteurs
    });
  },

  genererListeQuestions(nombre) {
    const questions = [];
    let safety = 0;

    while (questions.length < nombre && safety < nombre * 10) {
      safety++;
      const verbe = randomItem(this._verbeList);
      const tirage = this.tirerConjugaison(verbe);
      if (!tirage) continue;

      const { mode, temps, personne, forme } = tirage;
      const bonneReponse = this.assembleConjugaison(verbe, mode, temps, forme, personne);

      // Distracteurs (toujours avec le même pronom `personne`)
      const distracteurs = new Set();
      let essais = 0;
      while (distracteurs.size < 3 && essais < 30) {
        essais++;
        const alt = this.tirerConjugaison(verbe);
        if (!alt) continue;
        const faux = this.assembleConjugaison(verbe, alt.mode, alt.temps, alt.forme, personne);
        if (faux && faux !== bonneReponse) distracteurs.add(faux);
      }

      if (distracteurs.size < 3) continue;

      const infinitif = verbe.infinitif.présent[0];
      const libelleTemps = temps === "passé 1ère forme" ? "passé" : temps;
      const modePrefix = TEMPS_SANS_MODE.has(temps) ? "" : `${mode} `;

      questions.push({
        question: `<b>${infinitif}</b>, ${modePrefix}${libelleTemps}`,
        bonneReponse,
        distracteurs: [...distracteurs]
      });
    }

    return questions;
  },

  tirerConjugaison(verbe) {
    const modes = Object.keys(verbe).filter((m) => m !== "infinitif" && m !== "participe");
    if (!modes.length) return null;

    const mode = randomItem(modes);
    const tempsList = Object.keys(verbe[mode] || {});
    if (!tempsList.length) return null;

    const temps = randomItem(tempsList);
    const personnesAutorisees =
      mode === "impératif" && ["présent", "passé"].includes(temps) ? PERSONNES_IMP : PERSONNES_NORM;

    let personne, forme;
    if (TEMPS_COMPOSES.has(temps)) {
      forme = verbe.participe?.passé?.[1] || "";
      personne = randomItem(personnesAutorisees);
    } else {
      const conjugaisons = verbe[mode][temps];
      if (!conjugaisons) return null;

      if (Array.isArray(conjugaisons)) {
        const idx = Math.floor(Math.random() * Math.min(personnesAutorisees.length, conjugaisons.length));
        personne = personnesAutorisees[idx];
        forme = conjugaisons[idx];
      } else {
        const cles = Object.keys(conjugaisons);
        if (!cles.length) return null;
        personne = randomItem(cles);
        forme = conjugaisons[personne];
      }
    }

    if (!personne || !forme) return null;
    if (mode === "impératif" && !PERSONNES_IMP.includes(personne)) return null;

    return { mode, temps, personne, forme };
  },

  assembleConjugaison(verbe, mode, temps, forme, personne) {
    let verbeFinal = forme.trim();

    if (TEMPS_COMPOSES.has(temps)) {
      const infinitif = verbe.infinitif.présent[0];
      const auxKey = VERBES_ETRE.has(infinitif) ? "etre" : "avoir";
      const tempsAux = MAPPING_TEMPS_AUX[mode]?.[temps] || temps;
      const auxConjugue = this.getAuxiliaireConjugue(this._auxiliaires[auxKey], mode, tempsAux, personne);
      if (!auxConjugue) return "";
      verbeFinal = `${auxConjugue} ${verbeFinal}`;
    }

    if (mode === "impératif") {
      return verbeFinal;
    }

    const sujet = personne === "je" && commenceParVoyelle(verbeFinal) ? "j’" : `${personne} `;
    const prefixe =
      mode === "subjonctif" ? (commenceParVoyelle(sujet) ? "qu’" : "que ") : "";

    return `${prefixe}${sujet}${verbeFinal}`.trim();
  },

  getAuxiliaireConjugue(auxiliaire, mode, temps, personne) {
    const formes = auxiliaire?.[mode]?.[temps];
    if (!formes) return null;

    if (Array.isArray(formes)) {
      const personnes = mode === "impératif" ? PERSONNES_IMP : PERSONNES_NORM;
      const idx = personnes.indexOf(personne);
      return idx >= 0 ? formes[idx] || null : null;
    }
    return formes[personne] || null;
  }
};