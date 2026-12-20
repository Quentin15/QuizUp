// https://downloads.khinsider.com/game-soundtracks/album/the-legend-of-zelda-spirit-tracks
const data = [
    { type: "evenement", nom: "Adieu de Dame Bicelle", music: "hozdvrwi/182.%20Saying%20Goodbye.mp3", start: 20 },
    { type: "evenement", nom: "Affrontement entre Traucmahr et Gasto", music: "onvqqitr/027.%20Alfonzo%20vs.%20Byrne.mp3" },
    { type: "evenement", nom: "Ascension des escaliers de la Tour des dieux", music: "kxiwjgeb/146.%20Tower%20of%20Spirits%20%28Staircase%29%20%5BVariation%20D%5D.mp3" },
    { type: "evenement", nom: "Attaque du bateau pirate", music: "twzirmie/119.%20Pirate%20Attack%21.mp3" },
    { type: "evenement", nom: "Chasse d'un lapin", music: "kijvczrl/089.%20Catching%20a%20Rabbit.mp3" },
    { type: "evenement", nom: "Château d'Hyrule sans Zelda", music: "tzoyxtcd/030.%20Ownerless%20Hyrule%20Castle.mp3", start: 5},
    { type: "evenement", nom: "Contre Kimado et Mallard", music: "velpphsp/168.%20Fighting%20Cole%20and%20Malladus.mp3", start: 19 },
    { type: "evenement", nom: "Contre Link Noir", music: "vrtwyffm/160.%20Dark%20Link.mp3", start: 7},
    { type: "evenement", nom: "Contre Mallard après l'éveil de Zelda", music: "wmwvqsor/180.%20Final%20Battle%20~%20Malladus.mp3", start: 75 },
    { type: "evenement", nom: "Contre Traucmahr", music: "tatsjrfa/148.%20Fight%20Against%20Byrne.mp3" },
    { type: "evenement", nom: "Contre le Train Démon", music: "vbrhlgzc/151.%20Fleeing%20by%20Demon%20Train.mp3" },
    { type: "evenement", nom: "Contre un Rocktite", music: "kfvnaqaf/097.%20The%20Great%20Eye%20in%20the%20Dark.mp3" },
    { type: "evenement", nom: "Contre un Snurglar", music: "qadtjmjl/133.%20Snuglars.mp3" },
    { type: "evenement", nom: "Contre un Snurgle", music: "bqxqljmj/059.%20Battle%20on%20the%20Tracks%21.mp3" },
    { type: "evenement", nom: "Contre un Spinut", music: "sfwvmwxx/076.%20Dungeon%20Gauntlet.mp3" },
    { type: "evenement", nom: "Contre une Mothula", music: "vmuqubyl/077.%20Mini-Boss.mp3" },
    { type: "evenement", nom: "Destruction de la Tour des dieux", music: "uppebwdd/020.%20Tower%20of%20Spirits%20Destroyed.mp3" },
    { type: "evenement", nom: "Disparition des rails", music: "ndbxkful/019.%20Spirit%20Tracks%20Disappearing.mp3" },
    { type: "evenement", nom: "Don de la flûte de la Terre à Link", music: "hmmyhoai/032.%20The%20Spirit%20Flute.mp3" },
    { type: "evenement", nom: "Duo avec Bouyer", music: "wyagdbva/132.%20Embrose%20Duet.mp3", start: 34 },
    { type: "evenement", nom: "Duo avec Dohmu", music: "ickurado/100.%20Steem%20Duet.mp3", start: 29 },
    { type: "evenement", nom: "Duo avec Pysto", music: "dcawgphr/122.%20Carben%20Duet.mp3", start: 24 },
    { type: "evenement", nom: "Duo avec Spap", music: "imluokly/070.%20Gage%20Duet.mp3", start: 29 },
    { type: "evenement", nom: "Duo avec Tendor", music: "jmknhads/154.%20Rael%20Duet.mp3", start: 46 },
    { type: "evenement", nom: "Duo avec Zelda", music: "ffmtilgy/179.%20The%20Sacred%20Duet.mp3", start: 43 },
    { type: "evenement", nom: "Effet d'une larme de lumière", music: "mcbceplm/162.%20Tears%20of%20Light%20in%20the%20Dark%20Realm.mp3" },
    { type: "evenement", nom: "Entraînement à l'épée", music: "cqvibhgk/039.%20Sword%20Training%20C.mp3" },
    { type: "evenement", nom: "Examen final", music: "xllwaorq/006.%20Final%20Exam.mp3" },
    { type: "evenement", nom: "Montée au ciel des Lokomos", music: "bfajsorr/183.%20The%20Lokomos%20Ascend.mp3" },
    { type: "evenement", nom: "Mort de Traucmahr", music: "ailhdupo/174.%20Byrne%27s%20Death.mp3" },
    { type: "evenement", nom: "Possession de Kimado par Mallard", music: "uoibijyo/177.%20Malladus%20in%20Cole%E2%80%99s%20Body.mp3", start: 4},
    { type: "evenement", nom: "Premiers échanges entre Zelda et Dame Bicelle", music: "gvjkwdat/046.%20Hysterical%20Zelda.mp3" },
    { type: "evenement", nom: "Première arrivée à la Tour des dieux", music: "clwzjuwz/043.%20The%20Ominous%20Broken%20Tower.mp3" },
    { type: "evenement", nom: "Première possession d'un spectre par Zelda", music: "kbztutjp/053.%20Zelda%20Possesses%20a%20Phantom.mp3" },
    { type: "evenement", nom: "Protection de Zelda contre Mallard", music: "alcgxrux/178.%20Final%20Battle%20~%20Protecting%20Zelda.mp3", start: 6},
    { type: "evenement", nom: "Protection de Zelda par Traucmahr", music: "rwjetgzg/172.%20Byrne%20Comes%20to%20the%20Rescue.mp3", start: 16 },
    { type: "evenement", nom: "Prédictions de la matriarche", music: "lvunejhk/113.%20The%20Wise%20One.mp3" },
    { type: "evenement", nom: "Restauration de la Tour des dieux", music: "vknjhivd/084.%20Restoring%20the%20Tower%20of%20Spirits%20%28Partial%29.mp3", start: 13 },
    { type: "evenement", nom: "Retrouvailles avec l'esprit de Zelda", music: "lwyecvxz/031.%20Zelda%27s%20Spirit.mp3" },
    { type: "evenement", nom: "Récit de papy Nico", music: "sdokimkp/003.%20Prologue.mp3" },
    { type: "evenement", nom: "Résurrection du Roi démon sur la Train Démon", music: "rfbrdser/167.%20The%20Revival%27s%20Completion.mp3", start: 12 },
    { type: "evenement", nom: "Résurrection du Roi démon à la Tour des dieux", music: "xaipajrj/150.%20Resurrection%20of%20the%20Demon%20King.mp3" },
    { type: "evenement", nom: "Réunion avec Dame Bicelle et Traucmahr", music: "aqcoobqy/164.%20Before%20the%20Final%20Battle.mp3", start: 22 },
    { type: "evenement", nom: "Sélection de l'itinéraire en train", music: "ijxlmbyk/057.%20Select%20Rail%20Route.mp3" },
    { type: "evenement", nom: "Tentative de possession de son corps par Zelda", music: "krdsaabe/171.%20The%20Unenterable%20Body.mp3" },
    { type: "evenement", nom: "Voyage en train", music: "gzggnvqp/058.%20Overworld%20Adventure.mp3" },
    { type: "evenement", nom: "Écran de fin", music: "gedguena/185.%20The%20End.mp3" },
    { type: "evenement", nom: "Écran des crédits", music: "jsosuwxz/184.%20Staff%20Roll.mp3", start: 4},
    { type: "evenement", nom: "Écran du choix des sauvegardes", music: "aeunddid/002.%20File%20Select.mp3" },
    { type: "evenement", nom: "Écran titre", music: "htasoqpy/001.%20Opening%20~%20Title%20Screen.mp3" },
    { type: "evenement", nom: "Évasion du château", music: "wnyffkin/018.%20Sneaking%20out%20of%20the%20Castle.mp3", start: 10 },
    { type: "evenement", nom: "Éveil d'une gemme de force", music: "pliiqdwx/082.%20The%20Force%20Gem%20Awakens.mp3" },
    { type: "lieu", nom: "Bois perdus", music: "wlpstrcl/061.%20The%20Lost%20Woods.mp3" },
    { type: "lieu", nom: "Château d'Hyrule", music: "vumdcfqq/010.%20Hyrule%20Castle.mp3", start: 6},
    { type: "lieu", nom: "Citadelle d'Hyrule", music: "ezitvwvo/007.%20Castle%20Town.mp3", start: 7},
    { type: "lieu", nom: "Contrée des neiges", music: "oxxtbyrm/091.%20Cursed%20Overworld.mp3" },
    { type: "lieu", nom: "Gare du Pont", music: "jnpiubxk/040.%20In%20the%20Fields.mp3", start: 20 },
    { type: "lieu", nom: "Grotte de la tour", music: "heaoruvt/041.%20Cave.mp3" },
    { type: "lieu", nom: "Grotte de la gare cachée des mers", music: "haeukqae/159.%20Lost%20at%20Sea%20Station.mp3" },
    { type: "lieu", nom: "Hall d'entrée de la Tour des dieux", music: "pwmvsbet/047.%20Tower%20of%20Spirits.mp3" },
    { type: "lieu", nom: "Monde des ténèbres", music: "raaabgct/161.%20The%20Dark%20Realm.mp3" },
    { type: "lieu", nom: "Parcours de course en lianes", music: "cdjkxhvd/126.%20Whip%20Race.mp3" },
    { type: "lieu", nom: "Sanctuaire", music: "vhagecat/068.%20Sanctuary.mp3" },
    { type: "lieu", nom: "Sous la mer", music: "nognvrxn/123.%20Underwater.mp3" },
    { type: "lieu", nom: "Temple du feu", music: "ccfufvkq/134.%20Fire%20and%20Sand%20Temple.mp3" },
    { type: "lieu", nom: "Temple sylvestre", music: "ydvtfxvl/075.%20Forest%2C%20Snow%20and%20Ocean%20Temple.mp3" },
    { type: "lieu", nom: "Village Boquillon", music: "iowplkqy/060.%20Whittleton.mp3", start: 7},
    { type: "lieu", nom: "Village Goron", music: "alfqrirl/137.%20Goron%20Village.mp3" },
    { type: "lieu", nom: "Village Prokis", music: "aspsxhub/005.%20Aboda%20Village.mp3" },
    { type: "lieu", nom: "Village Skimo", music: "fflonvrv/103.%20Anouki%20Village.mp3", start: 10 },
    { type: "lieu", nom: "Village de Papousia", music: "yntftepl/112.%20Papuchia%20Village.mp3" },
    { type: "lieu", nom: "Étages de la Tour des dieux", music: "fugxufuf/048.%20Tower%20of%20Spirits%20-Dungeon-.mp3" },
    { type: "melodie", nom: "Chant avec Bouyer", partition: "PJPJB" },
    { type: "melodie", nom: "Chant avec Dohmu", partition: "BGBO" },
    { type: "melodie", nom: "Chant avec Pysto", partition: "BOP" },
    { type: "melodie", nom: "Chant avec Spap", partition: "OJP" },
    { type: "melodie", nom: "Chant avec Tendor", partition: "VGBGBV" },
    { type: "melodie", nom: "Chant avec Zelda", partition: "OPJBO" },
    { type: "melodie", nom: "Chant de guérison", partition: "VGV" },
    { type: "melodie", nom: "Chant de l'éveil", partition: "BO" },
    { type: "melodie", nom: "Chant de la découverte", partition: "OJOG" },
    { type: "melodie", nom: "Chant de lumière", partition: "PJOBG" },
    { type: "melodie", nom: "Chant des oiseaux", partition: "PJP" },
    { type: "personnage", nom: "Cranomachine", music: "nwwqowtb/086.%20Dark%20Trains%20Approaching.mp3" },
    { type: "personnage", nom: "Cryobraz", music: "cqwmsdpp/102.%20Fraaz%2C%20Master%20of%20Icy%20Fire.mp3" },
    { type: "personnage", nom: "Key Master", music: "ozdwvmzm/079.%20Spotted%21%20%28Key%20Master%29.mp3" },
    { type: "personnage", nom: "Kimado", music: "yphntfuj/022.%20Chancellor%20Cole.mp3", start: 2 },
    { type: "personnage", nom: "Linebeck III", music: "cmeieydu/107.%20Linebeck%20III.mp3" },
    { type: "personnage", nom: "Nestydas", music: "myfgqjay/080.%20Stagnox%2C%20Armored%20Colossus.mp3", start: 25 },
    { type: "personnage", nom: "Spectre", music: "jlcgzbjr/050.%20Spotted%21%20%28Phantoms%29.mp3" },
    { type: "personnage", nom: "Terry", music: "ccdkpvfs/104.%20Beedle%27s%20Air%20Shop.mp3" },
    { type: "personnage", nom: "Train Démon", music: "emxcshka/021.%20The%20Demon%20Train.mp3" },
    { type: "personnage", nom: "Traucmahr", music: "iexzdvui/127.%20Byrne.mp3", start: 10 },
    { type: "personnage", nom: "Zelda", music: "vemxctng/013.%20Zelda%27s%20Lullaby.mp3" }
]

const baseUrl = 'https://jetta.vgmtreasurechest.com/soundtracks/the-legend-of-zelda-spirit-tracks/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_zelda_st = {
    name: "Musiques de Zelda Spirit Tracks",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_zelda_st._musicList) {
            window.allQuizzes.musique_zelda_st._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_zelda_st._musicList,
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
