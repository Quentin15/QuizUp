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
  { fr: "École du maître d'armes", en: "Swordsman's School", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Loterie", en: "Lottery Shop", excluded: ["Ouest de Bourg-Clocher"] },
  { fr: "Observatoire Céleste", fileName: "MM Astral Observatory Interior.png" },

  // Plaine de Termina & Route du Lait
  { fr: "Plaine de Termina", en: "Termina Field" },
  { fr: "Route du lait", en: "Milk Road" },
  { fr: "Ranch Romani", en: "Romani Ranch" },
  { fr: "Piste des Gorman", en: "Gorman Track" },
  { fr: "Hutte des cocottes", en: "Cucco Shack", excluded: ["Ranch Romani"] },
  { fr: "Course de Chiens", en: "Doggy Racetrack", excluded: ["Ranch Romani"] },

  // Marais du Sud & Bois-Cascade
  { fr: "Marais du Sud", fileName: "MM Southern Swamp.png", excluded: ["Office du tourisme des Marais"] },
  { fr: "Stand de Tir des Marais", fileName: "MM3D Swamp Shooting Gallery.png" },
  { fr: "Office de tourisme des Marais", fileName: "MM Swamp Tourist Center.png", excluded: ["Marais du Sud"] },
  { fr: "Boutique de potions des sorcières", fileName: "Magic Hags Potion Shop Interior Deserted.png", excluded: ["Marais du Sud"] },
  { fr: "Bois-Mystère", en: "Woods of Mystery" },
  { fr: "Palais Mojo", en: "Deku Palace" },
  { fr: "Salle du trône Mojo", en:"Royal Chamber", excluded: ["Palais Mojo"]},
  { fr: "Sanctuaire Mojo", en: "Deku Shrine", excluded: ["Palais Mojo"] },
  { fr: "Maison des Skulltulas du Marais", fileName: "Swamp Spider House Central Room1.png", excluded: ["Marais du Sud"] },
  { fr: "Bois-Cascade", fileName: "Bog of Woodfall2.png" },
  { fr: "Temple de Bois-Cascade", fileName: "Woodfall_Temple_Room_Platform.png" },

  // Pic des Neiges
  { fr: "Village dans la Montagne", en: "Mountain Village" },
  { fr: "Forge de la Montagne", en: "Mountain Smithy", excluded: ["Village de la Montagne"] },
  { fr: "Village Goron", fileName: "MM Goron Village.png", excluded: ["Sanctuaire Goron"] },
  { fr: "Sanctuaire Goron", en: "Goron Shrine", excluded: ["Village Goron"] },
  { fr: "Boutique Goron", en: "Goron Shop", excluded: ["Sanctuaire Goron", "Village Goron"]},
  { fr: "Cimetière des Gorons", en: "Goron Graveyard" },
  { fr: "Course des Gorons", en: "Goron Racetrack" },
  { fr: "Pic des Neiges", fileName: "MM Snowhead.png", excluded:["Temple du Pic des Neiges"] },
  { fr: "Temple du Pic des Neiges", fileName: "MM Snowhead Temple Interior.png" },

  // Grande Baie
  { fr: "Côte de la Grande Baie", en: "Great Bay Coast" },
  { fr: "Hutte du Pêcheur", en: "Fisherman's Hut", excluded: ["Côte de la Grande Baie"]},
  { fr: "Laboratoire de recherche océanique", fileName: "MM Marine Research Lab Interior.jpg", excluded: ["Côte de la Grande Baie"] },
  { fr: "Maison des Skulltulas de la Grande Baie", fileName: "Oceanside Spider House Table with Stalchildren.png", excluded: ["Côte de la Grande Baie"] },
  { fr: "Puits de pierre", en: "Pinnacle Rock" },
  { fr: "Forteresse des Pirates", en: "Pirates' Fortress" },
  { fr: "Cap Zora", en: "Zora Cape", excluded: ["Théâtre des Zoras"] },
  { fr: "Théâtre des Zoras", en: "Zora Hall" },
  { fr: "Boutique Zora", en: "Zora Shop", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre de Japas", en: "Japas's_Room", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre d'Evan", en: "Evan's_Room", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre de Tijo et Mikau", fileName: "MM Tijo and Mikau's Room.png", excluded: ["Théâtre des Zoras"]},
  { fr: "Chambre de Lulu", en: "Lulu's Room", excluded: ["Théâtre des Zoras"]},
  { fr: "Rapides de la cascade", en: "Waterfall Rapids" },
  { fr: "Temple de la Grande Baie", en: "Great Bay Temple" },

  // Canyon Ikana
  { fr: "Vallée d'Ikana", en: "Music Box House", excluded: ["Moulin à musique"] },
  { fr: "Hutte des fantômes", en: "Spirit House", excluded: ["Vallée d'Ikana"]},
  { fr: "Cimetière d'Ikana", en: "Ikana Graveyard", excluded: ["Vallée d'Ikana"] },
  { fr: "Source souterraine", en: "Spring Water Cave", excluded: ["Vallée d'Ikana"]},
  { fr: "Sous le cimetière", en: "Beneath the Graveyard", excluded: ["Cimetière d'Ikana"]},
  { fr: "Sanctuaire secret", en: "Secret Shrine", excluded : ["Vallée d'Ikana"]},
  { fr: "Moulin à musique", fileName: "Pemela2.jpg", excluded: ["Vallée d'Ikana"] },
  { fr: "Au fond du puits", en: "Beneath the Well" },
  { fr: "Vestiges du Château d'Ikana", en: "Ancient Castle of Ikana" },
  { fr: "Repaire de Sakon", fileName:"Repaire_de_Sakon_MM_(2).png", excluded: ["Vallée d'Ikana"], source:"fandom" },
  { fr: "Forteresse de Pierre", en: "Stone Tower" },
  { fr: "Temple de la Forteresse de Pierre", fileName: "MM Stone Tower Temple Entrance.png" },

  // Autres
  { fr: "Fontaine des fées", en: "Great Fairy Fountain" },
  { fr: "Lune", fileName: "MM Moon Scene.jpg" }
];

const MM_MAP_CONFIG = {
  overworldFolder: "Overworld",
  dungeonsFolder: "Dungeons",
  prefix: "ZELDA MAJORA'S MASK",
  suffix: "_all.png",
};

// Dans questionTypes :
getImage: (p) => buildZeldaMapUrl(MM_BASE, p, MM_MAP_CONFIG),

registerImageQuiz("lieu_zelda_mm", {
  name: "Lieux de Majora's Mask",
  layout: "gd-img",
  question: "Quel est ce lieu ?",
  items: data,
  resolveItem: (lieu) => resolveZeldaLocationImage({ gameTag: "MM", ...lieu })
});