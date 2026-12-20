const data = [
    { question: "Quelle machine Alan Turing a-t-il cryptanalysée durant la Seconde Guerre mondiale ?", wrongs: ["Deep Blue", "ENIAC", "Delilah"], correct: "Enigma" },
    { question: "Quelle expérience de pensée Alan Turing a-t-il présentée en 1936 ?", wrongs: ["Cercle de Turing", "Arcades de Turing", "Parade de Turing"], correct: "Machine de Turing" },
    { question: "Qu'a-t-on retrouvé sur la table de nuit de Turing le jour de sa mort ?", wrongs: ["Clé", "Manuscrit", "Cadran"], correct: "Pomme" },
    { question: "Quel programme Turing a-t-il écrit en mai 1952 pour réaliser son célèbre test ?", wrongs: ["Jeu de l'oie", "Dames", "OXO"], correct: "Jeu d'échecs" },
    { question: "Des travaux de quel physicien Alan Turing s'est-il inspiré en 1928 ?", wrongs: ["Lev Landau", "Werner Heisenberg", "Arthur Compton"], correct: "Albert Einstein" },
    { question: "Dans quel système informatique l'algorithme de chiffrement d'Enigma a été implémenté ?", wrongs: ["Android", "Windows", "Mac OS"], correct: "UNIX" },
    { question: "Lequel de ces éléments ne fait pas partie de la machine de Turing ?", wrongs: ["Registre d'état", "Ruban infini", "Table d'actions"], correct: "Alimentation externe" },
    { question: "Quelle machine électromécanique fut inventée par l'Allemand Arthur Scherbius ?", wrongs: ["Deep Blue", "ACE", "Colossus"], correct: "Enigma" },
    { question: "Lequel de ces langages informatiques n'est pas Turing-complet ?", wrongs: ["Java", "Python", "C"], correct: "SQL" },
    { question: "Quel supercalculateur fut le premier à battre un champion du monde d'échecs ?", wrongs: ["Myrinet", "Sequoia", "GENCI"], correct: "Deep Blue" },
    { question: "Qu'est censée imiter une machine faisant le test de Turing ?", wrongs: ["Dessin", "Silhouette", "Mouvement"], correct: "Conversation" },
    { question: "Quelle thèse de Turing concerne la définition de la notion de calculabilité ?", wrongs: ["Thèse de Muray", "Thèse de Danz", "Thèse de Schwartz"], correct: "Thèse de Church" },
    { question: "Pour quelle raison Alan Turing a-t-il été poursuivi en justice en 1952 ?", wrongs: ["Son savoir", "Sa religion", "Son argent"], correct: "Son homosexualité" },
    { question: "Comment Alan Turing a-t-il été retrouvé mort dans sa maison de Manchester ?", wrongs: ["Décapité", "Pendu", "Poignardé"], correct: "Empoisonné" },
    { question: "Quel franco-américain a réalisé en 1982 le film franco-britannique « Enigma » ?", wrongs: ["Alexandre Aja", "Didier Caron", "Olias Barco"], correct: "Jeannot Szwarc" },
    { question: "Qui a publié le roman « Indécence manifeste » sur la vie de Turing ?", wrongs: ["Patrick Boman", "Ulf Durling", "Björn Larsson"], correct: "David Lagercrantz" },
    { question: "Dans quelle ville Alan Turing est-il né le 23 juin 1912 ?", wrongs: ["Stockholm", "Sydney", "Bruxelles"], correct: "Londres" },
    { question: "Très jeune, en combien de temps Alan Turing a-t-il appris seul à lire ?", wrongs: ["1 an", "6 jours", "2 mois"], correct: "3 semaines" },
    { question: "Dans quel site de décryptage du Royaume-Uni Turing et Knox ont-ils travaillé ?", wrongs: ["Thankful Village", "Warship Camp", "Base 23"], correct: "Bletchley Park" },
    { question: "À quel bâtiment préfabriqué Turing a-t-il été affecté pour l'Enigma navale ?", wrongs: ["Delta 6", "Fox 34", "Zone 51"], correct: "Hut 8" },
    { question: "Depuis quelle année le prix Turing est-il annuellement décerné ?", wrongs: ["1986", "1996", "1976"], correct: "1966" },
    { question: "Quel était le prix approximatif (en euros) de l'Enigma-A, sorti en 1923 ?", wrongs: ["70 000 euros", "90 000 euros", "50 000 euros"], correct: "30 000 euros" },
    { question: "Quelle machine à coder la voix a été réalisée par Alan Turing ?", wrongs: ["Kaneda", "Frontera", "Enigma"], correct: "Delilah" },
    { question: "À quels modèles Alan Turing va-t-il s'intéresser à la fin de sa vie ?", wrongs: ["Thermogenèse", "Biogenèse", "Endurogenèse"], correct: "Morphogenèse" },
    { question: "En quelle année la reine Élisabeth II a-t-elle gracié Turing à titre posthume ?", wrongs: ["2003", "1983", "1993"], correct: "2013" },
    { question: "Combien de pages contient le manuscrit de Turing vendu en 2015 ?", wrongs: ["398", "247", "132"], correct: "56" },
    { question: "Quel mathématicien de Cambridge a aidé à améliorer la bombe de Turing ?", wrongs: ["John Herivel", "Hugh Foss", "Harry Hinsley"], correct: "Gordon Welchman" },
    { question: "Quel est le premier projet détaillé d'un ordinateur réalisé par Turing ?", wrongs: ["RAR", "PGA", "KDE"], correct: "ACE" },
    { question: "Quelle machine a contribué à orienter Turing vers la conception d'un ordinateur ?", wrongs: ["Gigantic", "Megalox", "Mastodonth", "Colossus"], correct: "Colossus" },
    { question: "Qui fut directeur de la Hut 8 en l'absence d'Alan Turing ?", wrongs: ["Stuart Conquest", "William Potter", "Raymond Keene"], correct: "Hugh Alexander" }
]

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.alan_turing = {
    name: "Alan Turing",
    async generateQuizQuestions() {
        if (!window.allQuizzes.alan_turing._alanTuringList) {
            window.allQuizzes.alan_turing._alanTuringList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.alan_turing._alanTuringList,
            {
                getQuestion: item => item.question,
                getCorrectAnswer: item => item.correct,
                getWrongPool: (qList,item) => item.wrongs,

            }
        );
    }
};