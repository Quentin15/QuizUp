// https://downloads.khinsider.com/game-soundtracks/album/f-zero-x-original-soundtrack
const data = [
{type: "course", nom: "Mute City", music: "sleohssj/01.%20Endless%20Challenge.mp3"},
{type: "course", nom: "Silence", music: "uwxwruyg/02.%20Dream%20Chaser.mp3"},
{type: "course", nom: "Sand Ocean", music: "lmbuxbnn/03.%20Fall%20Down%20to%20the%20Scream.mp3"},
{type: "course", nom: "Big Blue", music: "ygmngsto/04.%20Decide%20in%20the%20Eyes.mp3"},
{type: "course", nom: "Devil's Forest", music: "qnsayqir/05.%20Devil%27s%20Call%20in%20Your%20Heart.mp3"},
{type: "course", nom: "Red Canyon", music: "mkpucbay/06.%20The%20Long%20Distance%20of%20Murder.mp3"},
{type: "course", nom: "Port Town", music: "srhjabdp/07.%20Crazy%20Call%20at%20Cry.mp3"},
{type: "course", nom: "Sector β", music: "mpnumzmn/08.%20Drivin%27%20Through%20on%20Max.mp3"},
{type: "course", nom: "White Land", music: "bvyebsjt/09.%20Climb%20Up%21%20And%20Get%20the%20Last%20Chance%21.mp3"},
{type: "course", nom: "Death Race", music: "qyvjfcup/10.%20All%20Need%20is%2030%20Deaths.mp3"},
{type: "evenement", nom: "Écran titre", music: "qjaxlonw/11.%20Title%20BGM.mp3"},
{type: "evenement", nom: "Choix du véhicule", music: "uihljoqm/12.%20Car%20Select.mp3"},
{type: "evenement", nom: "Écran des options", music: "ohsvxdzk/13.%20Option.mp3"},
{type: "evenement", nom: "Écran du classement", music: "cqvhadqw/16.%20Goal%20BGM.mp3"},
{type: "evenement", nom: "Podium", music: "dksjsiqf/19.%20Grandprix%20Ending.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "cwyfgnwu/20.%20Staff%20Roll.mp3"}
];

const baseUrl = 'https://jetta.vgmtreasurechest.com/soundtracks/f-zero-x-original-soundtrack/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_f_zero_x = {
    name: "Musiques de F-Zero X",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_f_zero_x._musicList) {
            window.allQuizzes.musique_f_zero_x._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_f_zero_x._musicList,
            {
                getQuestion: personnage => {
                    if (personnage.question) return personnage.question;
                        switch (personnage.type) {
                            case "course": return "Sur quel circuit peut-on entendre cette musique ?";
                            case "evenement": return "À quelle occasion peut-on entendre cette musique ?";
                            default: return "Quelle est cette musique ?";
                        }
                    },
                getCorrectAnswer: item => item.nom,
                getWrongPool: (list, item) => list.filter(i => i.type === item.type).map(i => i.nom),
                getMusic: item => item.music ? {
                    url:`${baseUrl}${item.music}`,
                    start: item.start ? item.start : 0,
                    duree: item.duree ? item.duree : 20
                } : null, getPartition: item => item.partition || null
            }
        );
    }
};
