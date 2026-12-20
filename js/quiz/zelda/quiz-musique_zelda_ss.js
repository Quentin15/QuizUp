// https://downloads.khinsider.com/game-soundtracks/album/the-legend-of-zelda-skyward-sword-wii-gamerip-2011
const data = [
{type: "evenement", nom: "Adieu d'Impa", music: "ldjiripz/333.%20Happy%20Overture%20Theme.mp3"},
{type: "evenement", nom: "Adieu de Fay", music: "jsorqexa/332.%20Fi%27s%20Theme%20%28Piano%20Lament%29.mp3"},
{type: "evenement", nom: "Apparition de la Tour des cieux", music: "ywmvrvca/292.%20Sky%20Keep%20Appears.mp3"},
{type: "evenement", nom: "Arrivée de Hergo sur terre", music: "mthdupoy/147.%20Groose%20on%20the%20Surface.mp3"},
{type: "evenement", nom: "Attaque d'Impa par Ghirahim", music: "zjynwtdj/145.%20Zelda%20Escapes.mp3"},
{type: "evenement", nom: "Attaque de Pirsel par des Bokoblins", music: "prrhkesa/79.%20Bokoblin%20Assault.mp3"},
{type: "evenement", nom: "Atterrissage de l'Île de la Déesse sur terre", music: "qfcykgbm/301.%20Demise%20Is%20No%20More.mp3"},
{type: "evenement", nom: "Balade à Célestrier avec Zelda", music: "hsqafzjt/27.%20Link%20And%20His%20Loftwing.mp3"},
{type: "evenement", nom: "Cauchemard de Link", music: "zuylgbky/07.%20Link%27s%20Nightmare.mp3"},
{type: "evenement", nom: "Chant du Héros par Zelda", music: "ynsazuzq/12.%20Legendary%20Hero.mp3"},
{type: "evenement", nom: "Chevauchée céleste", music: "mhxrqfcu/37.%20Wing%20Ceremony.mp3"},
{type: "evenement", nom: "Chute de l'Île de la Déesse", music: "nplnejin/299.%20The%20Triforce%20Wish.mp3"},
{type: "evenement", nom: "Concert avec Tironne", music: "bmifziso/176.%20Harp%20Performance%20With%20Kina.mp3", start:13},
{type: "evenement", nom: "Contre Bela Darma", music: "qtvwwuig/126.%20Scaldera%2C%20Tentalus%20Battle.mp3"},
{type: "evenement", nom: "Contre Da Ihloma", music: "hoxxtbbe/205.%20Koloktos%20Battle%20%28Phase%202%29.mp3"},
{type: "evenement", nom: "Contre Ghirahim", music: "fxtceoje/98.%20First%20Ghirahim%20Battle%20%28Phase%202%29.mp3"},
{type: "evenement", nom: "Contre Le Banni", music: "wzfbsipx/159.%20Imprisoned%20Battle.mp3"},
{type: "evenement", nom: "Contre Moldgath", music: "qxphsrev/141.%20Moldarach.mp3"},
{type: "evenement", nom: "Contre Narisha", music: "gqjyoboo/267.%20Levias%20Battle.mp3"},
{type: "evenement", nom: "Contre Palaparas", music: "fhviewwt/268.%20Bilocyte%20Battle.mp3"},
{type: "evenement", nom: "Contre l'Avatar du Néant", music: "mkmhadry/326.%20Demise%20Battle%20%28Phase%202%29.mp3"},
{type: "evenement", nom: "Contre un Magmain", music: "gjabfvmx/120.%20Lizalfos%2C%20Magmanos%20Battle.mp3"},
{type: "evenement", nom: "Contre un Stalfos", music: "udhahhoy/94.%20Stalfos%20Battle%2C%20Moldarach%20Rematch%20%28Hiding%29.mp3"},
{type: "evenement", nom: "Contre une Baba Mojo", music: "rtvvtfvk/74.%20Battle%20%28Fight%29.mp3"},
{type: "evenement", nom: "Discussion avec Gaepora", music: "lhdwwsyq/45.%20Zelda%27s%20Missing.mp3"},
{type: "evenement", nom: "Discussion avec Impa", music: "czqebtpu/157.%20The%20Goddess%20Harp%20%28Variation%29.mp3"},
{type: "evenement", nom: "Défaite de l'Avatar du Néant", music: "ssjsnjgh/327.%20Demise%20Defeated.mp3"},
{type: "evenement", nom: "Défaite du Banni", music: "xxvmygki/162.%20Imprisoned%20Defeated.mp3"},
{type: "evenement", nom: "Entraînement à Célestrier", music: "dohwnxbm/29.%20Training%20Theme.mp3"},
{type: "evenement", nom: "Forêt de Firone inondée", music: "sjqdungp/270.%20Flooded%20Faron%20Woods.mp3"},
{type: "evenement", nom: "Fouille-Rubis", music: "toobrdra/132.%20Thrill%20Digger.mp3"},
{type: "evenement", nom: "Fuite des Zombokoblins", music: "rmkpqmnb/202.%20Ropeclimbing%20Chase.mp3"},
{type: "evenement", nom: "Fuite du Galion des sables", music: "pphpcrev/233.%20Under%20Attack.mp3"},
{type: "evenement", nom: "Infiltration du Voclan d'Ordinn", music: "kgxueogo/277.%20Sneak%20Theme.mp3"},
{type: "evenement", nom: "Légende de la Déesse", music: "zvdhzbil/02.%20Intro.mp3"},
{type: "evenement", nom: "Mini-jeu de l'Île Roulette", music: "obnlqyty/173.%20Skydive%20Mini-Game.mp3"},
{type: "evenement", nom: "Mini-jeu de l'Île aux Insectes", music: "mqsosxkj/174.%20Bug%20Heaven.mp3"},
{type: "evenement", nom: "Mini-jeu du tir à la citrouille", music: "mkonzgkg/175.%20Minigame%20Theme.mp3"},
{type: "evenement", nom: "Mini-jeu du wagonnet", music: "nmxbnmvq/222.%20Minecart%20Ride.mp3"},
{type: "evenement", nom: "Ouverture de la Porte du Temps", music: "tjqzzzza/257.%20Open%20Time%20Portal.mp3"},
{type: "evenement", nom: "Poursuite de la boule", music: "wukoqmoj/123.%20Rolling%20Boulder%20Theme.mp3"},
{type: "evenement", nom: "Recherche des Fironotes", music: "wyffkktq/273.%20Finding%20Tadtones.mp3"},
{type: "evenement", nom: "Remise du parachâle", music: "zbgcurzv/41.%20Zelda%27s%20Sailcloth.mp3"},
{type: "evenement", nom: "Rencontre avec Zelda", music: "unfnxajt/13.%20Meet%20Zelda.mp3"},
{type: "evenement", nom: "Ressuscitation de l'Avatar du Néant", music: "lzpbniew/310.%20The%20Imprisoned%20Sucks%20Zelda%27s%20Life%20Force.mp3"},
{type: "evenement", nom: "Récupération de la Flamme sacrée", music: "rwiabhfe/206.%20Goddess%20Flame.mp3"},
{type: "evenement", nom: "Réveil du Banni", music: "elsgbnlr/42.%20Danger.mp3"},
{type: "evenement", nom: "Saut depuis la Statue de la Déesse", music: "vdbxkgdu/166.%20Link%27s%20Destiny.mp3"},
{type: "evenement", nom: "Sauvetage de Link par Zelda", music: "dmbtqyty/14.%20Link%27s%20Awful%20Fall.mp3"},
{type: "evenement", nom: "Traduction de Fay", music: "izytzoyb/104.%20Goddess%20Mission.mp3"},
{type: "evenement", nom: "Tranche-Bambou", music: "zmjldhco/108.%20Bamboo%20Cutting%20Mini-Game.mp3"},
{type: "evenement", nom: "Victoire de la chevauchée céleste", music: "qnvpjdqr/38.%20Wing%20Ceremony%20Victory.mp3"},
{type: "evenement", nom: "Voyage dans le temps", music: "vxaiovkq/259.%20Going%20Through%20The%20Time%20Portal.mp3"},
{type: "evenement", nom: "Écran des crédits", music: "lgxrttnf/335.%20Staff%20Roll.mp3"},
{type: "evenement", nom: "Écran du choix de sauvegarde", music: "hcrzzzxo/03.%20File%20Select.mp3"},
{type: "lieu", nom: "Ciel", music: "rvbwcwzk/30.%20Skyfield.mp3"},
{type: "lieu", nom: "Célesbourg", music: "qwknicmc/10.%20Skyloft.mp3"},
{type: "lieu", nom: "Dans le Grand Arbre", music: "aeuluqub/189.%20Inside%20the%20Great%20Tree.mp3"},
{type: "lieu", nom: "Désert de Lanelle", music: "wgrotcig/136.%20Lanayru%20Mine%2C%20Lanayru%20Desert%2C%20Lanayru%20Gorge.mp3"},
{type: "lieu", nom: "Extérieur de l'Île aux Chants", music: "krbhgjck/58.%20Goddess%20Shrine.mp3"},
{type: "lieu", nom: "Forêt de Firone", music: "avapwqpc/78.%20Faron%20Woods.mp3"},
{type: "lieu", nom: "Galion des sables", music: "hxrslcep/230.%20Sandship%20%28Exterior%29.mp3"},
{type: "lieu", nom: "Grand sanctuaire ancien", music: "dbwcxhsr/245.%20Fire%20Sanctuary.mp3"},
{type: "lieu", nom: "Grande caverne antique", music: "qxsuwald/199.%20Ancient%20Cistern.mp3"},
{type: "lieu", nom: "Grotte de la Cascade", music: "skyljmkm/23.%20Waterfall%20Cave%2C%20Lanayru%20Cave.mp3"},
{type: "lieu", nom: "Grotte du Volcan d'Ordinn", music: "muoklwcw/114.%20Eldin%20Volcano%20Cave.mp3"},
{type: "lieu", nom: "Intérieur de l'Île aux Bambous", music: "dgvicptv/107.%20Bamboo%20Isle.mp3"},
{type: "lieu", nom: "Intérieur de l'Île aux Chants", music: "jkwfjewv/57.%20Water%20Spring.mp3"},
{type: "lieu", nom: "Intérieur de la Citrouille Perchée", music: "qyxqkerv/106.%20Lumpy%20Pumpkin.mp3"},
{type: "lieu", nom: "Intérieur du Repaire pirate", music: "oocsilhd/224.%20Pirates%20Stronghold%20%28Interior%29.mp3"},
{type: "lieu", nom: "Lac Faroria", music: "aeulvumb/191.%20Lake%20Floria.mp3"},
{type: "lieu", nom: "Maison de Pavelle", music: "ighsrgef/68.%20Inside%20House.mp3"},
{type: "lieu", nom: "Maison du capitaine", music: "gmqstqvf/215.%20Lanayru%20Harbor%2C%20Skipper%27s%20Retreat%2C%20Shipyard.mp3"},
{type: "lieu", nom: "Marché couvert", music: "kvanpllu/61.%20Bazaar.mp3"},
{type: "lieu", nom: "Mer de sable de Lanelle", music: "ypdwamgw/217.%20Lanayru%20Sand%20Sea.mp3"},
{type: "lieu", nom: "Psysalis de Din", music: "ojdpobqy/240.%20Eldin%20Volcano%20Silent%20Realm.mp3"},
{type: "lieu", nom: "Psysalis de Farore", music: "dfodzmlv/181.%20Faron%20Wood%20Silent%20Realm.mp3"},
{type: "lieu", nom: "Psysalis de Nayru", music: "oqpagiux/214.%20Lanayru%20Desert%20Silent%20Realm.mp3"},
{type: "lieu", nom: "Psysalis de la Déesse", music: "gwoedgwn/290.%20Skyloft%20Silent%20Realm.mp3"},
{type: "lieu", nom: "Raffinerie de Lanelle", music: "xnunddhc/138.%20Lanayru%20Mining%20Facility.mp3"},
{type: "lieu", nom: "Sommet du volcan", music: "xpjaysut/241.%20Volcano%20Summit.mp3"},
{type: "lieu", nom: "Temple d'Hylia", music: "yljmiggl/262.%20Temple%20of%20Hylia.mp3"},
{type: "lieu", nom: "Temple de la Contemplation", music: "mddjjrhn/92.%20Skyview%20Temple%20%28Variation%201%29.mp3"},
{type: "lieu", nom: "Temple de la Terre", music: "wmydygll/118.%20Earth%20Temple.mp3"},
{type: "lieu", nom: "Temple du sceau", music: "gwoeizyt/77.%20Sealed%20Temple.mp3"},
{type: "lieu", nom: "Tour des cieux", music: "wfoeehwp/294.%20Sky%20Keep.mp3"},
{type: "lieu", nom: "Vallon du sceau", music: "difzkzrk/72.%20Sealed%20Grounds.mp3"},
{type: "lieu", nom: "Volcan d'Ordinn", music: "kauyituq/112.%20Eldin%20Volcano.mp3"},
{type: "lieu", nom: "École de Chevalerie", music: "owtdltng/08.%20Knight%20Academy%20Theme.mp3"},
{type: "lieu", nom: "Île Roulette", music: "lzpcseuk/105.%20Island%20in%20the%20Sky.mp3"},
{type: "melodie", nom: "Chant d'Ordinn", music: "jgedcenb/281.%20Song%20of%20the%20Hero%20Part%202.mp3"},
{type: "melodie", nom: "Chant de Firone", music: "dihlhcse/275.%20Song%20of%20the%20Hero%20Part%201.mp3"},
{type: "melodie", nom: "Chant de Lanelle", music: "vydxbrcn/282.%20Song%20of%20the%20Hero%20Part%203.mp3"},
{type: "melodie", nom: "Chant de Narisha", music: "hwknicnh/283.%20Song%20of%20the%20Hero%20Part%204.mp3"},
{type: "melodie", nom: "Chant de la Déesse", music: "tfuhdupn/168.%20Unlock%20Thunderhead.mp3"},
{type: "melodie", nom: "Chant du Héros", music: "teqrkbcj/286.%20Learn%20Song%20of%20the%20Hero.mp3"},
{type: "melodie", nom: "Courage de Farore", music: "trfbptbb/171.%20Get%20Farore%27s%20Courage.mp3"},
{type: "melodie", nom: "Force de Din", music: "fugvlsev/236.%20Get%20Din%27s%20Power.mp3"},
{type: "melodie", nom: "Sagesse de Nayru", music: "tdltkutl/210.%20Get%20Nayru%27s%20Wisdom.mp3"},
{type: "melodie", nom: "Thème principal", music: "eehafzgi/04.%20Main%20Theme.mp3"},
{type: "personnage", nom: "Arpignon", music: "fmrbetep/65.%20Bazaar%20%28Gear%20Shop%29.mp3"},
{type: "personnage", nom: "Aurélio", music: "mpobpwlq/247.%20Guld%27s%20Theme.mp3"},
{type: "personnage", nom: "DL-301 R Récupix", music: "pqisnpke/167.%20Scrapper%27s%20Theme.mp3"},
{type: "personnage", nom: "Dorco", music: "pwqpcpud/67.%20Bazaar%20%28Scrap%20Shop%29.mp3"},
{type: "personnage", nom: "Dragon", music: "lsfxxxrs/197.%20Dragon%20Theme.mp3"},
{type: "personnage", nom: "Fay", music: "zzbhgkij/48.%20Fi%27s%20Theme.mp3"},
{type: "personnage", nom: "Gardien", music: "ywpgpgkg/185.%20Silent%20Realm%20Guardians.mp3"},
{type: "personnage", nom: "Ghirahim", music: "bmemuoln/95.%20Ghirahim%27s%20Theme.mp3"},
{type: "personnage", nom: "Hergo", music: "luqucavd/17.%20Meet%20Groose.mp3"},
{type: "personnage", nom: "Manda et Darin", music: "pcrdokhf/64.%20Bazaar%20%28Potion%20Shop%29.mp3"},
{type: "personnage", nom: "Mogmas", music: "ytwehvgw/113.%20Mogma%27s%20Theme.mp3"},
{type: "personnage", nom: "Morcego", music: "mkooeekl/110.%20Good%20Batreaux.mp3"},
{type: "personnage", nom: "Pavelle", music: "kijxkhea/66.%20Bazaar%20%28Item%20Check%29.mp3"},
{type: "personnage", nom: "Petronus", music: "qvhwmtlw/62.%20Bazaar%20%28Fortune%20Teller%29.mp3"},
{type: "personnage", nom: "Radigum", music: "sgdyiwfo/130.%20Meet%20Tubert.mp3"},
{type: "personnage", nom: "Terry", music: "ylihntcj/111.%20Beedle%27s%20Shop.mp3"},
{type: "personnage", nom: "Tikwis", music: "lktlymmy/82.%20The%20Scared%20Kikwi.mp3"},
{type: "personnage", nom: "Zelda", music: "egtbawic/264.%20Zelda%27s%20Theme.mp3"}
];

const baseUrl = 'https://lambda.vgmtreasurechest.com/soundtracks/the-legend-of-zelda-skyward-sword-wii-gamerip-2011/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_zelda_ss = {
    name: "Musiques de Zelda Skyward Sword",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_zelda_ss._musicList) {
            window.allQuizzes.musique_zelda_ss._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_zelda_ss._musicList,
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
