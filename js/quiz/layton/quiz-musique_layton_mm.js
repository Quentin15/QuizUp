// https://downloads.khinsider.com/game-soundtracks/album/professor-layton-and-the-miracle-mask
const data = [
{type: "personnage", nom: "Professeur Layton", music: "nognujos/01.%20Professor%20Layton%27s%20Theme.mp3"},
{type: "evenement", nom: "Écran titre", music: "weiaeukq/02.%20Theme%20of%20the%20Mask%20of%20Miracles.mp3"},
{type: "evenement", nom: "Résolution d'énigme", music: "adqtvvtf/03.%20Puzzles%20Abound.mp3"},
{type: "evenement", nom: "Carnaval de Dorémont", music: "vlsinnan/04.%20Monte%20D%27Or%20-%20Carnival%20Night.mp3"},
{type: "evenement", nom: "Disparition de Randall", music: "mnbrhkdk/06.%20Dangerous%20Tricks.mp3", start: 15},
{type: "personnage", nom: "Maître du Masque", music: "pvieyffk/07.%20The%20Gentleman%27s%20Theme.mp3"},
{type: "evenement", nom: "Poursuite à cheval", music: "lzoxwnan/08.%20Fierce%20Chase.mp3"},
{type: "lieu", nom: "Villa des Dumont", music: "myecympk/09.%20Expectation.mp3"},
{type: "evenement", nom: "Résumé de l'aventure", music: "jpywlrac/10.%20Suspicion.mp3"},
{type: "lieu", nom: "Rues de Dorémont", music: "krewvnbt/11.%20Monte%20D%27Or%20-%20City%20of%20Miracles.mp3"},
{type: "lieu", nom: "Hôtel du désert", music: "pqnpntfu/12.%20A%20Moment%20of%20Calm.mp3"},
{type: "lieu", nom: "Chapiteau de l'éclipse", music: "gxtayror/13.%20Inside%20The%20Circus%20Tent.mp3"},
{type: "personnage", nom: "Elizabeth", music: "spueoeiz/14.%20Puzzles%21.mp3"},
{type: "lieu", nom: "Bureau du Professeur Layton", music: "acjqagdy/15.%20Searching%20For%20Clues.mp3"},
{type: "lieu", nom: "Casino du scorpion", music: "hpebuvth/16.%20The%20Scorpion%20Casino.mp3"},
{type: "lieu", nom: "Hippodrome", music: "duqsqdtk/17.%20The%20Racetrack.mp3"},
{type: "lieu", nom: "Cour du lycée St Vernon", music: "skvzlhcr/18.%20Stansbury%20~%20Calm%20Days.mp3"},
{type: "evenement", nom: "La nuit à Stansbury", music: "adpqhmqt/19.%20Stansbury%20~%20Moonlight%20Hill.mp3"},
{type: "lieu", nom: "Le Mur de Norwell", music: "urzxnwxv/20.%20The%20Norwell%20Wall.mp3"},
{type: "lieu", nom: "Ruines d'Akavadon", music: "lraetgxx/21.%20Akbadain%27s%20Ruins.mp3"},
{type: "evenement", nom: "Fuite face aux momies", music: "tcfsazwg/22.%20Akbadain%20Breakthrough.mp3"},
{type: "evenement", nom: "Bataille contre les momies", music: "tbymschf/23.%20A%20Time%20For%20Battle.mp3"},
{type: "evenement", nom: "Retour de Hershel Layton des Ruines d'Akavadon", music: "fkikcigf/24.%20Pain.mp3"},
{type: "evenement", nom: "Hommage à Randall", music: "lomtiirl/25.%20Unforgettable%20Memories.mp3"},
{type: "lieu", nom: "Parc épique", music: "enannaot/26.%20Pumpkin%20Park.mp3"},
{type: "lieu", nom: "Hôtel du retour", music: "awgrpzdt/27.%20Waiting%20for%20a%20Friend.mp3"},
{type: "personnage", nom: "Descole", music: "jmhcprpx/28.%20Descole%27s%20Theme.mp3", start: 32},
{type: "evenement", nom: "Sauvetage de Randall", music: "ufpmokgb/29.%20A%20Treasure%20That%20Lasts.mp3"},
{type: "personnage", nom: "TARGET", music: "mhyvgxtc/30.%20Targent%27s%20Theme.mp3", start: 63},
{type: "personnage", nom: "Robot", music: "chcqxpfh/31.%20The%20Toy%20Robot.mp3"},
{type: "evenement", nom: "Mini-jeu du magasin", music: "lrzzxoam/33.%20The%20One%20Stop%20Shop.mp3"},
{type: "evenement", nom: "Entraînement du lapin", music: "ihiubxhs/34.%20The%20Rabbit%20Show.mp3"},
{type: "evenement", nom: "Spectacle du lapin", music: "urclzmmz/35.%20The%20Rabbit%20On%20Stage.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "rqeyhmoj/37.%20Mysterious%20Flower%20%28Instrumental%29.mp3", start: 16}
];

const baseUrl = 'https://nu.vgmtreasurechest.com/soundtracks/professor-layton-and-the-miracle-mask/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_layton_mm = {
    name: "Musiques de Professeur Layton et le Masque des Miracles",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_layton_mm._musicList) {
            window.allQuizzes.musique_layton_mm._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_layton_mm._musicList,
            {
                getQuestion: personnage => {
                    if (personnage.question) return personnage.question;
                        switch (personnage.type) {
                            case "personnage": return "Qui a cette musique pour thème ?";
                            case "evenement": return "À quelle occasion peut-on entendre cette musique ?";
                            case "lieu": return "Où peut-on entendre cette musique ?";
                            default: return "Quelle est cette musique ?";
                        }
                    },
                getCorrectAnswer: item => item.nom,
                getWrongPool: (list, item) => list.filter(i => i.type === item.type).map(i => i.nom),
                getMusic: item => item.music ? {
                    url:`${baseUrl}${item.music}`,
                    start: item.start ? item.start : 0,
                    duree: item.duree ? item.duree : 20
                } : null
            }
        );
    }
};