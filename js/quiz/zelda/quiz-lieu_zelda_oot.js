const data = [
  // Forêt Kokiri & Bois Perdus
  { fr: "Forêt Kokiri", en: "Kokiri Forest" },
  { fr: "Boutique Kokiri", en: "Kokiri Shop", excluded: ["Forêt Kokiri"] },
  { fr: "Maison de Link", source: "fandom", fileName: "Intérieur_maison_link_oot.jpg", excluded: ["Forêt Kokiri"] },
  { fr: "Maison de Saria", fileName: "OoT_Saria's_House_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Maison des Frères Je-Sais-Tout", fileName: "OoT_House_of_the_Know-It-All_Brothers_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Maison des Jumelles", fileName: "OoT_House_of_the_Twins_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Maison du Grand Mido", fileName: "OoT_House_of_the_Great_Mido_Interior.png", excluded: ["Forêt Kokiri"] },
  { fr: "Arbre Mojo", en: "Inside the Deku Tree" },
  { fr: "Bois Perdus", en: "Lost Woods" },
  { fr: "Théâtre Sylvestre", en: "Forest Stage", excluded: ["Bois Perdus"] },
  { fr: "Bosquet Sacré", en: "Sacred Forest Meadow" },
  { fr: "Temple de la Forêt", en: "Forest Temple" },

  // Plaine d'Hyrule & Ranch Lon Lon
  { fr: "Plaine d'Hyrule", en: "Hyrule Field" },
  { fr: "Ranch Lon Lon", en: "Lon Lon Ranch" },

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
  { fr: "Château d'Hyrule", en: "Hyrule Castle", excluded: ["Cour du château"] },
  { fr: "Cour du château", en: "Castle Courtyard", excluded: ["Château d'Hyrule"] },
  { fr: "Château de Ganon", en: "Ganon's Castle" },
  { fr: "Tour de Ganon", en: "Ganon's Tower", source: "fandom", fileName: "Tour_Ganon_OoT.png", excluded: ["Château de Ganon"] },

  // Village Cocorico & Cimetière
  { fr: "Village Cocorico", en: "Kakariko Village" },
  { fr: "Apothicaire", en: "Medicine Shop", excluded: ["Boutique de Granny", "Village Cocorico", "Place du Marché"] },
  { fr: "Boutique de Granny", en: "Granny's Cauldron", excluded: ["Apothicaire", "Village Cocorico"] },
  { fr: "Maison d'Impa", fileName: "Impa's_House_Interior.png", excluded: ["Village Cocorico"] },
  { fr: "Maison des Skulltulas", en: "House of Skulltula", excluded: ["Village Cocorico"] },
  { fr: "Moulin", en: "Kakariko Windmill", excluded: ["Village Cocorico"] },
  { fr: "Puits", en: "Bottom of the Well" },
  { fr: "Cimetière", en: "Kakariko Graveyard" },
  { fr: "Cabane d'Igor", fileName: "Gravekeeper's_Hut.png", excluded: ["Cimetière"] },
  { fr: "Tombe d'Igor", en: "Dampé's Grave", excluded: ["Cimetière"] },
  { fr: "Tombe Royale", en: "Royal Family's Tomb", excluded: ["Cimetière"] },
  { fr: "Temple de l'Ombre", fileName: "Temple_de_l'Ombre_Intérieur_OOT.jpg", source: "fandom" },

  // Mont du Péril & Village Goron
  { fr: "Chemin du Péril", en: "Death Mountain Trail" },
  { fr: "Cratère du Péril", en: "Death Mountain Crater" },
  { fr: "Village Goron", en: "Goron City" },
  { fr: "Boutique Goron", en: "Goron Shop", excluded: ["Village Goron"] },
  { fr: "Caverne Dodongo", en: "Dodongo's Cavern" },
  { fr: "Temple du Feu", en: "Fire Temple" },

  // Rivière Zora, Domaine Zora & Fontaine Zora
  { fr: "Rivière Zora", en: "Zora's River" },
  { fr: "Domaine Zora", en: "Zora's Domain" },
  { fr: "Boutique Zora", en: "Zora Shop", excluded: ["Domaine Zora"] },
  { fr: "Fontaine Zora", en: "Zora's Fountain" },
  { fr: "Caverne Polaire", en: "Ice Cavern" },
  { fr: "Ventre de Jabu-Jabu", en: "Inside Jabu-Jabu's Belly" },

  // Lac Hylia
  { fr: "Lac Hylia", en: "Lake Hylia" },
  { fr: "Étang", en: "Fishing Pond", excluded: ["Lac Hylia"] },
  { fr: "Laboratoire du Lac", fileName: "Lakesidelaboratoryinside.jpg", excluded: ["Lac Hylia"] },
  { fr: "Temple de l'Eau", en: "Water Temple" },

  // Vallée Gerudo, Forteresse & Désert
  { fr: "Vallée Gerudo", en: "Gerudo Valley" },
  { fr: "Forteresse Gerudo", en: "Gerudo Fortress" },
  { fr: "Gymnase Gerudo", en: "Gerudo Training Ground", excluded: ["Forteresse Gerudo"] },
  { fr: "Repaire des voleuses", en: "Thieves' Hideout", excluded: ["Forteresse Gerudo"] },
  { fr: "Désert Hanté", en: "Haunted Wasteland" },
  { fr: "Colosse du Désert", en: "Desert Colossus" },
  { fr: "Temple de l'Esprit", en: "Spirit Temple" },

  // Autres
  { fr: "Fontaine de la Grande Fée", en: "Great Fairy Fountain", excluded: ["Château d'Hyrule", "Chemin du Péril", "Fontaine Zora", "Colosse du Désert", "Château de Ganon"] },
  { fr: "Sanctuaire des Sages", en: "Chamber of Sages" }
];

registerImageQuiz("lieu_zelda_oot", {
  name: "Lieux d'Ocarina of Time",
  layout: "gd-img",
  question: "Quel est ce lieu ?",
  items: data,
  resolveItem: resolveZeldaLocationImage
});