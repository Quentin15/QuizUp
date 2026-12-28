const data = [
  // Forêt Kokiri & Bois Perdus
  { fr: "Forêt Kokiri", en: "Kokiri Forest", map: "#EE679A9B#3#0" },
  { fr: "Boutique Kokiri", en: "Kokiri Shop", excluded: ["Forêt Kokiri"] },
  { fr: "Maison de Link", source: "fandom", fileName: "Intérieur_maison_link_oot.jpg", excluded: ["Forêt Kokiri"] },
  { fr: "Maison de Saria", fileName: "OoT_Saria's_House_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Maison des Frères Je-Sais-Tout", fileName: "OoT_House_of_the_Know-It-All_Brothers_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Maison des Jumelles", fileName: "OoT_House_of_the_Twins_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Maison du Grand Mido", fileName: "OoT_House_of_the_Great_Mido_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Arbre Mojo", en: "Inside the Deku Tree", map: "#F7391583#4#0" },
  { fr: "Bois Perdus", en: "Lost Woods", map: "#432A8B5F#3#0"},
  { fr: "Théâtre Sylvestre", en: "Forest Stage", excluded: ["Bois Perdus"] },
  { fr: "Bosquet Sacré", en: "Sacred Forest Meadow", map: "#63406E7D#3#0" },
  { fr: "Temple de la Forêt", en: "Forest Temple", map: "#F263BF5A#4#0" },

  // Plaine d'Hyrule & Ranch Lon Lon
  { fr: "Plaine d'Hyrule", en: "Hyrule Field", map: "#13B8DFF4#3#0" },
  { fr: "Ranch Lon Lon", en: "Lon Lon Ranch", map: "#3020E4A1#3#0" },

  // Place du Marché, Château d'Hyrule & Château de Ganon
  { fr: "Place du Marché", fileName: "OoT Market.png" },
  { fr: "Ruelle", en: "Back Alley", excluded: ["Place du Marché"] },
  { fr: "Bazar", en: "Bazaar", excluded: ["Village Cocorico", "Place du Marché"] },
  { fr: "Boutique de Missiles Teigneux", fileName: "Bombchushop.jpg", source: "fandom", excluded: ["Place du Marché"] },
  { fr: "Bowling Teigneux", en: "Bombchu Bowling Alley", excluded: ["Place du Marché"] },
  { fr: "Chasse aux Trésors", en: "Treasure Chest Shop", excluded: ["Place du Marché"] },
  { fr: "Foire aux Masques", en: "Happy Mask Shop", excluded: ["Place du Marché"] },
  { fr: "Stand de Tir", en: "Shooting Gallery", excluded: ["Village Cocorico", "Place du Marché"] },
  { fr: "Temple du Temps", en: "Temple of Time", fileName: "OoT_Temple_of_Time_Interior.png" },
  { fr: "Château d'Hyrule", en: "Hyrule Castle", excluded: ["Cour du château"], map: "#3A9D2BD8#3#0" },
  { fr: "Cour du château", en: "Castle Courtyard", excluded: ["Château d'Hyrule"] },
  { fr: "Château de Ganon", en: "Ganon's Castle", map: "#45E335E9#3#0" },
  { fr: "Tour de Ganon", en: "Ganon's Tower", source: "fandom", fileName: "Tour_Ganon_OoT.png", excluded: ["Château de Ganon"] },

  // Village Cocorico & Cimetière
  { fr: "Village Cocorico", en: "Kakariko Village", map: "#64A19240#3#0" },
  { fr: "Apothicaire", en: "Medicine Shop", excluded: ["Boutique de Granny", "Village Cocorico", "Place du Marché"] },
  { fr: "Boutique de Granny", en: "Granny's Cauldron", excluded: ["Apothicaire", "Village Cocorico"] },
  { fr: "Maison d'Impa", fileName: "Impa's_House_Interior.png", excluded: ["Village Cocorico"] },
  { fr: "Maison des Skulltulas", en: "House of Skulltula", excluded: ["Village Cocorico"] },
  { fr: "Moulin", en: "Kakariko Windmill", excluded: ["Village Cocorico"] },
  { fr: "Puits", en: "Bottom of the Well", map: "#9D73FFF3#4#0" },
  { fr: "Cimetière", en: "Kakariko Graveyard", map: "#363CBA83#3#0" },
  { fr: "Cabane d'Igor", fileName: "Gravekeeper's_Hut.png", excluded: ["Cimetière"] },
  { fr: "Tombe d'Igor", en: "Dampé's Grave", excluded: ["Cimetière"] },
  { fr: "Tombe Royale", en: "Royal Family's Tomb", excluded: ["Cimetière"] },
  { fr: "Temple de l'Ombre", en:"Shadow Temple", fileName: "Temple_de_l'Ombre_Intérieur_OOT.jpg", source: "fandom", map: "#7BBF1C62#4#0" },

  // Mont du Péril & Village Goron
  { fr: "Chemin du Péril", en: "Death Mountain Trail", map: "#2C7A1944#3#0" },
  { fr: "Cratère du Péril", en: "Death Mountain Crater", map: "#CC5A517D#3#0" },
  { fr: "Village Goron", en: "Goron City", map: "#B284E758#3#0" },
  { fr: "Boutique Goron", en: "Goron Shop", excluded: ["Village Goron"] },
  { fr: "Caverne Dodongo", en: "Dodongo's Cavern", map: "#EF8216A9#4#0" },
  { fr: "Temple du Feu", en: "Fire Temple", map: "#3C4F5D10#4#0" },

  // Rivière Zora, Domaine Zora & Fontaine Zora
  { fr: "Rivière Zora", en: "Zora's River", map: "#C37F490E#3#0" },
  { fr: "Domaine Zora", en: "Zora's Domain", map: "#DA1EECDF#3#0" },
  { fr: "Boutique Zora", en: "Zora Shop", excluded: ["Domaine Zora"] },
  { fr: "Fontaine Zora", en: "Zora's Fountain", map: "#7163EEB6#3#0" },
  { fr: "Caverne Polaire", en: "Ice Cavern", map: "#73112708#4#0" },
  { fr: "Ventre de Jabu-Jabu", en: "Inside Jabu-Jabu's Belly", map: "#E1E7EDFE#4#0" },

  // Lac Hylia
  { fr: "Lac Hylia", en: "Lake Hylia", map: "#38A73CEA#3#0" },
  { fr: "Étang", en: "Fishing Pond", excluded: ["Lac Hylia"] },
  { fr: "Laboratoire du Lac", fileName: "Lakesidelaboratoryinside.jpg", excluded: ["Lac Hylia"] },
  { fr: "Temple de l'Eau", en: "Water Temple", map: "#41503C9F#4#0" },

  // Vallée Gerudo, Forteresse & Désert
  { fr: "Vallée Gerudo", en: "Gerudo Valley", map: "#0FDAB849#3#0" },
  { fr: "Forteresse Gerudo", en: "Gerudo Fortress", map: "#B1C3F04B#3#0" },
  { fr: "Gymnase Gerudo", en: "Gerudo Training Ground", excluded: ["Forteresse Gerudo"] },
  { fr: "Repaire des voleuses", en: "Thieves' Hideout", excluded: ["Forteresse Gerudo"] },
  { fr: "Désert Hanté", en: "Haunted Wasteland" },
  { fr: "Colosse du Désert", en: "Desert Colossus", map: "#A60AA65D#3#0" },
  { fr: "Temple de l'Esprit", en: "Spirit Temple", map: "#48FA8D1B#4#0" },

  // Autres
  { fr: "Fontaine de la Grande Fée", en: "Great Fairy Fountain", excluded: ["Château d'Hyrule", "Chemin du Péril", "Fontaine Zora", "Colosse du Désert", "Château de Ganon"] },
  { fr: "Sanctuaire des Sages", en: "Chamber of Sages" }
];

const OOT_BASE = "https://raw.githubusercontent.com/GhostlyDark/OoT-Reloaded/master/THE%20LEGEND%20OF%20ZELDA/UI/HUD/Display/Minimap/";

const OOT_MAP_CONFIG = {
  overworldFolder: "Overworld",
  dungeonsFolder: "Dungeon Map",
  prefix: "THE LEGEND OF ZELDA",
  suffix: "_all.png",
};

registerMultiQuiz("lieu_zelda_oot", {
  name: "Lieux d'Ocarina of Time",
  items: data,
  questionTypes: [
    {
      applies: () => true,
      getQuestion: () => "Quel est ce lieu ?",
      getCorrectAnswer: (p) => p.fr,
      getWrongPool: (list, p) =>
        list
          .filter((x) => x !== p && !(p.excluded || []).includes(x.fr))
          .map((x) => x.fr),
      getImage: (p) => resolveZeldaLocationImage(p),
    },
    {
      applies: (p) => Boolean(p.map),
      getQuestion: () => "À quel lieu correspond cette mini-map ?",
      getCorrectAnswer: (p) => p.fr,
      getWrongPool: (list, p) => list.filter((x) => x !== p).map((x) => x.fr),
      getImage: (p) => buildZeldaMapUrl(OOT_BASE, p, OOT_MAP_CONFIG)
    },
  ],
});