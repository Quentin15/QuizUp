// https://downloads.khinsider.com/game-soundtracks/album/ghost-trick-phantom-detective-ds-gamerip-2010
const data = [
  { type: 'evenement', nom: 'Début du chapitre 1', music: 'frqhljlc/1-01%20Prologue%20~%20The%20Beginning%20of%20the%20%27%27Night%27%27.mp3' },
  { type: 'evenement', nom: 'Sauvetage de Lynne face au mécanisme', music: 'fufvlrdp/1-02%20GHOST%20TRICK.mp3', start:21  },
  { type: 'evenement', nom: '4 minutes avant la mort', music: 'nybmekmh/1-03%204%20Minutes%20Before%20Death.mp3'  },
  { type: 'evenement', nom: 'Compte à rebours', music: 'wterveji/1-05%20COUNT%20DOWN.mp3'  },
  { type: 'lieu', nom: 'Le monde des défunts', music: 'mjnjjton/1-06%20The%20World%20of%20the%20Dead.mp3'  },
  { type: 'personnage', nom: 'Lynne', music: 'aotztvxy/1-07%20Lynne%20~%20A%20Targeted%20Redhead.mp3'  },
  { type: 'personnage', nom: 'Ray', music: 'aipwruvw/1-08%20Ray%20~%20A%20Beam%20of%20Light.mp3'  },
  { type: '', nom: '', music: 'tgwswgoc/1-09%20AWAKENING.mp3'  },
  { type: 'lieu', nom: 'Salon luxueux', music: 'upsskxgp/1-10%20Welcome%20to%20the%20Salon.mp3'  },
  { type: '', nom: '', music: 'gmokkusf/1-11%20COMPLICATION.mp3'  },
  { type: 'personnage', nom: 'Missile', music: 'ybnhacnf/1-12%20Missile%20~%20A%20Courageous%20Little%20Animal.mp3'  },
  { type: 'personnage', nom: 'Emma', music: 'ofjdpoaj/1-13%20Madam%20~%20An%20Enveloping%20Smell%20of%20Roses.mp3'  },
  { type: 'lieu', nom: 'Buffet Poulet', music: 'xhubwdem/1-14%20Chicken%20Kitchen.mp3'  },
  { type: 'lieu', nom: 'Prison', music: 'ydwwvnei/1-15%20DARKNESS.mp3'  },
  { type: 'lieu', nom: 'Salle des gardes', music: 'bksjtorp/1-16%20The%20Imprisoned.mp3'  },
  { type: 'evenement', nom: 'Révélation du portrait de Sissel par le prisonnier D99', music: 'xvjkxgod/1-17%20A%20Dashing%20Enigma.mp3'  },
  { type: 'personnage', nom: 'Cabanela', music: 'ygkhfdek/1-18%20Cabanela%20~%20A%20White%20Lovely%20Lanky%20Man.mp3'  },
  { type: 'evenement', nom: 'Arrestation de Jowd par Cabanela', music: 'nkmejkwe/1-19%20TRAUMA.mp3'  },
  { type: 'evenement', nom: 'Interlude entre deux chapitres', music: 'tmbxhtxh/2-01%20Intermission%20~%20The%20Deepening%20of%20the%20%27%27Night%27%27.mp3', start:41  },
  { type: 'evenement', nom: 'Assassinat de la mère de Kamila', music: 'tvwwsxlk/2-02%20PROVIDENCE.mp3', start:5  },
  { type: 'evenement', nom: 'Changement du destin', music: 'kaveifal/2-04%20Fate%20Updated%20~%20VARIATION.mp3', start: 6  },
  { type: '', nom: '', music: 'frsqadsd/2-05%20SUSPICION.mp3'  },
  { type: 'lieu', nom: 'Bureau du ministre', music: 'mapzdscl/2-06%20Elegy%20for%20the%20Torn-off%20Gentleman.mp3', start:8  },
  { type: '', nom: '', music: 'wbqagcvt/2-07%20CHASE.mp3'  },
  { type: 'personnage', nom: 'Beauty et Dandy', music: 'ikzqhnuj/2-08%20Beauty%20and%20Dandy.mp3'  },
  { type: '', nom: '', music: 'nmunejim/2-09%20DEADLINE.mp3'  },
  { type: '', nom: '', music: 'lsgcvtij/2-10%20Towards%20Nothingness....mp3'  },
  { type: 'personnage', nom: 'Jowd', music: 'xkjnnzlf/2-11%20Jowd%20~%20A%20Captive%20of%20Fate.mp3'  },
  { type: 'evenement', nom: 'Aveux de Yomiel', music: 'sxlnelpr/2-12%20Chained%20Past.mp3', start:5  },
  { type: '', nom: '', music: 'pzbkuvsa/2-13%20Dead%20Afterimage.mp3', start:58  },
  { type: '', nom: '', music: 'azyssldj/2-14%20Informing%20About%20the%20Parting.mp3'  },
  { type: 'evenement', nom: 'Ascension du sous-marin', music: 'hmndemvr/2-15%20The%20Last%20Desperate%20Struggle.mp3'  },
  { type: '', nom: '', music: 'vejjskxh/2-16%20REINCARNATION.mp3'  },
  { type: 'evenement', nom: 'Retrouvailles entre Lynne et Sissel', music: 'rouieyff/2-17%20Epilogue%20~%20The%20End%20of%20the%20%27%27Night%27%27.mp3'  },
  { type: 'evenement', nom: 'Fin du dernier chapitre', music: 'zlerspxs/9-99%20PROVIDENCE%20~%20VARIATION.mp3'  },
]

const baseUrl = 'https://lambda.vgmtreasurechest.com/soundtracks/ghost-trick-phantom-detective-ds-gamerip-2010/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_ghost_trick = {
    name: "Musiques de Ghost Trick",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_ghost_trick._musicList) {
            window.allQuizzes.musique_ghost_trick._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_ghost_trick._musicList,
            {
                getQuestion: personnage => {
                    if (personnage.question) return personnage.question;
                        switch (personnage.type) {
                            case "personnage": return "Qui a cette musique pour thème ?";
                            case "evenement": return "À quelle occasion peut-on entendre cette musique ?";
                            case "lieu": return "Où peut-on entendre cette musique ?";
                            case "melodie": return "Quelle est cette mélodie ?"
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
