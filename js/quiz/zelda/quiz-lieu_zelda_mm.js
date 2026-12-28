const data = [
  // Bourg-Clocher (Clock Town)
  { fr: "Nord de Bourg-Clocher", en: "North Clock Town" },
  { fr: "Aire de jeu des Pestes Mojos", en: "Deku Scrub Playground"},
  { fr: "Est de Bourg-Clocher", en: "East Clock Town" },
  { fr: "Ouest de Bourg-Clocher", fileName: "MM West Clock Town.png" },
  { fr: "Sud de Bourg-Clocher", fileName: "MM South Clock Town.png" },
  { fr: "Lavoir de Bourg-Clocher", en: "Laundry Pool", excluded: ["Sud de Bourg-Clocher"] },
  { fr: "Tour de l'Horloge", fileName: "MM Clock Tower Interior.jpg", excluded: ["Sud de Bourg-Clocher"] },
  { fr: "Auberge de Bourg-Clocher", en: "Stock Pot Inn", excluded: ["Est de Bourg-Clocher"] },
  { fr: "Milk Bar", en: "Milk Bar", excluded: ["Est de Bourg-Clocher"] },
  { fr: "Résidence du Maire", en: "Mayor's Residence", excluded: ["Est de Bourg-Clocher"] },
  { fr: "Stand de Tir de Bourg-Clocher", fileName: "Shooting Gallery.jpg", excluded: ["Est de Bourg-Clocher"] },
  { fr: "Manège des Amoureux", en: "Honey & Darling's Shop", excluded: ["Est de Bourg-Clocher"] },
  { fr: "Chasse au Trésor", en: "Treasure Chest Shop", excluded: ["Est de Bourg-Clocher"] },
  { fr: "Troc en Trop", en: "Trading Post", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Boutique de bombes", en: "Bomb Shop", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Bazar", en: "Curiosity Shop", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Arrière-salle du Bazar", fileName:"Arrière-Salle_du_Bazar.png", source:"fandom", excluded: ["Bazar", "Lavoir de Bourg-Clocher"] },
  { fr: "Bureau de Poste", en: "Post Office", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Banque de Bourg-Clocher", en: "Clock Town Bank", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "École du Maître d'Armes", en: "Swordsman's School", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Loterie", en: "Lottery Shop", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Observatoire Céleste", fileName: "MM Astral Observatory Interior.png" },

  // Plaine de Termina & Route du Lait
  { fr: "Plaine de Termina", en: "Termina Field", map:"#646C9CE3#3#0" },
  { fr: "Route du lait", en: "Milk Road", map:"#BDA52DD7#3#0" },
  { fr: "Ranch Romani", en: "Romani Ranch", map:"#68A04A25#3#0" },
  { fr: "Piste des Gorman", en: "Gorman Track", map:"#051947AE#3#0" },
  { fr: "Hutte des cocottes", en: "Cucco Shack", excluded: ["Ranch Romani"] },
  { fr: "Course de Chiens", en: "Doggy Racetrack", excluded: ["Ranch Romani"], map:"#3ADBEC9C#3#0" },

  // Marais du Sud & Bois-Cascade
  { fr: "Marais du Sud", fileName: "MM Southern Swamp.png", excluded: ["Office du tourisme des Marais"], map:"#40E0F5A1#3#0" },
  { fr: "Stand de Tir des Marais", fileName: "MM3D Swamp Shooting Gallery.png" },
  { fr: "Office de tourisme des Marais", fileName: "MM Swamp Tourist Center.png", excluded: ["Marais du Sud"] },
  { fr: "Boutique de potions des sorcières", fileName: "Magic Hags Potion Shop Interior Deserted.png", excluded: ["Marais du Sud"] },
  { fr: "Bois-Mystère", en: "Woods of Mystery" },
  { fr: "Palais Mojo", en: "Deku Palace", map:"#FD895347#3#0" },
  { fr: "Salle du trône Mojo", en:"Royal Chamber", excluded: ["Palais Mojo"]},
  { fr: "Sanctuaire Mojo", en: "Deku Shrine", excluded: ["Palais Mojo"] },
  { fr: "Maison des Skulltulas du Marais", fileName: "Swamp Spider House Central Room1.png", excluded: ["Marais du Sud"] },
  { fr: "Bois-Cascade", fileName: "Bog of Woodfall2.png", map:"#B3E04A09#3#0" },
  { fr: "Temple de Bois-Cascade", en:"Woodfall Temple", fileName: "Woodfall_Temple_Room_Platform.png", map:"#DF060AA8#4#0", mapFolder:"1F" },

  // Pic des Neiges
  { fr: "Village dans la Montagne", en: "Mountain Village", map:"#32A764A6#3#0" },
  { fr: "Forge de la Montagne", en: "Mountain Smithy", excluded: ["Village de la Montagne"] },
  { fr: "Village Goron", fileName: "MM Goron Village.png", excluded: ["Sanctuaire Goron"], map:"#A337C341#3#0" },
  { fr: "Sanctuaire Goron", en: "Goron Shrine", excluded: ["Village Goron"], map:"#C91C778F#3#0" },
  { fr: "Boutique Goron", en: "Goron Shop", excluded: ["Sanctuaire Goron", "Village Goron"]},
  { fr: "Cimetière des Gorons", en: "Goron Graveyard" },
  { fr: "Course des Gorons", en: "Goron Racetrack", map:"#6A121587#3#0" },
  { fr: "Pic des Neiges", fileName: "MM Snowhead.png", excluded:["Temple du Pic des Neiges"], map:"#CF555401#3#0" },
  { fr: "Temple du Pic des Neiges", en:"Snowhead Temple", fileName: "MM Snowhead Temple Interior.png", map:"#6FF81AD0#4#0", mapFolder:"1F" },

  // Grande Baie
  { fr: "Côte de la Grande Baie", en: "Great Bay Coast", map:"#0E4C9F0A#3#0" },
  { fr: "Hutte du Pêcheur", en: "Fisherman's Hut", excluded: ["Côte de la Grande Baie"]},
  { fr: "Laboratoire de recherche océanique", fileName: "MM Marine Research Lab Interior.jpg", excluded: ["Côte de la Grande Baie"] },
  { fr: "Maison des Skulltulas de la Grande Baie", fileName: "Oceanside Spider House Table with Stalchildren.png", excluded: ["Côte de la Grande Baie"] },
  { fr: "Puits de pierre", en: "Pinnacle Rock", map:"#98170A8E#3#0" },
  { fr: "Forteresse des Pirates", en: "Pirates' Fortress", map:"#346B86CC#3#0" },
  { fr: "Cap Zora", en: "Zora Cape", excluded: ["Théâtre des Zoras"], map:"#D83CB388#3#0" },
  { fr: "Théâtre des Zoras", en: "Zora Hall", map:"#DD7A79E6#3#0_" },
  { fr: "Boutique Zora", en: "Zora Shop", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre de Japas", en: "Japas's_Room", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre d'Evan", en: "Evan's_Room", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre de Tijo et Mikau", fileName: "MM Tijo and Mikau's Room.png", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre de Lulu", en: "Lulu's Room", excluded: ["Théâtre des Zoras"]},
  { fr: "Rapides de la cascade", en: "Waterfall Rapids", maps:"#2BD0B485#3#0" },
  { fr: "Temple de la Grande Baie", en: "Great Bay Temple", map:"#C110B447#4#0" },

  // Canyon Ikana
  { fr: "Vallée d'Ikana", en: "Music Box House", excluded: ["Moulin à musique"], map:"#992E0280#3#0" },
  { fr: "Hutte des fantômes", en: "Spirit House", excluded: ["Vallée d'Ikana"]},
  { fr: "Cimetière d'Ikana", en: "Ikana Graveyard", excluded: ["Vallée d'Ikana"], map:"#EF29DE87#3#0" },
  { fr: "Source souterraine", en: "Spring Water Cave", excluded: ["Vallée d'Ikana"]},
  { fr: "Sous le cimetière", en: "Beneath the Graveyard", excluded: ["Cimetière d'Ikana"]},
  { fr: "Sanctuaire secret", en: "Secret Shrine", excluded : ["Vallée d'Ikana"]},
  { fr: "Moulin à musique", fileName: "Pemela2.jpg", excluded: ["Vallée d'Ikana"] },
  { fr: "Au fond du puits", en: "Beneath the Well", map:"#B9CD4AB6#3#0" },
  { fr: "Vestiges du Château d'Ikana", en: "Ancient Castle of Ikana", map:"#5E8B6F89#3#0" },
  { fr: "Repaire de Sakon", fileName:"Repaire_de_Sakon_MM_(2).png", excluded: ["Vallée d'Ikana"], source:"fandom" },
  { fr: "Forteresse de Pierre", en: "Stone Tower", map: "#17953CCE#3#" },
  { fr: "Temple de la Forteresse de Pierre", en:"Stone Tower Temple", fileName: "MM Stone Tower Temple Entrance.png", map:"#3571E9C8#4#0", mapFolder:"1F" },

  // Autres
  /*{ fr: "Fontaine des fées", en: "Great Fairy Fountain" },
  { fr: "Lune", fileName: "MM Moon Scene.jpg" },*/
  { correct: "Bourg-Clocher", map:"#8C2E47A1#3#0"}
];


const MM_BASE = "https://raw.githubusercontent.com/GhostlyDark/MM-Reloaded/master/ZELDA%20MAJORA'S%20MASK/Nerrel/UI/Minimaps/";

const MM_MAP_CONFIG = {
  overworldFolder: "Overworld",
  dungeonsFolder: "Dungeons",  
  prefix: "ZELDA MAJORA'S MASK",
  suffix: "_all.png",
};

registerMultiQuiz("lieu_zelda_mm", {
  name: "Lieux de Majora's Mask",
  items: data,
  questionTypes: [
    {
      applies: (p) => Boolean(p.fr),
      getQuestion: () => "Quel est ce lieu ?",
      getCorrectAnswer: (p) => p.fr,
      getWrongPool: (list, p) =>
        list
          .filter((x) => x !== p && !(p.excluded || []).includes(x.fr))
          .map((x) => x.fr),
      getImage: (p) => resolveZeldaLocationImage({ gameTag: "MM", ...p }),
    },
    {
      applies: (p) => Boolean(p.map),
      getQuestion: () => "À quel lieu correspond cette mini-map ?",
      getCorrectAnswer: (p) => p.fr || p.correct,
      getWrongPool: (list, p) => list.filter((x) => x !== p).map((x) => x.fr || x.correct),
      getImage: (p) => buildZeldaMapUrl(MM_BASE, p, MM_MAP_CONFIG),
    },
  ],
});