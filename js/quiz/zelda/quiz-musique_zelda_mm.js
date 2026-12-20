// https://downloads.khinsider.com/game-soundtracks/album/legend-of-zelda-the-majora-s-mask-3d-original-sound-track
const data = [
{type: "evenement", nom: "Apaisement de Mikau", music: "jaypeehw/1-29.%20Song%20of%20Healing.mp3"},
{type: "evenement", nom: "Appel des Géants", music: "zglkrexa/2-45.%20Calling%20the%20Four%20Giants.mp3", start: 8},
{type: "evenement", nom: "Attaque des Fantômes", music: "ldhaimmx/2-16.%20Ghost%20Attack.mp3"},
{type: "evenement", nom: "Avec le Masque de Brême", music: "uomuksjs/2-15.%20Bremen%20March.mp3"},
{type: "evenement", nom: "Chant des Grenouilles", music: "zpbopjyp/2-12.%20Frog%20Song.mp3"},
{type: "evenement", nom: "Concert du Milk-Bar", music: "wiyucfqp/2-35.%20Ballad%20of%20the%20Wind%20Fish.mp3"},
{type: "evenement", nom: "Contre Crâne de Pierre", music: "qvgtcfsy/1-52.%20Middle%20Boss%20Battle.mp3"},
{type: "evenement", nom: "Contre Odolwa", music: "wakbaazw/2-07.%20Boss%20Battle.mp3"},
{type: "evenement", nom: "Contre l'Incarnation de Majora", music: "dkoqkepo/2-49.%20Majora%27s%20Incarnate%20Battle.mp3", start: 4},
{type: "evenement", nom: "Contre le Magicien Majora", music: "xyxuelsh/2-50.%20Majora%27s%20Wrath%20Battle.mp3", start: 15},
{type: "evenement", nom: "Contre le Masque de Majora", music: "zclyjcjl/2-48.%20Majora%27s%20Mask%20Battle.mp3", start: 15},
{type: "evenement", nom: "Contre un Dodongo", music: "fhxqmmap/1-36.%20Battle.mp3"},
{type: "evenement", nom: "Course contre les Castors", music: "qbktpucd/1-23.%20Mini%20Game.mp3"},
{type: "evenement", nom: "Course des Gorons", music: "ojhgmojd/2-10.%20Goron%20Race.mp3"},
{type: "evenement", nom: "Course à cheval", music: "zliggobo/1-58.%20Horse%20Race.mp3"},
{type: "evenement", nom: "Croisière", music: "osympqhq/1-44.%20Boat%20Cruise.mp3"},
{type: "evenement", nom: "Destruction de la Lune", music: "gjeryqjx/2-51.%20Moon%27s%20Destruction.mp3", start: 3},
{type: "evenement", nom: "Deuxième jour à Bourg-Clocher", music: "ggmqsskw/1-13.%20Clock%20Town%2C%20Second%20Day.mp3", start: 4},
{type: "evenement", nom: "Malédiction de Dièze", music: "uhdvtetc/2-38.%20Sharp%27s%20Curse.mp3"},
{type: "evenement", nom: "Performance de Mikau", music: "nvokgdyi/2-22.%20Mikau.mp3", start: 3},
{type: "evenement", nom: "Promenade avec Cremia", music: "ohuelrzy/2-19.%20Cremia%27s%20Carriage.mp3"},
{type: "evenement", nom: "Réunion avec le Maire Dotour ", music: "qqffjevo/1-10.%20Mayor%27s%20Meeting.mp3"},
{type: "evenement", nom: "Six dernières heures", music: "krdquymn/1-24.%20Last%20Day.mp3", start: 13},
{type: "evenement", nom: "Stand de Tir", music: "orpbmenb/1-21.%20Shooting%20Gallery.mp3"},
{type: "evenement", nom: "Temple de la Forteresse de Pierre inversée", music: "ebrexbon/2-44.%20Stone%20Tower%20Temple%20Upside-down.mp3", start: 18},
{type: "evenement", nom: "Troisième jour à Bourg-Clocher", music: "yzahitwa/1-19.%20Clock%20Town%2C%20Third%20Day.mp3", start: 3},
{type: "evenement", nom: "Vol de Sakon", music: "zgkgcrdq/1-03.%20Chase.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "cjpuelvr/2-53.%20The%20End-Credits.mp3", start: 128},
{type: "evenement", nom: "Écran titre", music: "kusfvpnv/1-01.%20Title%20Theme.mp3"},
{type: "lieu", nom: "Autel Goron", music: "rxocsinq/2-03.%20Goron%20Village.mp3"},
{type: "lieu", nom: "Bois Perdus", music: "ikawgsva/1-43.%20Woods%20of%20Mystery.mp3"},
{type: "lieu", nom: "Bourg-Clocher", music: "gctmdhbi/1-08.%20Clock%20Town%2C%20First%20Day.mp3", start: 21},
{type: "lieu", nom: "Boutique", music: "ywnbuqvi/1-16.%20Shop.mp3"},
{type: "lieu", nom: "Chambre d'Evan", music: "hfeeifdx/2-28.%20Piano%20Practice.mp3"},
{type: "lieu", nom: "Chambre de Japas", music: "rhmmznpk/2-27.%20Bass%20Practice.mp3"},
{type: "lieu", nom: "Chambre de Tijo", music: "qlfsawgr/2-26.%20Drums%20Practice.mp3"},
{type: "lieu", nom: "Fontaine des Fées", music: "mnaqevte/1-09.%20Fairy%27s%20Fountain.mp3"},
{type: "lieu", nom: "Forteresse des Pirates", music: "wehwoede/2-24.%20Pirates%27%20Fortress.mp3", start: 15},
{type: "lieu", nom: "Grande Baie", music: "erwjdolo/2-21.%20Great%20Bay%20Coast.mp3", start: 5},
{type: "lieu", nom: "Grotte", music: "rnpljoqm/1-04.%20Cavern.mp3", start: 45},
{type: "lieu", nom: "Hutte des Sorcières", music: "fqpzevsc/1-42.%20Magic%20Hags%27%20Potion%20Shop.mp3"},
{type: "lieu", nom: "Labo de Recherche Océanique", music: "vbwcylij/2-23.%20Marine%20Research%20Laboratory.mp3"},
{type: "lieu", nom: "Marais du Sud", music: "ocwbsjsm/1-41.%20Southern%20Swamp.mp3"},
{type: "lieu", nom: "Milk-Bar", music: "grpafctm/1-11.%20Milk%20Bar.mp3"},
{type: "lieu", nom: "Moulin à Musique", music: "ikynwqqi/2-39.%20Music%20Box%20House.mp3"},
{type: "lieu", nom: "Observatoire Céleste", music: "cbwfkmei/1-25.%20Astral%20Observatory.mp3"},
{type: "lieu", nom: "Palais Mojo", music: "gkescjlc/1-45.%20Deku%20Palace.mp3"},
{type: "lieu", nom: "Pic des Neiges", music: "rrjuvujp/2-01.%20Mountain%20Village.mp3", start: 11},
{type: "lieu", nom: "Piste des Gorman", music: "vlsgdyiu/1-57.%20Gorman%20Track.mp3"},
{type: "lieu", nom: "Plaine de Termina", music: "dcatrewu/1-34.%20Termina%20Field.mp3", start: 17},
{type: "lieu", nom: "Ranch Romani", music: "gllwzhnr/2-13.%20Romani%20Ranch.mp3"},
{type: "lieu", nom: "Résidence du Maire", music: "bsmgtcfr/1-14.%20House.mp3"},
{type: "lieu", nom: "Temple de Bois-Cascade", music: "ywnbqbkt/1-51.%20Woodfall%20Temple.mp3", start: 13},
{type: "lieu", nom: "Temple de la Forteresse de Pierre", music: "bbciiriq/2-43.%20Stone%20Tower%20Temple.mp3", start: 18},
{type: "lieu", nom: "Temple de la Grande Baie", music: "ldhdsfxy/2-33.%20Great%20Bay%20Temple.mp3", start: 19},
{type: "lieu", nom: "Temple du Pic des Neiges", music: "jmftzqju/2-06.%20Snowhead%20Temple.mp3", start: 26},
{type: "lieu", nom: "Théâtre des Zora", music: "ncyligiy/2-25.%20Zora%20Hall.mp3"},
{type: "lieu", nom: "Tour de l'Horloge", music: "ifcvwwtd/1-06.%20Clock%20Tower.mp3", start: 3},
{type: "lieu", nom: "Vallée Ikana", music: "akzpaipy/2-36.%20Ikana%20Valley.mp3", start: 15},
{type: "lieu", nom: "Vestiges du Château Ikana", music: "tuqwlpoc/2-40.%20Ikana%20Castle.mp3"},
{type: "lieu", nom: "École du Maître d'armes", music: "aevrvdfr/1-17.%20Swordsman%27s%20School.mp3", start: 5},
{type: "melodie", nom: "Berceuse des Gorons", partition: "ADGADGDA"},
{type: "melodie", nom: "Bossa Nova des Flots", partition: "GHGDBGD"},
{type: "melodie", nom: "Chant d'Épona", partition: "HGDHGD"},
{type: "melodie", nom: "Chant de l'Apaisement", partition: "GDBGDB"},
{type: "melodie", nom: "Chant de l'Envol", partition: "BGHBGH"},
{type: "melodie", nom: "Chant des Tempêtes", partition: "ABHABH"},
{type: "melodie", nom: "Chant du Temps", partition: "DABDAB"},
{type: "melodie", nom: "Chant du Temps Accéléré", partition: "DDAABB"},
{type: "melodie", nom: "Chant du Temps Inversé", partition: "BADBAD"},
{type: "melodie", nom: "Hymne du Vide", partition: "DGDBDHG"},
{type: "melodie", nom: "Intro de la Berceuse", partition: "ADGADG"},
{type: "melodie", nom: "Ode de l'Appel", partition: "DBABDH"},
{type: "melodie", nom: "Sonate de l'Éveil", partition: "HGHGADA"},
{type: "personnage", nom: "Guru-Guru", music: "grtqzxrr/1-12.%20Guru-Guru%27s%20Song.mp3"},
{type: "personnage", nom: "Géants", music: "vfocxfhv/1-54.%20Giants%27%20Theme.mp3"},
{type: "personnage", nom: "Indigo-Go", music: "xsvcyker/2-34.%20The%20Indigo-Go%27s.mp3", start: 10},
{type: "personnage", nom: "Kaepora Gaebora", music: "jjvzkchf/1-35.%20Owl.mp3"},
{type: "personnage", nom: "Kamaro", music: "uxdygoxy/1-15.%20Kamaro%27s%20Dance.mp3"},
{type: "personnage", nom: "Keaton", music: "ldknlsgb/1-20.%20Keaton%27s%20Quiz.mp3"},
{type: "personnage", nom: "Majora", music: "okgajvzl/1-05.%20Majora%27s%20Theme.mp3"},
{type: "personnage", nom: "Sœurs Rosa", music: "skwefphs/1-22.%20Rosa%20Sisters.mp3"},
{type: "personnage", nom: "Tael et Taya", music: "jvzmjldk/2-46.%20Tatl%20%26%20Tael.mp3"},
{type: "personnage", nom: "Vendeur de Masques", music: "jnmvrwib/1-07.%20Happy%20Mask%20Salesman%27s%20Theme.mp3"},
{type: "personnage", nom: "Zelda", music: "eyebsmdi/1-26.%20Zelda%27s%20Theme.mp3"}
];

const baseUrl = 'https://jetta.vgmtreasurechest.com/soundtracks/legend-of-zelda-the-majora-s-mask-3d-original-sound-track/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_zelda_mm = {
    name: "Musiques de Zelda Majora's Mask",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_zelda_mm._musicList) {
            window.allQuizzes.musique_zelda_mm._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_zelda_mm._musicList,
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
                } : null, getPartition: item => item.partition || null
            }
        );
    }
};
