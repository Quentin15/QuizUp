const data = [
    { nom: "Captain Falcon", image: "2/25/CFALCON.png", nomV: "Blue Falcon", imageV: "d/dc/Massive_Blue_Falcon.png" },
    { nom: "Dr. Stewart", image: "3/33/Stewarthq.png", nomV: "Golden Fox", imageV: "2/27/Golden-fox.jpg" },
    { nom: "Pico", image: "e/eb/Picohd.png", nomV: "Wild Goose", imageV: "b/bd/Wild_goose.jpg" },
    { nom: "Samurai Goroh", image: "6/64/Gorohq.png", nomV: "Fire Stingray", imageV: "4/4b/Fire_stingray.jpg" },
    { nom: "Jody Summer", image: "7/70/JodyHD.png", nomV: "White Cat", imageV: "4/44/White_cat.jpg" },
    { nom: "Mighty Gazelle", image: "1/16/Gazellehq.png", nomV: "Red Gazelle", imageV: "4/4b/Red-gazelle.jpg" },
    { nom: "Baba", image: "3/3b/BABAPNG.png", nomV: "Iron Tiger", imageV: "3/3e/Iron_tiger.jpg" },
    { nom: "Octoman", image: "2/26/Octo2HD.png", nomV: "Deep Claw", imageV: "6/6d/Deep_claw.jpg" },
    { nom: "Dr. Clash", image: "b/b7/DrClash.png", nomV: "Crazy Bear", imageV: "1/1a/Crazy_bear.jpg" },
    { nom: "Mr. EAD", image: "2/29/Eadhq.png", nomV: "Great Star", imageV: "f/f6/Great_star.jpg" },
    { nom: "Bio Rex", image: "a/a3/BIOPNG.png", nomV: "Big Fang", imageV: "8/84/Big_fang.jpg" },
    { nom: "Billy", image: "c/c5/BILLYPNG.png", nomV: "Mad Wolf", imageV: "0/00/Mad_wolf.jpg" },
    { nom: "Silver Neelsen", image: "3/3a/SilverHQ.png", nomV: "Night Thunder", imageV: "2/29/Night-thunder.jpg" },
    { nom: "Gomar & Shioh", image: "9/96/GomarHD.png", nomV: "Twin Noritta", imageV: "e/eb/Twin_noritta.jpg" },
    { nom: "John Tanaka", image: "0/0d/TanakaHD.png", nomV: "Wonder Wasp", imageV: "9/96/Wonder_wasp.jpg" },
    { nom: "Mrs. Arrow", image: "9/9b/MsArrowpng.png", nomV: "Queen Meteor", imageV: "c/c5/Queen_meteor.jpg" },
    { nom: "Blood Falcon", image: "d/d7/BLOODFCNPNG.png", nomV: "Blood Hawk", imageV: "3/31/Blood_hawk.jpg" },
    { nom: "Jack Levin", image: "b/bd/JackHD.png", nomV: "Astro Robin", imageV: "b/ba/Astro_robin.jpg" },
    { nom: "James McCloud", image: "b/b4/JamesHD.png", nomV: "Little Wyvern", imageV: "2/21/Little-wyvern.jpg" },
    { nom: "Zoda", image: "f/fa/ZodaHQ.png", nomV: "Death Anchor", imageV: "b/bf/Death-anchor.jpg" },
    { nom: "Michael Chain", image: "0/0a/MichaelHD.png", nomV: "Wild Boar", imageV: "8/8b/Wild_boar.jpg" },
    { nom: "Super Arrow", image: "3/35/ArrowHD.png", nomV: "King Meteor", imageV: "7/78/King_meteor.jpg" },
    { nom: "Kate Alen", image: "0/02/KateHD.png", nomV: "Super Piranha", imageV: "e/e8/Super-piranha.jpg" },
    { nom: "Roger Buster", image: "8/88/BusterHQ.png", nomV: "Mighty Hurricane", imageV: "7/73/Mighty_Hurricane.jpg" },
    { nom: "Leon", image: "2/20/LeonHD.png", nomV: "Space Angler", imageV: "7/71/Space_angler.jpg" },
    { nom: "Draq", image: "0/05/Draqhd.png", nomV: "Mighty Typhoon", imageV: "7/75/Mighty_typhoon.jpg" },
    { nom: "Beastman", image: "9/97/Beastpng.png", nomV: "Hyper Speeder", imageV: "1/16/Hyper_speeder.jpg" },
    { nom: "Antonio Guster", image: "f/f6/Antoniopng.png", nomV: "Green Panther", imageV: "c/c3/Green_panther.jpg" },
    { nom: "Black Shadow", image: "e/eb/BLACKSPNG.png", nomV: "Black Bull", imageV: "4/4b/Black_bull.jpg" },
    { nom: "The Skull", image: "2/28/SkullHQ.png", nomV: "Sonic Phantom", imageV: "e/e9/F-Zero_X_The_Skull_Sonic_Phantom_manual_artwork_%28No_Skull%29.png" },
    { circuit: "Mute City", image: "X_Minimap_Mute_City_Figure_Eight.webp" },
    { circuit: "Silence", image: "X_Minimap_Silence_High_Speed.webp" },
    { circuit: "Sand Ocean", image: "X_Minimap_Sand_Ocean_Pipe.webp" },
    { circuit: "Devil's Forest", image: "X_Minimap_Devil's_Forest_Corkscrew.webp" },
    { circuit: "Big Blue", image: "X_Minimap_Big_Blue_Cylinder.webp" },
    { circuit: "Port Town", image: "X_Minimap_Port_Town_High_Jump.webp" },
    { circuit: "Sector α", image: "X_Minimap_Sector_α_Inverted_Loop.webp" },
    { circuit: "Red Canyon", image: "X_Minimap_Red_Canyon_Multi_Jump.webp" },
    { circuit: "Devil's Forest 2", image: "X_Minimap_Devil's_Forest_2_Up_and_Down.webp" },
    { circuit: "Mute City 2", image: "X_Minimap_Mute_City_2_Technique.webp" },
    { circuit: "Big Blue 2", image: "X_Minimap_Big_Blue_2_Quick_Turn.webp" },
    { circuit: "White Land", image: "X_Minimap_White_Land_Dangerous_Steps.webp" },
    { circuit: "Fire Field", image: "X_Minimap_Fire_Field_Zig-Zag_Jump.webp" },
    { circuit: "Silence 2", image: "X_Minimap_Silence_2_Wavy_Road.webp" },
    { circuit: "Sector β", image: "X_Minimap_Sector_β_Double_Somersault.webp" },
    { circuit: "Red Canyon 2", image: "X_Minimap_Red_Canyon_2_Slim_Line.webp" },
    { circuit: "White Land 2", image: "X_Minimap_White_Land_2_Half_Pipe.webp" },
    { circuit: "Mute City 3", image: "X_Minimap_Mute_City_3_Jumps_of_Doom.webp" },
    { circuit: "Rainbow Road", image: "X_Minimap_Rainbow_Road_Psychedelic_Experience.webp" },
    { circuit: "Devil's Forest 3", image: "X_Minimap_Devil's_Forest_3_Mirror_Road.webp" },
    { circuit: "Space Plant", image: "X_Minimap_Space_Plant_Cylinder_&_High_Jump.webp" },
    { circuit: "Sand Ocean 2", image: "X_Minimap_Sand_Ocean_2_Wave_Panic.webp" },
    { circuit: "Port Town 2", image: "X_Minimap_Port_Town_2_Snake_Road.webp" },
    { circuit: "Big Hand", image: "X_Minimap_Big_Hand_Deadly_Curves.webp" },
    { question: "Quel circuit apparaît dans un jeu Mario Kart ?", correct:"Rainbow Road", target:"circuit"},
    { question : "Combien de véhicules sont disponibles au total ?", correct:30 , wrongs:generateUniqueArrayWithCorrect(4, 30, 20, 28, 2)},
    { question: "Quelle coupe propose des circuits aléatoirs ?", correct: "X Cup", wrongs:getRandomWrongAnswers(["Jocker Cup","King Cup","Queen Cup","Jack Cup"], "X Cup", 4)},
    { question: "Combien de circuits sont disponibles au total (hors X Cup)", correct: 24, wrongs:generateUniqueArrayWithCorrect(4, 24, 20, 30, 2)},
    { question: "Quelle vitesse maximale peut être atteinte (en km/h) ?", correct: 3000, wrongs:generateUniqueArrayWithCorrect(4, 3000, 2500, 3500, 100)},
    { question: "Combien de tour comporte chaque course ?", correct: 3, wrongs:generateUniqueArrayWithCorrect(4, 3, 2, 5, 1)},
    { question: "Qui est une référence à Mario ?", correct:"Dr. EAD", target:"nom"},
    { question: "Sur quelle console le jeu est-il sorti pour la première fois ?", correct:"Nintendo 64", wrongs:getRandomWrongAnswers(["Nintendo GameCube", "Nintendo DS", "NES", "Game Boy Advance","Nintendo Switch","Nintendo Wii", "Nintendo Wii U", "Nintendo 64", 4])}
];

const baseUrl = "https://static.wikia.nocookie.net/fzero/images/";

window.allQuizzes = window.allQuizzes || {};

window.allQuizzes.f_zero_x = {
  name: "Quiz F-Zero X",

  async generateQuizQuestions() {
    if (!this._personnageList) {
      this._personnageList = data;
    }
    const personnages = this._personnageList;

    // Définition des types de questions avec leur condition d'application
    const questionTypes = [
      {
        applies: p => p.nomV !== undefined,
        getQuestion: () => "Qui est-ce ?",
        getCorrectAnswer: p => p.nom,
        getWrongPool: (list, p) => list.filter(x => x !== p).map(x => x.nom),
        getImage: p => `${baseUrl}${p.image}`
      },
      {
        applies: p => p.nomV !== undefined,
        getQuestion: () => "Quel est le nom de ce véhicule ?",
        getCorrectAnswer: p => p.nomV,
        getWrongPool: (list, p) => list.filter(x => x !== p && x.nomV !== undefined).map(x => x.nomV),
        getImage: p => `${baseUrl}${p.imageV}`
      },
      {
        applies: p => p.nomV !== undefined,
        getQuestion: () => "Qui pilote ce véhicule ?",
        getCorrectAnswer: p => p.nom,
        getWrongPool: (list, p) => list.filter(x => x !== p && x.nomV !== undefined).map(x => x.nom),
        getImage: p => `${baseUrl}${p.imageV}`
      },
      {
        applies: p => p.nomV !== undefined,
        getQuestion: p => `Quel est ${p.nom.includes("&") ? "leur" : "son"} véhicule ?`,
        getCorrectAnswer: p => `${baseUrl}${p.imageV}`,
        getWrongPool: (list, p) => list.filter(x => x !== p && x.nomV !== undefined).map(x => `${baseUrl}${x.imageV}`),
        getImage: p => `${baseUrl}${p.image}`
      },
      {
        applies: p => p.circuit,
        getQuestion: () => "Quel est le nom de ce circuit ?",
        getCorrectAnswer: p => p.circuit,
        getWrongPool: (list, p) => list.filter(x => x !== p && x.circuit).map(x => x.circuit),
        getImage: p => `img/F-Zero X/${p.image}`
      },
      {
        applies: p => p.question !== undefined,
        getQuestion: p => p.question,
        getCorrectAnswer: p => p.correct,
        getWrongPool: (list,q) => q.target ? data.filter(i => i[q.target]).map(i => i[q.target]) : q.wrongs
      }
    ];

    // Génération des questions pour chaque type applicable
    const quizQuestions = questionTypes.flatMap(type =>
      generateQuiz(
        personnages.filter(type.applies),
        {
          getQuestion: type.getQuestion,
          getCorrectAnswer: type.getCorrectAnswer,
          getWrongPool: type.getWrongPool,
          getImage: type.getImage,
        }
      )
    );
    window.quizQuestions = shuffleArray(quizQuestions);
  }
};

