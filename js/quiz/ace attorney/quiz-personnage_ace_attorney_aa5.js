const data = [
    {nom: "Damien Tenma", image:"4/41/Damian_portrait.png", question: "Quelle est la véritable identité de l'Incroyable Neuf-Queues ?", excluded: ["L'Incroyable Neuf-Queues"]},
    {nom: "L'Incroyable Neuf-Queues", image: "a/a5/Ninetails_4.png", excluded: ["Damien Tenma"]},
    { nom: "Elsa Coffré", image: "6/6e/Candice_Arme.png" },
    { nom: "Aurore Lamenoire", image: "0/0a/Aura_portrait.png" },
    { nom: "Jack Lamenoire", image: "2/2b/Simon_Blackquill_Portrait.png" },
    { nom: "Anne Bator", image: "7/79/Sashapo.png" },
    { nom: "Calami-tron", image: "6/66/Clonco_portrait.png" },
    { nom: "Yuri Cosmos", image: "7/75/Cosmos_portrait.png" },
    { nom: "Constance Delacour", image: "4/44/Courte_portrait.png" },
    { nom: "Anthony Doisot", image: "b/b4/Herman_Crab_Portrait.png" },
    { nom: "Athena Cykes", image: "d/d5/Athena_Portrait.png" },
    { nom: "Metis Cykes", image: "4/4f/Metis_portrait.png" },
    { nom: "Julia Vernie", image: "1/12/DePlume_portrait.png" },
    { nom: "Benjamin Hunter", image: "e/ef/Edgyprof.png" },
    { nom: "Maya Fey", image: "9/9e/Maya_Fey_Portrait_AJ_Trilogy.png" },
    { nom: "Pearl Fey", image: "b/be/Pearl_Fey_Portrait.png" },
    { nom: "Arsène Loupet", image: "e/ef/Filch_portrait.png" },
    { nom: "Justin Brillant", image: "7/79/Bobby_Fulbright.png_Portrait.png", excluded:["Fantôme"] },
    { nom: "Fantôme", image: "0/09/Phantom_-_Portrait.png", question: "Quelle est la véritable identité de l'imposteur de Justin Brillant ?", excluded: ["Justin Brillant"] },
    { nom: "Konrad Gavin", image: "d/dc/Klavier_Gavin_Portrait.png" },
    { nom: "Juge", image: "8/8d/Judge_Portrait.png" },
    { nom: "Apollo Justice", image: "a/a1/Apollo_Justice_Portrait_AJ_Trilogy.png" },
    { nom: "Azuki Kozo", image: "d/db/Azuki_Kozo_Figure.png" },
    { nom: "Rex Kyubi", image: "8/8b/Kyubi_portrait.png" },
    { nom: "Louis Lebelle", image: "7/78/L%27Belle_portrait.png" },
    { nom: "Félicio Fallacius", image: "8/8b/Means_portrait.png" },
    { nom: "Camille Bongars", image: "b/b8/Robin_portrait.png" },
    { nom: "Arthur Larcher", image: "6/6b/Hugh_portrait.png" },
    { nom: "Gaspard Boulay", image: "a/a0/Gaspen_Portrait.png" },
    { nom: "Amie-tron", image: "8/85/Ponco_portrait.png" },
    { nom: "Parasite", image: "6/62/Cutscene_Rifle.png" },
    { nom: "Karim Duflot", image: "3/39/Marlon_portrait.png" },
    { nom: "Cosette Lafouine", image: "5/55/Myriam_portrait.png" },
    { nom: "Émile Sabord", image: "c/c5/Shipley.png" },
    { nom: "Paula", image: "9/97/Ora.png" },
    { nom: "Pauli", image: "a/a2/Ale.png" },
    { nom: "Pustule", image: "8/8f/Sniper.png" },
    { nom: "Icare Solo", image: "f/f8/Starbuck_portrait.png" },
    { nom: "Marine Désiles", image: "7/72/Summers.png" },
    { nom: "Taka", image: "2/26/Gin.png" },
    { nom: "Malveina Tenma", image: "b/b9/Jinxie_portrait.png" },
    { nom: "Pierre Terrian", image: "2/27/ClayHeadshot.png" },
    { nom: "Alex Plausif", image: "c/c7/Ted_Tonate_Portrait.png" },
    { nom: "Piplet", image: "1/1b/Widget_HD.png" },
    { nom: "Marguerite Dubois", image: "8/85/Juniper_Woods_Portrait.png" },
    { nom: "Phoenix Wright", image: "9/95/Phoenix_Wright_Portrait_AJ_Trilogy.png" },
    { nom: "Vérité Wright", image: "d/d9/Trucy_Wright_AJ_Trilogy_Portrait.png" },
    { nom: "Taro Tenma", image: "9/9b/Tenma_Taro.png" }
]

const baseUrl = 'https://static.wikia.nocookie.net/aceattorney/images/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.personnage_ace_attorney_aa5 = {
    name: "Trouver le personnage de Ace Attorney Dual Destinies",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.personnage_ace_attorney_aa5._personnageList) {
            window.allQuizzes.personnage_ace_attorney_aa5._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.personnage_ace_attorney_aa5._personnageList,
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