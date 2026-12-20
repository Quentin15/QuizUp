// https://downloads.khinsider.com/game-soundtracks/album/professor-layton-and-the-azran-legacy
const data = [
{type: "evenement", nom: "Écran titre", music: "kbciiqfb/01%20-%20The%20Azran%20Legacy.mp3", start: 42},
{type: "lieu", nom: "Fröenborg", music: "tqucemwx/02%20-%20The%20Silver%20Peaks%20of%20Froenborg.mp3"},
{type: "evenement", nom: "Résolution d'énigme", music: "xwohsskw/03%20-%20Puzzles%20Abroad.mp3"},
{type: "lieu", nom: "Bostonius", music: "btoocuqw/04%20-%20Aboard%20The%20Bostonius.mp3"},
{type: "evenement", nom: "Poursuite en vol", music: "kjqewwtc/05%20-%20Airship%20Chase.mp3", start: 8},
{type: "lieu", nom: "Carpington", music: "gyahkeoh/06%20-%20The%20Lakeside%20Town%20of%20Kodh.mp3"},
{type: "evenement", nom: "Résumé de l'aventure", music: "txiytvyh/07%20-%20Echoes%20of%20the%20Past.mp3"},
{type: "lieu", nom: "Musée", music: "nujkawfm/08%20-%20The%20History%20of%20the%20Village.mp3"},
{type: "lieu", nom: "Phong Gi", music: "unhvhzcl/09%20-%20The%20Jungle%20Village%20of%20Phong%20Gi.mp3"},
{type: "personnage", nom: "TARGET", music: "yljnmtlw/10%20-%20Picking%20Up%20The%20Pace.mp3"},
{type: "lieu", nom: "San Grio", music: "zkzsotzr/11%20-%20San%20Grio%20Island%20of%20Happiness.mp3"},
{type: "lieu", nom: "Intérieur de la Grotte gelée", music: "lenbtqxn/12%20-%20Norwell.mp3"},
{type: "lieu", nom: "Torrido", music: "zhovndek/13%20-%20The%20Dusty%20Town%20of%20Torrido.mp3"},
{type: "personnage", nom: "Keats", music: "menbqcpq/14%20-%20Puzzles%21.mp3"},
{type: "lieu", nom: "Rues de Londres", music: "kaaazwje/15%20-%20London%20Streets%20Remapped.mp3", start: 29},
{type: "lieu", nom: "Bureau du Professeur Layton", music: "wteqpezk/16%20-%20Searching%20For%20Clues.mp3"},
{type: "lieu", nom: "Windstad", music: "baaazwln/17%20-%20The%20Windy%20Village%20of%20Hoogland.mp3"},
{type: "lieu", nom: "Salle des archives de Scotland Yard", music: "iadqrpwn/18%20-%20The%20Professor%27s%20Deductions.mp3"},
{type: "evenement", nom: "Adieu de Rachel", music: "yhqfegqo/19%20-%20Warmth%20and%20Kindness.mp3"},
{type: "lieu", nom: "Al Somnia", music: "vkptzoya/20%20-%20Mosinnia%20The%20Walled%20City.mp3"},
{type: "evenement", nom: "Prise d'otage de Luke par Emmy", music: "ipxsympn/21%20-%20Targent.mp3", start: 63},
{type: "lieu", nom: "Le Nid", music: "xxtemxcu/22%20-%20The%20Nest%20of%20Iniquity.mp3"},
{type: "lieu", nom: "Tour d'obsidienne", music: "ppgntfuk/23%20-%20A%20Tragic%20Fate.mp3"},
{type: "lieu", nom: "Sanctuaire des Aslantes", music: "pvjggnvn/24%20-%20The%20Azran%20Sanctuary.mp3"},
{type: "personnage", nom: "Descole", music: "cxgmrxnv/25%20-%20Descole.mp3", start: 32},
{type: "personnage", nom: "Professeur Layton", music: "qspxtyox/26%20-%20Professor%20Layton%27s%20Theme.mp3"},
{type: "evenement", nom: "Mini-jeu du Jardin enchanté", music: "wruvvqqh/27%20-%20Bloom%20Burst.mp3"},
{type: "evenement", nom: "Mini-jeu du Prêt-à-porter", music: "ozduoizz/28%20-%20Dress%20Up.mp3"},
{type: "evenement", nom: "Mini-jeu Noix et Noisette", music: "zzxobpwn/29%20-%20Nutty%20Roller.mp3"},
{type: "evenement", nom: "Adieu de Emmy", music: "btolpqml/30%20-%20Surely%20Someday.mp3"},
{type: "evenement", nom: "Adieu de Gaïa", music: "sounds/Jeux/Professeur Layton/Last Golem.opus"}
];

const baseUrl = 'https://lambda.vgmtreasurechest.com/soundtracks/professor-layton-and-the-azran-legacy/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_layton_ha = {
    name: "Musiques de Professeur Layton et l'Héritage des Aslantes",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_layton_ha._musicList) {
            window.allQuizzes.musique_layton_ha._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_layton_ha._musicList,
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
                    url: item.music.includes('sounds') ? `${item.music}` : `${baseUrl}${item.music}`,
                    start: item.start ? item.start : 0,
                    duree: item.duree ? item.duree : 20
                } : null
            }
        );
    }
};