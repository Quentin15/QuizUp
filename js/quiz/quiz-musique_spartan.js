const data = [
    {nom: "Écran titre", title: "Spartan Total Warrior"},
    {nom: "Discours du roi Léonidas aux spartiates", title: "The Storm Breaks"},
    {nom: "Discours de Crassus aux romains", title: "Battle in the Shade"},
    {nom: "Destruction des trois tours romaines", title: "Battle Drums"},
    {nom: "Acquisition du Bouclier de Méduse", title: "Confidence"},
    {nom: "En suivant Castor et Pollux", title: "Kill Switch"},
    {nom: "En suivant le roi Léonidas", title: "Epic Sting"},
    {nom: "Combat avec le roi Léonidas", title: "Don't Mess With Leo"},
    {nom: "Retrouvailles avec Séjan", title: "Nervous"},
    {nom: "Contre le Minotaure", title: "Talos"},
    {nom: "Sauvetage des prisonniers à Athènes", title: "Infiltration"},
    //{nom: "", title: "Contamination"},
    {nom: "Retrouvailles avec Castor et Pollux après le champ de bataille", title: "Impending Doom"},
    {nom: "Contre Crassus", title: "Death 'n Destruction"},
    {nom: "Discussion avec Castor et Pollux après la mort de Crassus", title: "A Spartan Welcome"},
    {nom: "Arrivée aux Bad-lands", title: "Ambush"},
    {nom: "Ambuscade des Barbares", title: "Badlands"},
    //{nom: "", title: "Barbie Tension"},
    {nom: "Préparations avant la première rencontre avec Beowulf", title: "Barbarians"},
    {nom: "Protection des villageois face aux Barbares", title: "Breakclimber"},
    {nom: "Première rencontre avec un Gigante", title: "Gigantes Jig"},
    {nom: "Contre un Gigante", title: "Five and Alive"},
    {nom: "Discours d'Électre aux villageois", title: "The Wild Bunch"},
    {nom: "Première rencontre avec Beowulf ", title: "Come at me Beo"},
    //{nom: "", title: "Spassmass"},
    {nom: "Contre les Berserkers", title: "Immenant"},
    {nom: "Protection des silos à grains", title: "Blasted Glass"},
    {nom: "Seconde rencontre avec Beowulf", title: "Death Biter"},
    //{nom: "", title: "Beerwolf"},
    {nom: "Célébration des villageois", title: "Happy Villiage People"},
    {nom: "Libération des cellules dans les égouts", title: "Heavy Clouds"},
    {nom: "Destruction des cibles de Troye", title: "Rendezvous"}, // Cibles Troyes
    {nom: "Dialogue entre Tibère et Séjan", title: "Bring Me His Head"},
    {nom: "Rencontre avec Archimède", title: "Athen's Freedom"},
    //{nom: "Arrivée au manoir", title: "The Eye of Apollo"},
    {nom: "Escorte d'Archimède", title: "Archie's Gonna Die"},
    {nom: "Diversion des Sœurs de la résistance", title: "Bar Music"},
    {nom: "Discussion avec Koinos", title: "Koinos"},
    {nom: "Arrivée d'Archimèdes au refuge", title: "The Praetorian"},
    {nom: "Contre l'Hydre", title: "Hydra Part II"},
    {nom: "Discussion avec Castor et Archimède avant les exécutions", title: "Acrisius"}, // Avec l'espion ou Castor Archimède
    {nom: "Arrivée au manoir", title: "Sejanus"},
    {nom: "Contre Ladon", title: "Ladon"},
    {nom: "Première rencontre avec Ladon", title: "The Crystal Towers"},
    {nom: "Mort de Pollux", title: "Pollux"},
    {nom: "Arrivée aux Portes de Saturne", title: "The Gates of Saturn"},
    {nom: "Infiltration des Portes de Saturne", title: "Military Funk"},
    //{nom: "", title: "Super Sapper Man"},
    {nom: "Mort de Séjan", title: "Sejanus is Dead"},
    {nom: "Arrivée au Colisée", title: "The Coliseum"},
    {nom: "Sauvetage d'Électre au Colisée", title: "Save Electra"},
    {nom: "Contre Arès", title: "Ares"},
    //{nom: "", title: "Undead Ballet"},
    {nom: "Cinématique d'introduction", title: "The Warrior"}
];

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.musique_spartan = {
    name: "Musiques de Spartan Total Warrior",
    async generateQuizQuestions() {
        if (!window.allQuizzes.musique_spartan._musicList) {
            window.allQuizzes.musique_spartan._musicList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.musique_spartan._musicList,
            {
                getQuestion: () => "À quelle occasion peut-on entendre cette musique ?",
                getCorrectAnswer: item => item.nom,
                getWrongPool: list => list.map(i => i.nom),
                getMusic: item => `sounds/Jeux/Spartan Total Warrior/${item.title}.opus`
            }
        );
    }
};