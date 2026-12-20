// https://downloads.khinsider.com/game-soundtracks/album/legend-of-zelda-takt-of-wind-original-sound-tracks
const data = [
{type: "evenement", nom: "Adieu du Roi d'Hyrule", music: "sesbdplm/2-55.%20Farewell%20Hyrule%20King.mp3"},
{type: "evenement", nom: "Apparition de la Tour des Dieux", music: "ohsrgfgr/1-68.%20Tower%20of%20the%20Gods%20Appears.mp3"},
{type: "evenement", nom: "Contre Ganondorf", music: "kchewxzd/2-54.%20Ganondorf%20Battle.mp3"},
{type: "evenement", nom: "Contre Gayla", music: "shfgqkdl/2-45.%20Molgera%20%282nd%20Time%29.mp3"},
{type: "evenement", nom: "Contre Gohma", music: "upsutikd/2-41.%20Gohma%20First%20Half%20%282nd%20Time%29.mp3"},
{type: "evenement", nom: "Contre Jay-Harla", music: "qqjwiysu/2-44.%20Jalhalla%20%282nd%20Time%29.mp3"},
{type: "evenement", nom: "Contre Karle Demos", music: "kvxdxcvv/2-43.%20Kalle%20Demos%20%282nd%20Time%29.mp3"},
{type: "evenement", nom: "Contre le Fantôme de Ganon", music: "alcdjkxk/2-04.%20Phantom%20Ganon.mp3"},
{type: "evenement", nom: "Contre un Bokoblin", music: "ukpwnxal/1-13.%20Battle.mp3"},
{type: "evenement", nom: "Contre un Gyorg", music: "cchdupoy/1-32.%20Maritime%20Battle.mp3"},
{type: "evenement", nom: "Contre un Kalamar", music: "dwwrvddg/1-33.%20The%20Second%20Maritime%20Battle.mp3"},
{type: "evenement", nom: "Contre un mini-boss", music: "azxpfizw/1-40.%20Mini-Boss.mp3"},
{type: "evenement", nom: "Cérémonie annuelle des Korogus", music: "peapyxqp/1-63.%20Ceremony%20in%20the%20Woods.mp3"},
{type: "evenement", nom: "Discussion avec Lion Rouge", music: "xwsyqiso/1-27.%20Rendezvous%20with%20the%20Ship%203.mp3"},
{type: "evenement", nom: "Discussion avec le Vénérable Arbre Mojo", music: "tlyjytvw/1-59.%20The%20Deku%20Tree%20and%20the%20Koroks.mp3"},
{type: "evenement", nom: "Démo du jeu", music: "cigjchea/2-60.%20Game%20Demo.mp3"},
{type: "evenement", nom: "Départ de l'Île de l'Aurore", music: "ubxiytxh/1-17.%20Departure.mp3"},
{type: "evenement", nom: "Entraînement à l'Épée", music: "bilifegs/1-07.%20Fencing%20Instruction.mp3"},
{type: "evenement", nom: "Escalade de la Tour de la Forteresse Maudite", music: "htwdarjs/2-10.%20The%20Tower%20of%20Forsaken%20Fortress.mp3"},
{type: "evenement", nom: "Forêt des Fées", music: "goamjkyk/1-11.%20The%20Forest%20of%20Outset%20Island.mp3"},
{type: "evenement", nom: "Infiltration dans la Forteresse Maudite", music: "dgzbhkbd/1-20.%20Forsaken%20Fortress%20Invasion%201.mp3"},
{type: "evenement", nom: "Jeu de l'envol", music: "zpahkdkr/1-51.%20Yacht%20Game.mp3"},
{type: "evenement", nom: "Kidnapping d'Arielle", music: "oxuhbkuv/1-15.%20Aryll%27s%20Kidnapping.mp3"},
{type: "evenement", nom: "Lever du soleil", music: "gyaevoiz/1-30.%20Dawn.mp3"},
{type: "evenement", nom: "Légende d'Hyrule", music: "zpbnkngv/1-03.%20The%20Legendary%20Hero.mp3"},
{type: "evenement", nom: "Malédiction de la Grande Mer", music: "xfkhjxjf/1-65.%20The%20Great%20Sea%20is%20Cursed.mp3"},
{type: "evenement", nom: "Retrouvailles avec Arielle", music: "aaaervcc/1-24.%20Reunion%20with%20Sister.mp3"},
{type: "evenement", nom: "Répétitions de Dumoria", music: "yahjzssk/1-64.%20Song%20of%20the%20New%20Year%27s%20Ceremony.mp3"},
{type: "evenement", nom: "Sauvetage de Tetra", music: "elqzabhh/1-14.%20Encounter%20with%20Tetra.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "aqahhspv/2-57.%20Staff%20Credits.mp3", start: 234},
{type: "evenement", nom: "Écran titre", music: "jmhahjxl/1-01.%20Title.mp3"},
{type: "evenement", nom: "Éveil de Dumoria", music: "anoeeklz/2-33.%20Makar%27s%20Awakening.mp3"},
{type: "evenement", nom: "Éveil de Médolie", music: "qnsawhuf/2-25.%20Medli%27s%20Awakening.mp3"},
{type: "evenement", nom: "Éveil de Zelda", music: "bjrfcuqw/2-16.%20Zelda%27s%20Awakening.mp3"},
{type: "lieu", nom: "Bois Défendus", music: "ydtlzpag/1-60.%20Forbidden%20Woods.mp3"},
{type: "lieu", nom: "Boutique de Potion", music: "avzouftc/1-29.%20Potion%20Shop.mp3"},
{type: "lieu", nom: "Boutique de Terry", music: "vxdzlihm/1-08.%20Beedle%27s%20Shop.mp3"},
{type: "lieu", nom: "Café-Bar", music: "kxhuasmg/1-05.%20Inside%20a%20House.mp3"},
{type: "lieu", nom: "Caverne du Dragon", music: "wanqnsaa/1-39.%20Dragon%20Roost%20Cavern.mp3"},
{type: "lieu", nom: "Château d'Hyrule", music: "lihljnmx/2-03.%20Hyrule%20Castle.mp3"},
{type: "lieu", nom: "Château de Ganon", music: "wlmdhagc/2-40.%20Ganon%27s%20Castle.mp3"},
{type: "lieu", nom: "Descente vers Hyrule", music: "nhuavbva/1-73.%20To%20Hyrule.mp3"},
{type: "lieu", nom: "Extérieur de l'Île aux Forêts", music: "uzntcgbl/1-56.%20Forest%20Haven.mp3"},
{type: "lieu", nom: "Fontaine des Fées", music: "rpahittn/2-20.%20Fairy%20Spring.mp3"},
{type: "lieu", nom: "Forteresse Maudite", music: "ejhlgzdt/1-22.%20Forsaken%20Fortress.mp3"},
{type: "lieu", nom: "Grande Mer", music: "zzwklarl/1-31.%20Ocean.mp3"},
{type: "lieu", nom: "Grotte", music: "zfcwzkav/1-66.%20Sacred%20Shrine.mp3"},
{type: "lieu", nom: "Intérieur de l'Île aux Forêts", music: "awfklyke/1-57.%20Inside%20Forest%20Haven.mp3"},
{type: "lieu", nom: "Intérieur du bateau pirate", music: "zwmservd/1-19.%20Inside%20the%20Pirate%20Ship.mp3"},
{type: "lieu", nom: "Maison d'Orco et Adhoc", music: "xsxjbfyz/1-06.%20Old%20Men%27s%20House.mp3"},
{type: "lieu", nom: "Mercantîle", music: "sxjetgbl/1-28.%20Windfall%20Island.mp3"},
{type: "lieu", nom: "Temple de la Terre", music: "qtutjors/2-27.%20Earth%20Temple.mp3"},
{type: "lieu", nom: "Temple du Vent", music: "emwwtfsz/2-35.%20Wind%20Temple.mp3"},
{type: "lieu", nom: "Tour des Dieux", music: "pbjtseth/1-69.%20Tower%20of%20the%20Gods.mp3"},
{type: "lieu", nom: "Île de l'Aurore", music: "hywnapvj/1-04.%20Outset%20Island.mp3"},
{type: "lieu", nom: "Île du Dragon", music: "zkazsqbk/1-38.%20Dragon%20Roost%20Island.mp3"},
{type: "melodie", nom: "Air du Marionnettiste", partition: "GMDM"},
{type: "melodie", nom: "Chant du Soleil", partition: "DGB"},
{type: "melodie", nom: "Hymne du Dieu de la Terre", partition: "BBMDGM"},
{type: "melodie", nom: "Hymne du Dieu du Vent", partition: "HHBDGD"},
{type: "melodie", nom: "Mélodie du Vent", partition: "HGD"},
{type: "melodie", nom: "Requiem de la Tornade", partition: "BDGH"},
{type: "personnage", nom: "Alter-Ganon forme Araignée", music: "tzpcptyk/2-50.%20Puppet%20Ganon%20%28Spider%20Mode%29.mp3"},
{type: "personnage", nom: "Alter-Ganon forme Marionnette", music: "gwrsqywm/2-48.%20Puppet%20Ganon%20%28Puppet%20Mode%29.mp3"},
{type: "personnage", nom: "Alter-Ganon forme Serpent", music: "gzghrnna/2-51.%20Puppet%20Ganon%20%28Snake%20Mode%29.mp3"},
{type: "personnage", nom: "Arielle", music: "weiadpqk/2-59.%20Aryll%27s%20Theme.mp3"},
{type: "personnage", nom: "Gayla", music: "odykckqb/2-37.%20Molgera.mp3"},
{type: "personnage", nom: "Gohma", music: "pixlpqhq/1-43.%20Gohma%20Battle%20First%20Half.mp3"},
{type: "personnage", nom: "Gordon", music: "memxcvsd/1-72.%20Gohdan.mp3"},
{type: "personnage", nom: "Jay-Harla", music: "vncweeif/2-29.%20Jalhalla.mp3"},
{type: "personnage", nom: "Karle Demos", music: "thdwydup/1-62.%20Kalle%20Demos.mp3"},
{type: "personnage", nom: "Roi Cuirasse", music: "dgwnapwo/2-12.%20Helmaroc%20King.mp3"},
{type: "personnage", nom: "Daphnes Nohansen Hyrule", music: "prowoeeh/2-15.%20Hyrule%20King%20Appears.mp3"},
{type: "personnage", nom: "Fado", music: "xedgsvbv/2-32.%20Sage%20Fado.mp3"},
{type: "personnage", nom: "Ganondorf", music: "eejimmxc/2-13.%20Ganondorf%20on%20Forsaken%20Fortress.mp3"},
{type: "personnage", nom: "Jabu", music: "czqgivde/1-67.%20Jabun.mp3"},
{type: "personnage", nom: "Laruto", music: "ackreybo/2-24.%20Sage%20Laruto.mp3"},
{type: "personnage", nom: "Mémé", music: "sdmarhjz/1-16.%20Grandma.mp3"},
{type: "personnage", nom: "Pirates", music: "rnnbtnlr/1-18.%20Pirates.mp3"},
{type: "personnage", nom: "Reine des Fées", music: "hyxpiwiz/2-21.%20The%20Fairy%20Queen.mp3"},
{type: "personnage", nom: "Zelda", music: "iclarlba/2-17.%20Princess%20Zelda%27s%20Theme.mp3"}
];

const baseUrl = 'https://nu.vgmtreasurechest.com/soundtracks/legend-of-zelda-takt-of-wind-original-sound-tracks/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_zelda_ww = {
    name: "Musiques de Zelda The Wind Waker",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_zelda_ww._musicList) {
            window.allQuizzes.musique_zelda_ww._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_zelda_ww._musicList,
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
