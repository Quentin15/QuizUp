const data = [
{numeroAtomique:"1",elementLabel:"hydrogène",symbol:"H"},
{numeroAtomique:"2",elementLabel:"hélium",symbol:"He"},
{numeroAtomique:"3",elementLabel:"lithium",symbol:"Li"},
{numeroAtomique:"4",elementLabel:"béryllium",symbol:"Be"},
{numeroAtomique:"5",elementLabel:"bore",symbol:"B"},
{numeroAtomique:"6",elementLabel:"carbone",symbol:"C"},
{numeroAtomique:"7",elementLabel:"azote",symbol:"N"},
{numeroAtomique:"8",elementLabel:"oxygène",symbol:"O"},
{numeroAtomique:"9",elementLabel:"fluor",symbol:"F"},
{numeroAtomique:"10",elementLabel:"néon",symbol:"Ne"},
{numeroAtomique:"11",elementLabel:"sodium",symbol:"Na"},
{numeroAtomique:"12",elementLabel:"magnésium",symbol:"Mg"},
{numeroAtomique:"13",elementLabel:"aluminium",symbol:"Al"},
{numeroAtomique:"14",elementLabel:"silicium",symbol:"Si"},
{numeroAtomique:"15",elementLabel:"phosphore",symbol:"P"},
{numeroAtomique:"16",elementLabel:"soufre",symbol:"S"},
{numeroAtomique:"17",elementLabel:"chlore",symbol:"Cl"},
{numeroAtomique:"18",elementLabel:"argon",symbol:"Ar"},
{numeroAtomique:"19",elementLabel:"potassium",symbol:"K"},
{numeroAtomique:"20",elementLabel:"calcium",symbol:"Ca"},
{numeroAtomique:"21",elementLabel:"scandium",symbol:"Sc"},
{numeroAtomique:"22",elementLabel:"titane",symbol:"Ti"},
{numeroAtomique:"23",elementLabel:"vanadium",symbol:"V"},
{numeroAtomique:"24",elementLabel:"chrome",symbol:"Cr"},
{numeroAtomique:"25",elementLabel:"manganèse",symbol:"Mn"},
{numeroAtomique:"26",elementLabel:"fer",symbol:"Fe"},
{numeroAtomique:"27",elementLabel:"cobalt",symbol:"Co"},
{numeroAtomique:"28",elementLabel:"nickel",symbol:"Ni"},
{numeroAtomique:"29",elementLabel:"cuivre",symbol:"Cu"},
{numeroAtomique:"30",elementLabel:"zinc",symbol:"Zn"},
{numeroAtomique:"31",elementLabel:"gallium",symbol:"Ga"},
{numeroAtomique:"32",elementLabel:"germanium",symbol:"Ge"},
{numeroAtomique:"33",elementLabel:"arsenic",symbol:"As"},
{numeroAtomique:"34",elementLabel:"sélénium",symbol:"Se"},
{numeroAtomique:"35",elementLabel:"brome",symbol:"Br"},
{numeroAtomique:"36",elementLabel:"krypton",symbol:"Kr"},
{numeroAtomique:"37",elementLabel:"rubidium",symbol:"Rb"},
{numeroAtomique:"38",elementLabel:"strontium",symbol:"Sr"},
{numeroAtomique:"39",elementLabel:"yttrium",symbol:"Y"},
{numeroAtomique:"40",elementLabel:"zirconium",symbol:"Zr"},
{numeroAtomique:"41",elementLabel:"niobium",symbol:"Nb"},
{numeroAtomique:"42",elementLabel:"molybdène",symbol:"Mo"},
{numeroAtomique:"43",elementLabel:"technétium",symbol:"Tc"},
{numeroAtomique:"44",elementLabel:"ruthénium",symbol:"Ru"},
{numeroAtomique:"45",elementLabel:"rhodium",symbol:"Rh"},
{numeroAtomique:"46",elementLabel:"palladium",symbol:"Pd"},
{numeroAtomique:"47",elementLabel:"argent",symbol:"Ag"},
{numeroAtomique:"48",elementLabel:"cadmium",symbol:"Cd"},
{numeroAtomique:"49",elementLabel:"indium",symbol:"In"},
{numeroAtomique:"50",elementLabel:"étain",symbol:"Sn"},
{numeroAtomique:"51",elementLabel:"antimoine",symbol:"Sb"},
{numeroAtomique:"52",elementLabel:"tellure",symbol:"Te"},
{numeroAtomique:"53",elementLabel:"iode",symbol:"I"},
{numeroAtomique:"54",elementLabel:"xénon",symbol:"Xe"},
{numeroAtomique:"55",elementLabel:"césium",symbol:"Cs"},
{numeroAtomique:"56",elementLabel:"baryum",symbol:"Ba"},
{numeroAtomique:"57",elementLabel:"lanthane",symbol:"La"},
{numeroAtomique:"58",elementLabel:"cérium",symbol:"Ce"},
{numeroAtomique:"59",elementLabel:"praséodyme",symbol:"Pr"},
{numeroAtomique:"60",elementLabel:"néodyme",symbol:"Nd"},
{numeroAtomique:"61",elementLabel:"prométhéum",symbol:"Pm"},
{numeroAtomique:"62",elementLabel:"samarium",symbol:"Sm"},
{numeroAtomique:"63",elementLabel:"europium",symbol:"Eu"},
{numeroAtomique:"64",elementLabel:"gadolinium",symbol:"Gd"},
{numeroAtomique:"65",elementLabel:"terbium",symbol:"Tb"},
{numeroAtomique:"66",elementLabel:"dysprosium",symbol:"Dy"},
{numeroAtomique:"67",elementLabel:"holmium",symbol:"Ho"},
{numeroAtomique:"68",elementLabel:"erbium",symbol:"Er"},
{numeroAtomique:"69",elementLabel:"thulium",symbol:"Tm"},
{numeroAtomique:"70",elementLabel:"ytterbium",symbol:"Yb"},
{numeroAtomique:"71",elementLabel:"lutécium",symbol:"Lu"},
{numeroAtomique:"72",elementLabel:"hafnium",symbol:"Hf"},
{numeroAtomique:"73",elementLabel:"tantale",symbol:"Ta"},
{numeroAtomique:"74",elementLabel:"tungstène",symbol:"W"},
{numeroAtomique:"75",elementLabel:"rhénium",symbol:"Re"},
{numeroAtomique:"76",elementLabel:"osmium",symbol:"Os"},
{numeroAtomique:"77",elementLabel:"iridium",symbol:"Ir"},
{numeroAtomique:"78",elementLabel:"platine",symbol:"Pt"},
{numeroAtomique:"79",elementLabel:"or",symbol:"Au"},
{numeroAtomique:"80",elementLabel:"mercure",symbol:"Hg"},
{numeroAtomique:"81",elementLabel:"thallium",symbol:"Tl"},
{numeroAtomique:"82",elementLabel:"plomb",symbol:"Pb"},
{numeroAtomique:"83",elementLabel:"bismuth",symbol:"Bi"},
{numeroAtomique:"84",elementLabel:"polonium",symbol:"Po"},
{numeroAtomique:"85",elementLabel:"astate",symbol:"At"},
{numeroAtomique:"86",elementLabel:"radon",symbol:"Rn"},
{numeroAtomique:"87",elementLabel:"francium",symbol:"Fr"},
{numeroAtomique:"88",elementLabel:"radium",symbol:"Ra"},
{numeroAtomique:"89",elementLabel:"actinium",symbol:"Ac"},
{numeroAtomique:"90",elementLabel:"thorium",symbol:"Th"},
{numeroAtomique:"91",elementLabel:"protactinium",symbol:"Pa"},
{numeroAtomique:"92",elementLabel:"uranium",symbol:"U"},
{numeroAtomique:"93",elementLabel:"neptunium",symbol:"Np"},
{numeroAtomique:"94",elementLabel:"plutonium",symbol:"Pu"},
{numeroAtomique:"95",elementLabel:"américium",symbol:"Am"},
{numeroAtomique:"96",elementLabel:"curium",symbol:"Cm"},
{numeroAtomique:"97",elementLabel:"berkélium",symbol:"Bk"},
{numeroAtomique:"98",elementLabel:"californium",symbol:"Cf"},
{numeroAtomique:"99",elementLabel:"einsteinium",symbol:"Es"},
{numeroAtomique:"100",elementLabel:"fermium",symbol:"Fm"},
{numeroAtomique:"101",elementLabel:"mendélévium",symbol:"Md"},
{numeroAtomique:"102",elementLabel:"nobélium",symbol:"No"},
{numeroAtomique:"103",elementLabel:"lawrencium",symbol:"Lr"},
{numeroAtomique:"104",elementLabel:"rutherfordium",symbol:"Rf"},
{numeroAtomique:"105",elementLabel:"dubnium",symbol:"Db"},
{numeroAtomique:"106",elementLabel:"seaborgium",symbol:"Sg"},
{numeroAtomique:"107",elementLabel:"bohrium",symbol:"Bh"},
{numeroAtomique:"108",elementLabel:"hassium",symbol:"Hs"},
{numeroAtomique:"109",elementLabel:"meitnérium",symbol:"Mt"},
{numeroAtomique:"110",elementLabel:"darmstadtium",symbol:"Ds"},
{numeroAtomique:"111",elementLabel:"roentgenium",symbol:"Rg"},
{numeroAtomique:"112",elementLabel:"copernicium",symbol:"Cn"},
{numeroAtomique:"113",elementLabel:"nihonium",symbol:"Nh"},
{numeroAtomique:"114",elementLabel:"flérovium",symbol:"Fl"},
{numeroAtomique:"115",elementLabel:"moscovium",symbol:"Mc"},
{numeroAtomique:"116",elementLabel:"livermorium",symbol:"Lv"},
{numeroAtomique:"117",elementLabel:"tennesse",symbol:"Ts"},
{numeroAtomique:"118",elementLabel:"oganesson",symbol:"Og"}
];



window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.tableau_periodique = {
    name: "Tableau périodique des éléments",
    async generateQuizQuestions() {
        // On charge la liste une seule fois
        if (!window.allQuizzes.tableau_periodique._elementList) {
            window.allQuizzes.tableau_periodique._elementList = data;
        }
        // On génère un tableau de questions avec un mode aléatoire pour chaque élément
        const quizQuestionsData = window.allQuizzes.tableau_periodique._elementList.map(e => {
            const _mode = Math.random() < 0.5 ? 'nom' : 'symbole';
            return { ...e, _mode };
        });
        window.quizQuestions = generateQuiz(
            quizQuestionsData,
            {
                getQuestion: e =>
                    e._mode === 'nom'
                        ? `Quel est le symbole chimique de l’élément <b>${capitalizeFirst(e.elementLabel)}</b> ?`
                        : `Quel est le nom de l’élément de symbole <b>${e.symbol}</b> ?`,
                getCorrectAnswer: e => e._mode === 'nom' ? e.symbol : capitalizeFirst(e.elementLabel),
                getWrongPool: (list, e) =>
                    e._mode === 'nom'
                        ? list.map(x => x.symbol)
                        : list.map(x => capitalizeFirst(x.elementLabel))
            }
        );
    }
};

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

