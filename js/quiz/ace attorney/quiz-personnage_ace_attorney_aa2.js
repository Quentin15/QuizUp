const data = [
  { nom: "Oleg Loche", image: "3/33/Ken_Dingling_Portrait.png" },
  { nom: "Andréa Landry", image: "9/90/Adrian_Andrews_Portrait.png" },
  { nom: "Alec Loche", image: "c/c1/Sean_Dingling.png" },
  { nom: "Monique Hullere", image: "9/9e/Regina_portrait.png" },
  { nom: "Loïc Hullere", image: "c/cf/Russell_Berry.png" },
  { nom: "Maguy Loiseau", image: "f/f0/Maggey_Byrde_Portrait_2.png" },
  { nom: "Chef", image: "e/eb/Police_Station.png" },
  { nom: "Juan Corrida", image: "7/7a/Juan_Corrida.png" },
  { nom: "Bernick de Killer", image: "d/d6/Shelly_de_Killer_portrait_JFA.png" },
  { nom: "Henri Hunter", image: "a/a3/Gregory_Edgeworth_Portrait.png" },
  { nom: "Benjamin Hunter", image: "e/ef/Edgyprof.png" },
  { nom: "Matt Engarde", image: "8/89/Matt_Engarde_Portrait.png" },
  { nom: "Ami Fey", image: "6/62/Ami_Fey.png" },
  { nom: "Maya Fey", image: "9/9e/Maya_Fey_Portrait_AJ_Trilogy.png" },
  { nom: "Mia Fey", image: "c/cf/Mia_Fey_Portrait.png" },
  { nom: "Misty Fey", image: "7/74/Misty_Fey.png" },
  { nom: "Morgan Fey", image: "b/b0/Morgan_portrait2.png" },
  { nom: "Pearl Fey", image: "b/be/Pearl_Fey_Portrait.png" },
  { nom: "Max Galactica", image: "d/d4/Max_portrait.png" },
  { nom: "Paul Afforme", image: "c/ca/Grey_portrait.png" },
  { nom: "Dick Tektiv", image: "e/e3/Dick_Gumshoe_Portrait_AAI_Collection.png" },
  { nom: "Eva Cozésouci", image: "f/fa/Lotta_portrait2.png" },
  { nom: "Sashoff", image: "7/72/Director_Hotti_Portrait_2.png" },
  { nom: "Céleste Lavoute", image: "c/c0/CelesteInpaxPWAATrilogyHD.png" },
  { nom: "Juge", image: "8/8d/Judge_Portrait.png" },
  { nom: "Léon", image: "4/4b/L%C3%A9on.png" },
  { nom: "Inès Sperey", image: "8/84/Ini_portrait.png" },
  { nom: "Daisy Sperey", image: "7/74/Mimi_Miney.png" },
  { nom: "Jeff Rizet", image: "8/8a/Moe_portrait.png" },
  { nom: "Money", image: "1/18/Money_Portrait.png" },
  { nom: "Flavie Eïchouette", image: "3/30/Wendy_Oldbag_Portrait.png" },
  { nom: "Victor Boulay", image: "8/8a/Winston_Payne_Portrait.png" },
  { nom: "Gustavo Lonté", image: "6/6f/Will_Powers_Portrait.png" },
  { nom: "Dustin Prince", image: "8/81/Dustin_Prince.png" },
  { nom: "Kishik", image: "b/bc/Regent.png" },
  { nom: "Pantoufle", image: "6/66/Shoe.png" },
  { nom: "Franziska von Karma", image: "2/27/Franziska_von_Karma_Portrait.png" },
  { nom: "Manfred von Karma", image: "f/f7/Manfred_von_Karma_Portrait.png" },
  { nom: "Richard Wellington", image: "4/40/Wellington_portrait.png" },
  { nom: "Michael Heurtarive", image: "8/88/Ben_portrait.png" },
  { nom: "Yvan Triloque", image: "6/63/Trilo_Quist_Mugshot.png" },
  { nom: "Phoenix Wright", image: "9/95/Phoenix_Wright_Portrait_AJ_Trilogy.png" },
  { nom: "Samuraï d'acier", image: "8/87/Steel_Samurai_Portrait.png" },
  { nom: "Samuraï Nickel", image: "2/26/Nickel_Samurai_Portrait.png" },
  { nom: "Ninja Billy", image: "a/a0/Jammin%27_Ninja.png" }
]

const baseUrl = 'https://static.wikia.nocookie.net/aceattorney/images/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.personnage_ace_attorney_aa2= {
    name: "Trouver le personnage de Ace Attorney Justice For All",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.personnage_ace_attorney_aa2._personnageList) {
            window.allQuizzes.personnage_ace_attorney_aa2._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.personnage_ace_attorney_aa2._personnageList,
            {
                getQuestion: () => "Qui est-ce ?",
                getCorrectAnswer: personnage => personnage.nom,
                getWrongPool: list => list.map(i => i.nom),
                getImage: personnage => personnage.image ? `${baseUrl}${personnage.image}` : personnage.notfound
            }
        );
    }
};