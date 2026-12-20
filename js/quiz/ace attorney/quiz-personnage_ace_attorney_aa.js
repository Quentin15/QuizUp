const data = [
{ nom: "Groom", image: "f/f6/Bellboy_Portrait.png" },
  { nom: "Paul Defès", image: "f/fc/Larryprof.png" },
  {  nom: "Chef", image: "e/eb/Police_Station.png" },
  {  nom: "Joe Sinister", image: "1/1f/Joe_Darke_Portrait.png" },
  { nom: "Henri Hunter", image: "a/a3/Gregory_Edgeworth_Portrait.png" },
  { nom: "Benjamin Hunter", image: "e/ef/Edgyprof.png" },
  { nom: "Maya Fey", image: "9/9e/Maya_Fey_Portrait_AJ_Trilogy.png" },
  {  nom: "Mia Fey", image: "c/cf/Mia_Fey_Portrait.png" },
  {  nom: "Misty Fey", image: "7/74/Misty_Fey.png" },
  {  nom: "Damien Gant", image: "8/81/Damon_Gant_Portrait.png" },
  {  nom: "Eric Lebon", image: "0/01/Bruce_Goodman.png" },
  {  nom: "Samuel Rosenberg", image: "3/3c/Marvin_Grossberg_Portrait.png" },
  {  nom: "Dick Tektiv", image: "e/e3/Dick_Gumshoe_Portrait_AAI_Collection.png" },
  {  nom: "Kévin Miron", image: "c/cf/Cody_portrait.png" },
  {  nom: "Jacques Hammer", image: "4/4a/Jack_Hammer.png" },
  {  nom: "Jean Durand", image: "4/41/Robert_Hammond.png" },
  {  nom: "Eva Cozésouci", image: "f/fa/Lotta_portrait2.png" },
  { nom: "Juge", image: "8/8d/Judge_Portrait.png" },
  { nom: "Sal Monello", image: "e/e1/Sal_Manella_Portrait.png" },
  {  nom: "Alex Marshall", image: "7/73/Jake_Marshall_Portrait.png" },
  {  nom: "Fred Marshall", image: "2/2f/Neil.png" },
  {  nom: "Masha Vril", image: "e/e4/April_May_Portrait.png" },
  {  nom: "Bill Ballaud", image: "c/cd/Mike_Meekins_Portrait.png" },
  {  nom: "Missile", image: "8/83/Missile_HD.png" },
  {  nom: "Iseult Rosentz", image: "f/f7/Penny_Nichols_Portrait.png" },
  { nom: "Flavie Eïchouette", image: "3/30/Wendy_Oldbag_Portrait.png" },
  {  nom: "Victor Boulay", image: "8/8a/Winston_Payne_Portrait.png" },
  {  nom: "Alice", image: "b/be/Polly_the_parrot.png" },
  { nom: "Gustavo Lonté", image: "6/6f/Will_Powers_Portrait.png" },
  {  nom: "Frank Khavu", image: "c/cb/Frank_Sahwit_Portrait.png" },
  {  nom: "Ema Skye", image: "5/51/Ema16.png" },
  {  nom: "Lana Skye", image: "3/3b/Lana_Skye_Portrait.png" },
  {  nom: "Angélique Starr", image: "d/df/Angel_Starr_Portrait.png" },
  {  nom: "Cindy Stone", image: "d/d6/Cindy_Stone.png" },
  {  nom: "Dee Vasquez", image: "6/6e/Dee_Vasquez_Portrait_2.png" },
  {  nom: "Manfred von Karma", image: "f/f7/Manfred_von_Karma_Portrait.png" },
  {  nom: "Redd White", image: "a/ad/Redd_White_Portrait.png" },
  {  nom: "Phoenix Wright", image: "9/95/Phoenix_Wright_Portrait_AJ_Trilogy.png" },
  {  nom: "Yanni Yogi", image: "f/f5/Yanni_Yogi_Portrait.png" },
  {  nom: "Samuraï d'acier", image: "8/87/Steel_Samurai_Portrait.png" },
  {  nom: "Lutin bleu", image: "0/09/Blue_Badger.png" }
]

const baseUrl = 'https://static.wikia.nocookie.net/aceattorney/images/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.personnage_ace_attorney_aa = {
    name: "Trouver le personnage de Ace Attorney",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.personnage_ace_attorney_aa._personnageList) {
            window.allQuizzes.personnage_ace_attorney_aa._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.personnage_ace_attorney_aa._personnageList,
            {
                getQuestion: () => "Qui est-ce ?",
                getCorrectAnswer: personnage => personnage.nom,
                getWrongPool: list => list.map(i => i.nom),
                getImage: personnage => personnage.image ? `${baseUrl}${personnage.image}` : personnage.notfound
            }
        );
    }
};