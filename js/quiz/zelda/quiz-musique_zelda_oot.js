// https://downloads.khinsider.com/game-soundtracks/album/legend-of-zelda-the-ocarina-of-time-original-sound-track-1998
const data = [
{type: "evenement", nom: "Bowling Teigneux", music: "suvsciju/22%20Shooting%20Gallery.mp3"},
{type: "evenement", nom: "Contre Dark Link", music: "zwgtxizv/37%20Middle%20Boss%20Battle.mp3"},
{type: "evenement", nom: "Contre Ganon", music: "kzpdvund/79%20Last%20Battle.mp3"},
{type: "evenement", nom: "Contre Ganondorf", music: "wncwcwan/77%20Ganondorf%20Battle.mp3"},
{type: "evenement", nom: "Contre Gohma", music: "tqzxrowq/13%20Boss%20Battle.mp3"},
{type: "evenement", nom: "Contre King Dodongo", music: "elqwlryu/38%20Dodongo%20Boss%20Battle.mp3"},
{type: "evenement", nom: "Course à cheval", music: "xiadmdce/51%20Horse%20Race.mp3"},
{type: "evenement", nom: "Création de la passerelle des Sages", music: "mxbptbzr/74%20Ganon%27s%20Castle%20Bridge.mp3"},
{type: "evenement", nom: "Fuite du château de Ganon", music: "pkfyyxrr/78%20Escape%20From%20Ganon%27s%20Castle.mp3"},
{type: "evenement", nom: "Mini-jeu du plongeon", music: "biowncvy/29%20Mini%20Game.mp3"},
{type: "evenement", nom: "Pêche", music: "vejgfiys/11%20Battle.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "qtxfhytx/82%20End%20Credits.mp3"},
{type: "evenement", nom: "Écran titre", music: "owpmngrq/01%20Title%20Theme.mp3"},
{type: "lieu", nom: "Arbre Mojo", music: "skynvnca/12%20Inside%20The%20Deku%20Tree.mp3", start: 8},
{type: "lieu", nom: "Bois Perdus", music: "ytyllwxa/35%20Lost%20Woods.mp3"},
{type: "lieu", nom: "Boutique", music: "qzcnguba/10%20Shop.mp3"},
{type: "lieu", nom: "Caverne Dodongo", music: "kxiwlpqj/36%20Dodongo%20%27s%20Cavern.mp3"},
{type: "lieu", nom: "Caverne Polaire", music: "fizzyvgv/62%20Ice%20Cavern.mp3"},
{type: "lieu", nom: "Cour du Château", music: "xcwyffmr/23%20Hyrule%20Castle%20Courtyard.mp3"},
{type: "lieu", nom: "Domaine Zora", music: "dieyebvw/39%20Zora%27s%20Domain.mp3"},
{type: "lieu", nom: "Fontaine Royale des Fées", music: "xxuhahhs/40%20Great%20Fairy%27s%20Fountain.mp3"},
{type: "lieu", nom: "Forêt Kokiri", music: "inpnvnbw/06%20Kokiri%20Forest.mp3"},
{type: "lieu", nom: "Laboratoire du Lac", music: "pvifannb/41%20Potion%20Shop.mp3"},
{type: "lieu", nom: "Maison de Impa", music: "mbvapyvj/05%20House.mp3"},
{type: "lieu", nom: "Moulin", music: "naqdrzxn/57%20Windmill%20Hut.mp3"},
{type: "lieu", nom: "Place du Marché", music: "ovmvtgcp/21%20Market.mp3"},
{type: "lieu", nom: "Plaine d'Hyrule", music: "anmwzfcw/19%20Hyrule%20Field%20Main%20Theme.mp3"},
{type: "lieu", nom: "Ranch Lon Lon", music: "sfyakvaq/28%20Lon%20Lon%20Ranch.mp3"},
{type: "lieu", nom: "Sanctuaire des Sages", music: "hfhvfqoy/48%20Chamber%20of%20the%20Sages.mp3"},
{type: "lieu", nom: "Temple de l'Eau", music: "cpqlgage/64%20Water%20Temple.mp3"},
{type: "lieu", nom: "Temple de l'Esprit", music: "gbonaosv/69%20Spirit%20Temple.mp3"},
{type: "lieu", nom: "Temple de l'Ombre", music: "zuaqezkd/67%20Shadow%20Temple.mp3"},
{type: "lieu", nom: "Temple de la Forêt", music: "gtbynwsx/59%20Forest%20Temple.mp3"},
{type: "lieu", nom: "Temple du Feu", music: "esbgzfcx/61%20Fire%20Temple.mp3", start: 13},
{type: "lieu", nom: "Temple du Temps", music: "lavbtpst/44%20Temple%20of%20Time.mp3"},
{type: "lieu", nom: "Tour de Ganon", music: "fpiwibjp/76%20Inside%20Ganon%27s%20Castle.mp3"},
{type: "lieu", nom: "Vallée Gerudo", music: "jjwdemvt/68%20Gerudo%20Valley.mp3"},
{type: "lieu", nom: "Ventre de Jabu-Jabu", music: "utksjqcn/42%20Inside%20Jabu-Jabu%27s%20Belly.mp3"},
{type: "lieu", nom: "Village Cocorico", music: "giwiadrz/30%20Kakariko%20Village.mp3"},
{type: "lieu", nom: "Village Goron", music: "ispuftay/33%20Goron%20City.mp3"},
{type: "melodie", nom: "Berceuse de Zelda", partition: "GHDGHD"},
{type: "melodie", nom: "Chant de Saria", partition: "BDGBDG"},
{type: "melodie", nom: "Chant d'Épona", partition: "HGDHGD"},
{type: "melodie", nom: "Chant du Soleil", partition: "DBHDBH"},
{type: "melodie", nom: "Chant du Temps", partition: "DABDAB"},
{type: "melodie", nom: "Chant des Tempêtes", partition: "ABHABH"},
{type: "melodie", nom: "Menuet des Bois", partition: "AHGDGD"},
{type: "melodie", nom: "Boléro du Feu", partition: "BABADBDB"},
{type: "melodie", nom: "Sonate de l'Eau", partition: "ABDDG"},
{type: "melodie", nom: "Nocturne de l'Ombre", partition: "GDDAGDB"},
{type: "melodie", nom: "Requiem des Esprits", partition: "ABADBA"},
{type: "melodie", nom: "Prélude de la Lumière", partition: "HDHDGH"},
{type: "personnage", nom: "Ganondorf", music: "yagfgsus/47%20Ganondorf%27s%20Theme.mp3"},
{type: "personnage", nom: "Ingo", music: "lftbdktk/53%20Ingo%27s%20Theme.mp3"},
{type: "personnage", nom: "Kaepora Gaebora", music: "zkazttpr/20%20Kepora%20Gebora%27s%20Theme.mp3"},
{type: "personnage", nom: "Koume et Kotake", music: "krgecxix/71%20Kotake%20%26%20Koume%27s%20Theme.mp3"},
{type: "personnage", nom: "Navi", music: "jpyvkomu/04%20Fairy%20Flying.mp3"},
{type: "personnage", nom: "Sheik", music: "ophpdwaj/50%20Sheik%27s%20Theme.mp3"},
{type: "personnage", nom: "Vénérable Arbre Mojo", music: "xdxecbxl/03%20Deku%20Tree.mp3"},
{type: "personnage", nom: "Zelda", music: "rtskuuok/26%20Zelda%27s%20Theme.mp3"}
];

const baseUrl = 'https://lambda.vgmtreasurechest.com/soundtracks/legend-of-zelda-the-ocarina-of-time-original-sound-track-1998/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_zelda_oot = {
    name: "Musiques de Zelda Ocarina of Time",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_zelda_oot._musicList) {
            window.allQuizzes.musique_zelda_oot._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_zelda_oot._musicList,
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
