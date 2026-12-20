const data = [
    { nom: "Olivia Rodrigo", image: "53100485.jpg" },
    { nom: "Greta Thunberg", image: "59214935.jpg" },
    { nom: "Jude Bellingham", image: "61455772.jpg" },
    { nom: "Antony", image: "59100632.jpg" },
    { nom: "IShowSpeed", image: "70281973.jpg" },
    { nom: "Rodrygo", image: "55689820.jpg" },
    { nom: "Khvicha Kvaratskhelia", image: "60029724.jpg" },
    { nom: "Prince George de Cambridge", image: "39790655.jpg" },
    { nom: "Gavi", image: "68382945.jpg" },
    { nom: "Jannik Sinner", image: "60061043.jpg" },
    { nom: "Takefusa Kubo", image: "52475014.jpg" },
    { nom: "Eduardo Camavinga", image: "60433163.jpg" },
    { nom: "Pedri", image: "61557884.jpg" },
    { nom: "Charli D'Amelio", image: "62810909.jpg" },
    { nom: "Ansu Fati", image: "61605140.jpg" },
    { nom: "Carlos Alcaraz", image: "63121147.jpg" },
    { nom: "Princesse Charlotte de Cambridge", image: "43771034.jpg" },
    { nom: "Arda Güler", image: "68519941.jpg" },
    { nom: "Jamal Musiala", image: "64180169.jpg" },
    { nom: "Billie Eilish", image: "53785363.jpg" },
    { nom: "Jenna Ortega", image: "50229776.jpg" },
    { nom: "Maddie Ziegler", image: "41938992.jpg" },
    { nom: "Curtis Jones", image: "59601577.jpg" },
    { nom: "Lamine Yamal", image: "71691936.jpg" },
    { nom: "Leonor de Borbón y Ortiz", image: "3041968.jpg" },
    { nom: "Iga Świątek", image: "51838558.jpg" },
    { nom: "Hassan du Maroc", image: "3823770.jpg" },
    { nom: "Xavi Simons", image: "63879136.jpg" },
    { nom: "Lee Kang-in", image: "58933400.jpg" },
    { nom: "Sofía de Borbón y Ortiz", image: "10967745.jpg" },
    { nom: "Joško Gvardiol", image: "62235661.jpg" },
    { nom: "Enzo Fernández", image: "65737018.jpg" },
    { nom: "Ingrid Alexandra de Norvège", image: "438962.jpg" },
    { nom: "Alejandro Balde", image: "68446141.jpg" },
    { nom: "Aiko de Toshi", image: "1122397.jpg" },
    { nom: "Jérémy Doku", image: "59155375.jpg" },
    { nom: "Rasmus Højlund", image: "65683140.jpg" }
]

const baseUrl = 'https://static.pantheon.world/profile/people/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.celebrite_XXIe = {
    name: "Trouver la célébrité née au XXIe siècle",
    layout: "gd-img",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.celebrite_XXIe._personnageList) {
            window.allQuizzes.celebrite_XXIe._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.celebrite_XXIe._personnageList,
            {
                getQuestion: () => "Qui est-ce ?",
                getCorrectAnswer: personnage => personnage.nom,
                getWrongPool: list => list.map(i => i.nom),
                getImage: personnage => personnage.image.startsWith('http') ? personnage.image : `${baseUrl}${personnage.image}`
            }
        );
    }
};

