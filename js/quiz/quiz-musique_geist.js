const data = [
    { nom: 'Écran titre', music: 'ioxtaxkg/01%20Main%20Title.mp3', start: 6  },
    { nom: '', music: 'earezjvb/02%20Intro%20Sequence.mp3'  },
    { nom: '', music: 'tqytynrv/03%20Around%20the%20Corner.mp3'  },
    { nom: '', music: 'elpphqfh/04%20In%20Heaven.mp3'  },
    { nom: '', music: 'ucdjmend/05%20Do%20You%20Remember.mp3'  },
    { nom: '', music: 'atsgcsgb/06%20Escaping%20Containment.mp3'  },
    { nom: '', music: 'rbkuunfo/07%20Fighting%20Force.mp3'  },
    { nom: '', music: 'cxcwcups/08%20Phantom.mp3'  },
    { nom: '', music: 'skwdeifc/09%20Boo.mp3'  },
    { nom: '', music: 'urabesbd/10%20Stalwart.mp3'  },
    { nom: '', music: 'mzouhdvq/11%20Boss%20Theme.mp3'  },
    { nom: '', music: 'uyiubvyj/12%20Project%20Z.mp3'  },
    { nom: '', music: 'wibilemz/13%20Moving%20Forward.mp3'  },
    { nom: '', music: 'kdluppgk/14%20Gigi.mp3'  },
    { nom: '', music: 'ikbbcgbn/15%20Volks.mp3'  },
    { nom: '', music: 'iexyyzzb/16%20Juliet.mp3'  },
    { nom: '', music: 'jsiouhdt/17%20Death%20From%20Above.mp3'  },
    { nom: '', music: 'lwcuqxqk/18%20Raimi.mp3'  },
    { nom: '', music: 'dmznqrle/19%20Final%20Battle.mp3'  },
];

const baseUrl = 'https://lambda.vgmtreasurechest.com/soundtracks/geist-ost-gamecube/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_geist = {
    name: "Musiques de Geist",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_geist._musicList) {
            window.allQuizzes.musique_geist._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_geist._musicList,
            {
                getQuestion: () => "À quelle occasion peut-on entendre cette musique ?",
                getCorrectAnswer: item => item.nom,
                getWrongPool: list => list.map(i => i.nom),
                getMusic: item => item.music ? {
                    url:`${baseUrl}${item.music}`,
                    start: item.start ? item.start : 0,
                    duree: item.duree ? item.duree : 20
                } : null
            }
        );
    }
};