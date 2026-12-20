// https://downloads.khinsider.com/game-soundtracks/album/pokemon-red-green-blue-yellow
const data = [
{type: "evenement", nom: "Bicyclette", music: "srjsophs/38.%20Bicycle.mp3"},
{type: "evenement", nom: "Cinématique d'introduction de Pokémon Jaune", music: "fdcbzrnm/55.%20Opening%20Movie%20%28Yellow%20Version%29.mp3"},
{type: "evenement", nom: "Combat contre un Champion d'arène", music: "zfbrgdzn/28.%20Battle%21%20%28Gym%20Leader%29.mp3"},
{type: "evenement", nom: "Combat contre un Pokémon sauvage", music: "rhlkpudh/14%20Battle%21%20%28Wild%20Pok%C3%A9mon%29.mp3"},
{type: "evenement", nom: "Combat contre un dresseur", music: "itsilhcr/10.%20Battle%21%20%28Trainer%20Battle%29.mp3"},
{type: "evenement", nom: "Combat final contre le rival", music: "wnyezkdk/51%20Final%20Battle%21%20%28Rival%29.mp3"},
{type: "evenement", nom: "Entrée au Panthéon", music: "qackuses/52%20Hall%20of%20Fame.mp3"},
{type: "evenement", nom: "Rencontre avec Jessy et James", music: "zlenehzy/57.%20A%20Trainer%20Appears%20%28Rocket%20Duo%20Version%29.mp3"},
{type: "evenement", nom: "Surf", music: "uxdxeden/47%20Surf.mp3"},
{type: "evenement", nom: "Victoire contre un Champion d'arène", music: "pntfugyx/29.%20Victory%21%20%28Gym%20Leader%29.mp3"},
{type: "evenement", nom: "Victoire contre un Pokémon sauvage", music: "colpsrhl/15%20Victory%21%20%28Wild%20Pok%C3%A9mon%29.mp3"},
{type: "evenement", nom: "Victoire contre un dresseur", music: "ekolquas/12.%20Victory%21%20%28Trainer%20Battle%29.mp3"},
{type: "evenement", nom: "Visite guidée d'Argenta", music: "idtgcuol/06.%20Hurry%20Along.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "bgybkvzj/53.%20Ending%20Theme.mp3"},
{type: "evenement", nom: "Écran titre", music: "qmnegucf/03%20Title%20Screen.mp3"},
{type: "evenement", nom: "Évolution", music: "glkusgcr/26%20Evolution.mp3"},
{type: "lieu", nom: "Arène", music: "clylikyo/27%20Pok%C3%A9mon%20Gym.mp3"},
{type: "lieu", nom: "Azuria", music: "rxpeeicm/34%20Cerulean%20City.mp3"},
{type: "lieu", nom: "Bourg Palette", music: "syqhoybn/04%20Pallet%20Town.mp3"},
{type: "lieu", nom: "Carmin sur Mer", music: "dhaexakx/36%20Vermilion%20City.mp3"},
{type: "lieu", nom: "Casino", music: "phtwdbvy/42%20Rocket%20Game%20Corner.mp3"},
{type: "lieu", nom: "Centre Pokémon", music: "vdhywoed/18%20Pok%C3%A9mon%20Center.mp3"},
{type: "lieu", nom: "Cramois'Île", music: "busdpnuj/48%20Cinnabar%20Island.mp3"},
{type: "lieu", nom: "Céladopole", music: "ctnhyvgw/41%20Celadon%20City.mp3"},
{type: "lieu", nom: "Forêt de Jade", music: "bldgzbkt/22%20Viridian%20Forest.mp3"},
{type: "lieu", nom: "Jadielle", music: "pgoaleoh/17%20Viridian%20City.mp3"},
{type: "lieu", nom: "Laboratoire du Professeur Chen", music: "qsskwcxf/07.%20Pok%C3%A9mon%20Lab.mp3"},
{type: "lieu", nom: "Lavanville", music: "quasnlsg/40%20Lavender%20Town.mp3"},
{type: "lieu", nom: "Manoir Pokémon", music: "oswgpgkh/49%20Pok%C3%A9mon%20Mansion.mp3"},
{type: "lieu", nom: "Mont Sélénite", music: "lrzxobqz/32%20Mt.%20Moon.mp3"},
{type: "lieu", nom: "Océane", music: "jdpmsdog/37.%20S.S.%20Anne.mp3"},
{type: "lieu", nom: "Plateau Indigo", music: "fflnjgbp/50%20Victory%20Road.mp3"},
{type: "lieu", nom: "Repaire Rocket", music: "gmqsrhjx/43%20Rocket%20Hideout.mp3"},
{type: "lieu", nom: "Route 1", music: "mftcfuji/13%20Route%201.mp3"},
{type: "lieu", nom: "Route 11", music: "skvanofl/39%20Route%2011.mp3"},
{type: "lieu", nom: "Route 24", music: "czrnlqyu/35%20Route%2024%20-%20Welcome%20to%20the%20World%20of%20Pok%C3%A9mon%21.mp3"},
{type: "lieu", nom: "Route 3", music: "vhyywoee/30%20Route%203.mp3"},
{type: "lieu", nom: "Sylphe SARL", music: "lpozebrf/44%20Sylph%20Co..mp3"},
{type: "lieu", nom: "Tour Pokémon", music: "bpvjkwbs/45%20Pok%C3%A9mon%20Tower.mp3"},
{type: "personnage", nom: "Fillette", music: "ibkuvqve/31.%20A%20Trainer%20Appears%20%28Girl%20Version%29.mp3"},
{type: "personnage", nom: "Professeur Chen", music: "ibkvvujm/05%20Professor%20Oak.mp3"},
{type: "personnage", nom: "Rival", music: "dvseqtwz/09.%20Rival%20Appears%21.mp3"},
{type: "personnage", nom: "Sbire de la Team Rocket", music: "zyuemxcu/33.%20A%20Trainer%20Appears%20%28Bad%20Guy%20Version%29.mp3"},
{type: "personnage", nom: "Scout", music: "qxrrhmpk/23.%20A%20Trainer%20Appears%20%28Boy%20Version%29.mp3"}
];

const baseUrl = 'https://vgmtreasurechest.com/soundtracks/pokemon-red-green-blue-yellow/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_pokemon_gen_1 = {
    name: "Musiques de Pokémon Rouge, Vert, Bleu, Jaune",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_pokemon_gen_1._musicList) {
            window.allQuizzes.musique_pokemon_gen_1._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_pokemon_gen_1._musicList,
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