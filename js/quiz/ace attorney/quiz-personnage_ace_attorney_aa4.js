const data = [
    {nom: "Eddy Taurial", image: "8/80/Spark_Brushel_Portrait.png"},
    {nom: "Daryan Crescend", image: "e/e8/Daryan_Crescend_Portrait.png"},
    {nom: "Guy Eldoon", image: "f/fe/Guy_Eldoon_Portrait.png"},
    {nom: "Konrad Gavin", image: "d/dc/Klavier_Gavin_Portrait.png"},
    {nom: "Kristoph Gavin", image: "3/32/Kristoph_Gavin_Portrait.png"},
    {nom: "Melchior Grimoire", image: "d/dd/90897.png"},
    {nom: "Virgil Grimoire", image: "f/f4/Valant_Gramarye_Portrait.png"},
    {nom: "Enzo Gomez", image: "5/5e/Shadismithpor.png", excluded:["Zachary Grimoire"]},
    {nom: "Zachary Grimoire", image: "1/16/Zak_Gramarye_Portrait.png", question: "Quelle est la véritable identité de Enzo Gomez ?", excluded:["Enzo Gomez"]},
    {nom: "Dick Tektiv", image: "e/e3/Dick_Gumshoe_Portrait_AAI_Collection.png"},
    {nom: "Chambouseux", image: "7/72/Director_Hotti_Portrait_2.png"},
    {nom: "Juge", image: "8/8d/Judge_Portrait.png"},
    {nom: "Apollo Justice", image: "a/a1/Apollo_Justice_Portrait_AJ_Trilogy.png"},
    {nom: "Aki Kitaki", image: "f/f1/Plum_Kitaki_Portrait.png"},
    {nom: "Gros Gains Kitaki", image: "d/dc/Winfred_Kitaki_Portrait.png"},
    {nom: "Willy Kitaki", image: "c/c9/Wocky_Kitaki_Portrait.png"},
    {nom: "Thalassa Grimoire", image: "e/e7/Thalasapor.png", question: "Quelle est la véritable identité de Lamiroir ?", excluded: ["Lamiroir"] },
    {nom: "Lamiroir", image: "b/b6/Lamiroir_Portrait.png", excluded: ["Thalassa Grimoire"]},
    {nom: "Romain LeTouse", image: "8/80/Romein_LeTouse_Portrait.png"},
    {nom: "Bill Ballaud", image: "c/cd/Mike_Meekins_Portrait.png"},
    {nom: "Paul Meraktis", image: "9/99/PalHDRemakeMugshot.png"},
    {nom: "Joseph Monin", image: "8/88/Drew_Misham_Portrait.png"},
    {nom: "Vera Monin", image: "5/54/Vera_Misham_Portrait.png"},
    {nom: "Olga Orly", image: "7/73/Olga_Orly_Portrait.png"},
    {nom: "Victor Boulay", image: "8/8a/Winston_Payne_Portrait.png"},
    {nom: "Ema Skye", image: "9/96/Ema_AA6_Portrait.png"},
    {nom: "Ramen", image: "b/b3/Spoon.png"},
    {nom: "Edgar Tatillon", image: "c/c6/Stickler_portrait.png"},
    {nom: "Alita Tiala", image: "d/d7/Alita_Tiala_Portrait.png"},
    {nom: "Tomas Kashkash", image: "2/22/Machi_Tobaye_Portrait.png"},
    {nom: "Phoenix Wright", image: "b/bf/AJ_Phoenix_portrait.png"},
    {nom: "Vérité Wright", image: "d/d9/Trucy_Wright_AJ_Trilogy_Portrait.png"},
    {nom: "M. Chapeau", image: "6/63/Mr._Hat.png"}
]

const baseUrl = 'https://static.wikia.nocookie.net/aceattorney/images/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.personnage_ace_attorney_aa4 = {
    name: "Trouver le personnage de Ace Attorney Apollo Justice",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.personnage_ace_attorney_aa4._personnageList) {
            window.allQuizzes.personnage_ace_attorney_aa4._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.personnage_ace_attorney_aa4._personnageList,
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