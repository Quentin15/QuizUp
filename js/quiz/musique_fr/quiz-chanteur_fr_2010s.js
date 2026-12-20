const data = [
    { artist: "Ben l'Oncle Soul", music: "Soulman" },
    { artist: "Christophe Maé", music: "Dingue, dingue, dingue" },
    { artist: "Cœur de Pirate § Julien Doré", music: "Pour un infidèle" },
    { artist: "Guillaume Grand", music: "Toi et moi" },
    { artist: "M. Pokora", music: "Juste une photo de toi" },
    { artist: "Mickaël Miro", music: "L'horloge tourne" },
    { artist: "Mylène Farmer", music: "Oui mais... non" },
    { artist: "Nolwenn Leroy", music: "Tri martolod" },
    { artist: "Stromae", music: "Alors on danse" },
    { artist: "Zaz", music: "Je veux 2" },
    { artist: "Sexion d'Assaut", music: "Désolé" },
    { artist: "Jenifer", music: "Je danse" },
    { artist: "Collectif Métissé", music: "Debout pour danser" },
    { artist: "Emmanuel Moire", music: "Sans dire un mot" },
    { artist: "Yannick Noah", music: "Angela" },
    { artist: "Gaëtan Roussel", music: "Dis-moi encore que tu m'aimes" },
    { artist: "Gaëtan Roussel", music: "Help Myself" },
    { artist: "Christophe Maé", music: "Je me lâche" },
    { artist: "Indila", music: "Dernière danse" },
    { artist: "Claudio Capéo", music: "Un homme debout" },
    { artist: "Sexion d'Assaut", music: "Ma direction" },
    { artist: "Mika", music: "Elle me dit" },
    { artist: "Stromae", music: "Formidable 2" },
    { artist: "Black M", music: "Sur ma route" },
    { artist: "Orelsan", music: "Basique" },
    { artist : "Jabberwocky", music : "Photomaton"},
    {artist : "Superbus", music : "Butterfly"}
]

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.chanteur_fr_2010s = {
    name: "Trouver l'artiste (musiques françaises des années 2010)",
    async generateQuizQuestions() {
        if (!window.allQuizzes.chanteur_fr_2010s._musicList) {
            window.allQuizzes.chanteur_fr_2010s._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.chanteur_fr_2010s._musicList,
            {
                getQuestion: () => "À qui doit-on cette musique ?",
                getCorrectAnswer: item => item.artist,
                getWrongPool: (list, item) => list.filter(i => i.artist.includes("§") === item.artist.includes("§")).map(i => i.artist),
                getMusic: item => `sounds/Français/${item.artist}/${item.music}.opus`,
                formatAnswer: formatArtists
            }
        );
    }
};
