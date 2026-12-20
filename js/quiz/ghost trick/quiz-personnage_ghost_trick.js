const data = [
  { type: "personnage", nom: "Colosse masqué", image: "e/e4/Masked_Muscleman_%28Spotlight%29.png" },
  { type: "personnage", nom: "Alma", image: "d/d9/Alma_Spotlight_%28Ghost_Trick%29.png" },
  { type: "personnage", nom: "Amélie", image: "9/97/Ghost_Trick-Amelie-Spotlight.jpg" },
  { type: "job", nom: "Barman", image: "9/9c/Bartender.png" },
  { type: "personnage", nom: "Beauty", image: "3/3b/Beauty_model.jpg" },
  { type: "personnage", nom: "Cabanela", image: "a/af/Cabanela_model.jpg" },
  { type: "job", nom: "Cuisinier", image: "1/16/Chicken_Kitchen_Chef_model.jpg" },
  { type: "personnage", nom: "Chef de la Section d'enquête spéciale", image: "d/d7/Chief-model.jpg" },
  { type: "personnage", nom: "Commandant Sith", image: "6/69/Sith_%28Spotlight%29.png" },
  { type: "personnage", nom: "Dabira", image: "b/b3/Guardian_of_the_Park_model.jpg" },
  { type: "job", nom: "Gardien du parc", image: "b/b3/Guardian_of_the_Park_model.jpg" },
  { type: "personnage", nom: "Dandy", image: "9/9b/Dandy_model.jpg" },
  { type: "job", nom: "Détective", image: "4/4d/The_Blue_Detective_model.jpg" },
  { type: "personnage", nom: "Détective McCaw", image: "d/df/The_Green_Detective_model.jpg" },
  { type: "personnage", nom: "Détective Rindge", image: "8/86/Detective_Rindge.png" },
  { type: "personnage", nom: "Emma", image: "f/f2/Emma_model.jpg" },
  { type: "job", nom: "Gardien de prison", image: "9/90/Bailey%27s_Friend_%28Spotlight%29.png" },
  { type: "personnage", nom: "Jeego", image: "3/31/Jeego_model.jpg" },
  { type: "personnage", nom: "Détective Jowd", image: "4/41/Jowd_Spotlight_%28Ghost_Trick%29.png" },
  { nom:"D99", image: "4/41/Jowd_Spotlight_%28Ghost_Trick%29.png", question: "Quel est le matricule de prisonnier du détective Jowd ?", 
    wrongs: generateUniqueArrayWithCorrect(4, 99, 1, 98, 1).map(n => `D${String(n).padStart(2, "0")}`) },
  { type: "personnage", nom: "Ministre de la Justice", image: "2/2a/Justice_Minister_model.jpg" },
  { type: "personnage", nom: "Kamila", image: "3/37/Kamila_model.jpg" },
  { type: "personnage", nom: "Lynne", image: "4/4b/Lynne_model.jpg" },
  { type: "job", nom: "Médecin", image: "b/bf/Fakemed-model.jpg" },
  { type: "personnage", nom: "Memry", image: "9/94/Memry_model.jpg" },
  { type: "job", nom: "Serveuse", image: "9/94/Memry_model.jpg" },
  { type: "personnage", nom: "Missile", image: "4/42/Missile_model.jpg" },
  { type: "personnage", nom: "Gardien Bailey", image: "b/b1/Bailey_%28Spotlight%29.png" },
  { type: "personnage", nom: "Prisonnier C38", image: "1/18/Rockin%27_Jailbird_%28Spotlight%29.png" },
  { type: "job", nom: "Chanteur de rock", image: "1/18/Rockin%27_Jailbird_%28Spotlight%29.png" },
  { type: "personnage", nom: "Prisonnier C74", image: "d/da/Curry-Loving_Jailbird_model.jpg" },
  { type: "personnage", nom: "Ray", image: "5/55/Ray_%28Spotlight%29.png" },
  { type: "personnage", nom: "Missile", image: "5/55/Ray_%28Spotlight%29.png", question: "Quelle est la véritable identité de Ray ?", excluded: ["Ray"] },
  { type: "personnage", nom: "Gardien de la décharge", image: "b/b8/Lovey-Dove_model.jpg", question: "Qui est le propriétaire de cet oiseau ?" },
  { type: "personnage", nom: "Sissel", image: "5/5f/Sissel_cat_sprite.png" },
  { type: "job", nom: "Gardien de la décharge", image: "d/d1/Pigeon_Man_model.jpg" },
  { type: "personnage", nom: "Tengo", image: "d/d8/Tengo_Spotlight_%28Ghost_Trick%29.png" },
  { type: "job", nom: "Policier", image: "9/92/GT_-_Police_Officer_2_Spotlight.jpg" },
  { type: "personnage", nom: "Yomiel", image: "1/13/Yomiel_model_2.jpg" },
  { type: "job", nom: "Membre d'équipage du Yonoa", image:"img/Ghost Trick/Yonoa crew.png"}
];

const baseUrl = 'https://static.wikia.nocookie.net/ghosttrick/images/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.personnage_ghost_trick = {
    name: "Trouver le personnage de Ghost Trick",
    layout: "gd-img",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.personnage_ghost_trick._personnageList) {
            window.allQuizzes.personnage_ghost_trick._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.personnage_ghost_trick._personnageList,
            {
                getQuestion: personnage => {
                    if (personnage.question) return personnage.question;
                        switch (personnage.type) {
                            case "job": return "Quelle est sa profession ?";
                            case "personnage": return "Qui est-ce ?";
                            default: return "Qui est-ce ?";
                        }
                    },
                getCorrectAnswer: personnage => personnage.nom,
                getWrongPool: (list, item) => {
                    if (item.wrongs) return item.wrongs;

                    return list
                        .filter(i => i.type === item.type)
                        .map(i => i.nom)
                        .filter(nom => nom !== item.nom && !(item.excluded || []).includes(nom));
                    },
                getImage: personnage => personnage.image ? personnage.image.includes('img') ? personnage.image : `${baseUrl}${personnage.image}` : personnage.notfound
            }
        );
    }
};

