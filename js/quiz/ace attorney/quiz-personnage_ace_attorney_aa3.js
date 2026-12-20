const data = [
  { nom: "Andréa Landry", image: "9/90/Adrian_Andrews_Portrait.png" },
  { nom: "Luigi Labocca", image: "f/f6/Armstrong_portrait.png" },
  { nom: "Matt Moissat", image: "d/d9/Atmey_portrait.png" },
  { nom: "Lisa Basil", image: "3/32/Lisa_portrait.png" },
  { nom: "Bikini", image: "3/3c/Sister_Bikini_Portrait.png" },
  { nom: "Ken Bullard", image: "0/0c/Kane_Bullard.png" },
  { nom: "Paul Defès", image: "f/fc/Larryprof.png", excluded: ["Laurence Deauxnim"] },
  { nom: "Laurence Deauxnim", image: "1/1a/Laurice_Deauxnim_portrait.png", question: "De quelle autre façon Paul Defès se fait-il appeler ?", excluded: ["Paul Defès"] },
  { nom: "Maguy Loiseau", image: "f/f0/Maggey_Byrde_Portrait_2.png" },
  { nom: "Bruto Cadaverini", image: "5/51/Bruto_Cadaverini.png" },
  { nom: "Violette Cadaverini", image: "8/8b/Viola_Cadaverini_Portrait.png" },
  { nom: "Chef", image: "e/eb/Police_Station.png" },
  { nom: "Désirée Duplaisir", image: "e/e2/Desiree_portrait.png" },
  { nom: "Henri Duplaisir", image: "2/2d/Ron_portrait.png" },
  { nom: "Benjamin Hunter", image: "e/ef/Edgyprof.png" },
  { nom: "Marc Ram", image: "1/1a/Glen_Elg.png" },
  { nom: "Régis Florimet", image: "d/d9/Fawles_portrait.png" },
  { nom: "Ami Fey", image: "6/62/Ami_Fey.png" },
  { nom: "Maya Fey", image: "9/9e/Maya_Fey_Portrait_AJ_Trilogy.png" },
  { nom: "Mia Fey", image: "c/cf/Mia_Fey_Portrait.png" },
  { nom: "Elise Deauxnim", image: "3/3c/Elise_Deauxnim_Portrait.png", excluded: ["Misty Fey"] },
  { nom: "Misty Fey", image: "3/3c/Elise_Deauxnim_Portrait.png", question: "Quelle est la véritable identité de Elise Deauxnim ?", excluded: ["Elise Deauxnim"]    },
  { nom: "Morgan Fey", image: "b/b0/Morgan_portrait2.png" },
  { nom: "Pearl Fey", image: "b/be/Pearl_Fey_Portrait.png" },
  { nom: "Godot", image: "3/38/Godot_Portrait.png", excluded: ["Diego Armando"] },
  { nom: "Diego Armando", image: "3/3f/Diego_2.png", question: "Quelle est la véritable identité de Godot ?", excluded: ["Godot"] },
  { nom: "Samuel Rosenberg", image: "3/3c/Marvin_Grossberg_Portrait.png" },
  { nom: "Dick Tektiv", image: "e/e3/Dick_Gumshoe_Portrait_AAI_Collection.png" },
  { nom: "Dahlia Plantule", image: "0/05/Dahlia_Hawthorne_Portrait_2.png" },
  { nom: "Valérie Plantule", image: "5/58/Valerie_Hawthorne.png" },
  { nom: "Iris Plantule", image: "0/0d/Sister_Iris_Portrait.png" },
  { nom: "Juge", image: "8/8d/Judge_Portrait.png", excluded : ["Frère du juge"] },
  { nom: "Frère du juge", image: "1/1f/Judge_Brother_Portrait.png", excluded : ["Juge"] },
  { nom: "Victor Kudo", image: "e/ec/Kudo_portrait.png" },
  { nom: "Adam Mada", image: "8/89/Blue_Screen_01.png" },
  { nom: "Flavie Eïchouette", image: "3/30/Wendy_Oldbag_Portrait.png" },
  { nom: "Victor Boulay", image: "8/8a/Winston_Payne_Portrait.png" },
  { nom: "Patrick Hauméot", image: "b/b2/Doug_Swallow.png" },
  { nom: "Furio Tigre", image: "1/1a/Tigre_portrait.png" },
  { nom: "Franziska von Karma", image: "2/27/Franziska_von_Karma_Portrait.png" },
  { nom: "Phoenix Wright", image: "9/95/Phoenix_Wright_Portrait_AJ_Trilogy.png" },
  { nom: "Mask☆DeMasque", image: "2/2d/Mask_DeMasque_OA.png/revision/latest/scale-to-width-down/1000?cb=20260112050035" }
]

const baseUrl = 'https://static.wikia.nocookie.net/aceattorney/images/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.personnage_ace_attorney_aa3 = {
    name: "Trouver le personnage de Ace Attorney Trials and Tribulations",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.personnage_ace_attorney_aa3._personnageList) {
            window.allQuizzes.personnage_ace_attorney_aa3._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.personnage_ace_attorney_aa3._personnageList,
            {
                getQuestion: personnage => {
                    if (personnage.question) return personnage.question;
                    return "Qui est-ce ?";
                    },
                getCorrectAnswer: personnage => personnage.nom,
                getWrongPool: (list, personnage) => {
                    return list
                        .map(i => i.nom)
                        .filter(nom => nom !== personnage.nom && 
                                      !(personnage.excluded || []).includes(nom));
                },
                getImage: personnage => personnage.image ? `${baseUrl}${personnage.image}` : personnage.notfound
            }
        );
    }
};