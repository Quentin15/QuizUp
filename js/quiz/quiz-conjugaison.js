window.allQuizzes = window.allQuizzes || {};

window.allQuizzes.conjugaison = {
    name: "Conjugaison française",

    // 1. Chargement des verbes et génération des questions
    async generateQuizQuestions() {
        if (!this._questionsList) {
            const url = "https://raw.githubusercontent.com/Drulac/Verbes-Francais-Conjugues/refs/heads/master/verbes_lowercase.json";
            const response = await fetch(url);
            if (!response.ok) {
                alert("Impossible de charger la liste des verbes.");
                return;
            }
            const verbes = await response.json();
            this._auxiliaires = {
                etre: verbes.find(v => v.infinitif.présent[0] === "être"),
                avoir: verbes.find(v => v.infinitif.présent[0] === "avoir")
            };
            this._verbeList = verbes;
            this._questionsList = this.genererListeQuestions(200);
        }
        window.quizQuestions = generateQuiz(
            this._questionsList,
            {
                getQuestion: q => q.question,
                getCorrectAnswer: q => q.bonneReponse,
                getWrongPool: (_, q) => q.distracteurs
            }
        );
    },

    // 2. Liste des verbes pronominaux avec "être"
    verbesEtre: [
        "aller", "venir", "partir", "arriver", "sortir", "monter", "descendre",
        "naître", "mourir", "rester", "retourner", "tomber", "passer", "entrer",
        "rentrer", "devenir", "revenir", "advenir", "apparaître", "disparaître", "intervenir", "survenir", "échoir",
        "décéder", "accourir", "accroître", "éclore", "repaître", "renaître",
        "absenter", "ressortir", "repartir", "ressurgir", "resurgir", "repasser",
        "parvenir", "contrevenir", "convenir", "subvenir", "prévenir", "provenir",
        "circonvenir", "intervenir"
    ],

    // 3. Temps composés
    tempsComposes: [
        "passé composé", "plus-que-parfait", "passé antérieur", "futur antérieur", "passé", "passé 1ère forme"
    ],

    // 4. Génération des questions du quiz
    genererListeQuestions(nombre) {
        const questions = [];
        while (questions.length < nombre) {
            const verbe = this.choisirVerbeAleatoire(this._verbeList);
            const { mode, temps } = this.choisirModeTempsAleatoire(verbe);

            let personne, forme;
            if (this.tempsComposes.includes(temps)) {
                forme = this.getParticipePasse(verbe);
                personne = this.choisirPersonnePourAuxiliaire(mode, temps);
            } else {
                ({ personne, verbeConjugue: forme } = this.choisirPersonneAleatoire(verbe, mode, temps));
            }

            if (!this.isPersonneValide(mode, personne)) continue;
            if (!mode || !temps || !personne || !forme) continue;

            const bonneReponse = this.assembleConjugaison(verbe, mode, temps, forme, personne, this.verbesEtre);

            // Distracteurs
            const distracteurs = [];
            while (distracteurs.length < 3) {
                const { mode: m2, temps: t2 } = this.choisirModeTempsAleatoire(verbe);
                let p2, v2;
                if (this.tempsComposes.includes(t2)) {
                    v2 = this.getParticipePasse(verbe);
                    p2 = this.choisirPersonnePourAuxiliaire(m2, t2);
                } else {
                    ({ personne: p2, verbeConjugue: v2 } = this.choisirPersonneAleatoire(verbe, m2, t2));
                }
                if (!this.isPersonneValide(m2, p2)) continue;
                if (!m2 || !t2 || !v2) continue;
                const faux = this.assembleConjugaison(verbe, m2, t2, v2, personne, this.verbesEtre);
                if (faux !== bonneReponse && !distracteurs.includes(faux)) distracteurs.push(faux);
            }

            const p = this.getLibellePersonne(personne);
            questions.push({
                question: `<b>${verbe.infinitif.présent[0]}</b>, ${p}, ${
                    ["futur antérieur","futur simple","passé simple","passé composé","passé antérieur"].includes(temps)
                        ? ""
                        : mode + " "
                }${temps === "passé 1ère forme" ? "passé" : temps}`,
                bonneReponse,
                distracteurs
            });
        }
        return questions;
    },

    // 5. Tire un verbe aléatoire
    choisirVerbeAleatoire(verbeList) {
        return verbeList[Math.floor(Math.random() * verbeList.length)];
    },

    // 6. Tire un mode et un temps aléatoires
    choisirModeTempsAleatoire(verbe) {
        const modes = Object.keys(verbe).filter(m => m !== "infinitif" && m !== "participe");
        if (!modes.length) return { mode: null, temps: null };
        const mode = modes[Math.floor(Math.random() * modes.length)];
        let temps = Object.keys(verbe[mode])[Math.floor(Math.random() * Object.keys(verbe[mode]).length)];
        if (mode === "conditionnel") temps = "passé 1ère forme";
        return { mode, temps };
    },

    // 7. Tire une personne et la forme conjuguée correspondante
    choisirPersonneAleatoire(verbe, mode, temps) {
        if (!mode || !temps) return { personne: null, verbeConjugue: null };
        const conjugaisons = verbe[mode][temps];
        if (!conjugaisons) return { personne: null, verbeConjugue: null };

        if (Array.isArray(conjugaisons)) {
            if (mode === "impératif" && ["présent", "passé"].includes(temps)) {
                const personnesImp = ["tu", "nous", "vous"];
                const idx = Math.floor(Math.random() * personnesImp.length);
                return { personne: personnesImp[idx], verbeConjugue: conjugaisons[idx] };
            }
            const personnesNorm = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
            const idx = Math.floor(Math.random() * personnesNorm.length);
            return { personne: personnesNorm[idx], verbeConjugue: conjugaisons[idx] };
        } else {
            const personnes = Object.keys(conjugaisons);
            const idx = Math.floor(Math.random() * personnes.length);
            const personne = personnes[idx];
            return { personne, verbeConjugue: conjugaisons[personne] };
        }
    },

    // 8. Vérifie la validité de la personne pour le mode
    isPersonneValide(mode, personne) {
        if (mode === "impératif") {
            return ["tu", "nous", "vous"].includes(personne);
        }
        return !!personne;
    },

    // 9. Tire une personne pour l'auxiliaire à l'impératif ou autre
    choisirPersonnePourAuxiliaire(mode = null, temps = null) {
        if (mode === "impératif" && ["présent", "passé"].includes(temps)) {
            const personnesImp = ["tu", "nous", "vous"];
            return personnesImp[Math.floor(Math.random() * personnesImp.length)];
        }
        const personnesNorm = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
        return personnesNorm[Math.floor(Math.random() * personnesNorm.length)];
    },

    // 10. Retourne le participe passé du verbe
    getParticipePasse(verbe) {
        return (verbe.participe && verbe.participe.passé && verbe.participe.passé.length)
            ? verbe.participe.passé[1]
            : "";
    },

    // 11. Libellé humain pour la personne
    getLibellePersonne(personne) {
        const map = {
            "je": "1ère personne du singulier",
            "tu": "2ème personne du singulier",
            "il/elle/on": "3ème personne du singulier",
            "nous": "1ère personne du pluriel",
            "vous": "2ème personne du pluriel",
            "ils/elles": "3ème personne du pluriel"
        };
        return map[personne] || personne;
    },

    // 12. Assemble la conjugaison finale
    assembleConjugaison(verbe, mode, temps, forme, personne, verbesEtre) {
        if (this.tempsComposes.includes(temps)) {
            return this.ajouterAuxiliaire(verbe, mode, temps, forme, personne, verbesEtre);
        }
        // Temps simples
        let sujet = personne + " ";
        if (personne === "je" && /^[aeé]/i.test(forme)) {
            sujet = "j’";
        }
        // Subjonctif : ajouter "que" ou "qu’"
        let prefixe = "";
        if (mode === "subjonctif") {
            prefixe = /^[ieo]/i.test(sujet.trim()) ? "qu'" : "que ";
        }
        // Impératif : pas de sujet, pas de "que"
        if (mode === "impératif") {
            return forme.trim();
        }
        return `${prefixe}${sujet}${forme}`.trim();
    },

    // 13. Assemble la forme composée (auxiliaire conjugué + participe passé)
    ajouterAuxiliaire(verbe, mode, temps, formeFinale, personne, verbesEtre) {
        const infinitif = verbe.infinitif.présent[0];
        const auxiliaire = verbesEtre.includes(infinitif) ? "être" : "avoir";
        const tempsAuxiliaire = this.getTempsAuxiliaire(mode, temps);

        const auxiliaireConjugue = this.getAuxiliaireConjugue(
            this._auxiliaires[auxiliaire],
            mode,
            tempsAuxiliaire,
            personne
        );

        if (!auxiliaireConjugue) return formeFinale;

        if (mode === "impératif") {
            return `${auxiliaireConjugue} ${formeFinale}`.trim();
        }

        let sujet = personne + " ";
        if (personne === "je" && /^[aeé]/i.test(auxiliaireConjugue)) {
            sujet = "j’";
        }

        // Gestion du subjonctif (ajout de "que" ou "qu'")
        let prefixe = "";
        if (mode === "subjonctif") {
            prefixe = /^[ieo]/i.test(sujet.trim()) ? "qu'" : "que ";
        }

        return `${prefixe}${sujet}${auxiliaireConjugue} ${formeFinale}`.trim();
    },

    // 14. Retourne le bon temps pour l'auxiliaire selon le mode et le temps
    getTempsAuxiliaire(mode, temps) {
        const mapping = {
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
        return (mapping[mode] && mapping[mode][temps]) ? mapping[mode][temps] : temps;
    },

    // 15. Retourne la bonne forme de l'auxiliaire pour le mode/temps/personne donnés
    getAuxiliaireConjugue(auxiliaire, mode, temps, personne) {
        if (!auxiliaire || !auxiliaire[mode] || !auxiliaire[mode][temps]) return null;
        const formes = auxiliaire[mode][temps];
        if (Array.isArray(formes)) {
            const personnes = (mode === "impératif")
                ? ["tu", "nous", "vous"]
                : ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
            const idx = personnes.indexOf(personne);
            return idx >= 0 && idx < formes.length ? formes[idx] : null;
        } else {
            return formes[personne];
        }
    }
};
