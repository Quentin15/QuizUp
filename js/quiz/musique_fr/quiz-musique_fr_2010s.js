const data = [
    { artist: "Soprano", music: "Roule" },
    { artist: "Kendji Girac", music: "Les yeux de la Mama" },
    { artist: "Vianney", music: "Je m'en vais" },
    { artist: "Louane", music: "Jour 1" },
    { artist: "Hoshi", music: "Ta marinière" },
    { artist: "Bigflo et Oli", music: "Dommage" },
    { artist: "Amir", music: "J'ai cherché" },
    { artist: "Christophe Maé", music: "Il est où le bonheur" },
    { artist: "Joyce Jonathan § Vianney", music: "Les filles d'aujourd'hui" },
    { artist: "Élisa Tovati § Tom Dice", music: "Il nous faut" },
    { artist: "Calogero", music: "Le portrait" },
    { artist: "Zaz", music: "On ira" },
    { artist: "Zaz", music: "Je veux" },
    { artist: "Stromae", music: "Formidable" },
    { artist: "Kyo", music: "Le Graal" },
    { artist: "Max Boublil", music: "J'aime les moches" },
    { artist: "Emmanuel Moire", music: "Beau malheur" },
    { artist: "Stromae", music: "Papaoutai" },
    { artist: "Vianney", music: "Pas là" },
    { artist: "Louane", music: "Avenir" },
    { artist: "Calogero", music: "Un jour au mauvais endroit" },
    { artist: "Trois Cafés Gourmands", music: "À nos souvenirs" },
    {artist : "Angèle", music : "Taxi"},
    {artist : "Vianney", music : "Beau-papa"},
    {artist : "Amel Bent", music : "Ma philosophie"},
    {artist : "Calogero", music : "Nathan"},
    {artist : "Louise Attaque", music : "Je t'emmène au vent"},
    {artist : "Maëlle", music : "Toi"},
    {artist : "Gaël Faye", music : "Tôt le matin"},
    {artist : "Clémentine § Oscar Anton", music : "Nuit d'été"},
    {artist : "Orelsan", music : "Épiphanie"},
    {artist : "Ben Mazué", music : "Quand je marche"},
    {artist : "Jérémy Frérot § Ben Mazué", music : "Gaffe aux autres"}
]

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_fr_2010s = {
    name: "Musiques françaises des années 2010",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_fr_2010s._musicList) {
            window.allQuizzes.musique_fr_2010s._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_fr_2010s._musicList,
            {
                getQuestion: () => "Quel est le titre de cette musique ?",
                getCorrectAnswer: item => item.music,
                getWrongPool: list => list.map(i => i.music),
                getMusic: item => `sounds/Français/${item.artist}/${item.music}.opus`
            }
        );
    }
};
