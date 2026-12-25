const data = [
  // Bourg-Clocher (Clock Town)
  { fr: "Bourg-Clocher Nord", en: "North Clock Town" },
  { fr: "Bourg-Clocher Est", en: "East Clock Town" },
  { fr: "Bourg-Clocher Ouest", en: "West Clock Town" },
  { fr: "Bourg-Clocher Sud", en: "South Clock Town" },
  { fr: "Lavoir", en: "Laundry Pool", excluded: ["Bourg-Clocher", "Bourg-Clocher (Sud)"] },
  { fr: "Tour de l'Horloge", en: "Clock Tower", excluded: ["Bourg-Clocher", "Bourg-Clocher (Sud)"] },
  { fr: "Auberge du Pont", en: "Stock Pot Inn", excluded: ["Bourg-Clocher", "Bourg-Clocher (Est)"] },
  { fr: "Milk Bar", en: "Milk Bar", excluded: ["Bourg-Clocher", "Bourg-Clocher (Est)"] },
  { fr: "Mairie de Bourg-Clocher", en: "Mayor's Residence", excluded: ["Bourg-Clocher", "Bourg-Clocher (Est)"] },
  { fr: "Stand de Tir (Bourg-Clocher)", en: "Town Shooting Gallery", excluded: ["Bourg-Clocher", "Bourg-Clocher (Est)", "Stand de Tir du Marais"] },
  { fr: "Salle des Jeux de Miel & Piment", en: "Honey & Darling's Shop", excluded: ["Bourg-Clocher", "Bourg-Clocher (Est)"] },
  { fr: "Salle aux Trésors", en: "Treasure Chest Shop", excluded: ["Bourg-Clocher", "Bourg-Clocher (Est)"] },
  { fr: "Bazar", en: "Trading Post", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Boutique de Bombes", en: "Bomb Shop", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Bazar de la Nuit", en: "Curiosity Shop", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Bureau de Poste", en: "Post Office", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Banque de Bourg-Clocher", en: "Clock Town Bank", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Salle d'Armes", en: "Swordsman's School", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Loterie", en: "Lottery Shop", excluded: ["Bourg-Clocher", "Bourg-Clocher (Ouest)"] },
  { fr: "Observatoire Astral", en: "Astral Observatory", excluded: ["Plaine de Termina"] },

  // Plaine de Termina & Route du Lait
  { fr: "Plaine de Termina", en: "Termina Field" },
  { fr: "Route du Lait", en: "Milk Road" },
  { fr: "Ranch Romani", en: "Romani Ranch", excluded: ["Route du Lait"] },
  { fr: "Piste Gorman", en: "Gorman Track", excluded: ["Route du Lait"] },
  { fr: "Étable", en: "Barn", excluded: ["Ranch Romani"] },
  { fr: "Poulailler (Cucco Shack)", en: "Cucco Shack", excluded: ["Ranch Romani"] },
  { fr: "Piste de Chiens", en: "Doggy Racetrack", excluded: ["Ranch Romani"] },

  // Marais du Sud & Bois-Cascade
  { fr: "Marais du Sud", en: "Southern Swamp" },
  { fr: "Route du Marais", en: "Road to Southern Swamp" },
  { fr: "Stand de Tir du Marais", en: "Swamp Shooting Gallery", excluded: ["Marais du Sud", "Stand de Tir (Bourg-Clocher)"] },
  { fr: "Office de Tourisme", en: "Tourist Information", excluded: ["Marais du Sud"] },
  { fr: "Boutique de Potions", en: "Magic Hags' Potion Shop", excluded: ["Marais du Sud"] },
  { fr: "Bois Mystères", en: "Woods of Mystery", excluded: ["Marais du Sud"] },
  { fr: "Palais Mojo", en: "Deku Palace", excluded: ["Marais du Sud"] },
  { fr: "Sanctuaire Mojo", en: "Deku Shrine", excluded: ["Palais Mojo"] },
  { fr: "Maison des Skulltulas du Marais", en: "Swamp Spider House", excluded: ["Marais du Sud"] },
  { fr: "Bois-Cascade", en: "Woodfall" },
  { fr: "Temple de Bois-Cascade", en: "Woodfall Temple", excluded: ["Bois-Cascade"] },

  // Pic des Neiges
  { fr: "Route des Montagnes", en: "Mountain Village" },
  { fr: "Village de la Montagne", en: "Mountain Village", excluded: ["Route des Montagnes"] },
  { fr: "Forge de la Montagne", en: "Mountain Smithy", excluded: ["Village de la Montagne"] },
  { fr: "Village Goron", en: "Goron Village", excluded: ["Sanctuaire Goron"] },
  { fr: "Sanctuaire Goron", en: "Goron Shrine", excluded: ["Village Goron"] },
  { fr: "Cimetière Goron", en: "Goron Graveyard" },
  { fr: "Piste Goron", en: "Goron Racetrack" },
  { fr: "Pic des Neiges", en: "Snowhead" },
  { fr: "Temple du Pic des Neiges", en: "Snowhead Temple", excluded: ["Pic des Neiges"] },

  // Grande Baie
  { fr: "Grande Baie", en: "Great Bay Coast" },
  { fr: "Laboratoire Marin", en: "Marine Research Lab", excluded: ["Grande Baie"] },
  { fr: "Maison des Skulltulas de la Baie", en: "Oceanside Spider House", excluded: ["Grande Baie"] },
  { fr: "Rocher du Pinacle", en: "Pinnacle Rock" },
  { fr: "Forteresse des Pirates", en: "Pirates' Fortress" },
  { fr: "Cap Zora", en: "Zora Cape" },
  { fr: "Hall Zora", en: "Zora Hall", excluded: ["Cap Zora"] },
  { fr: "Cascade des Castors", en: "Waterfall Rapids", excluded: ["Cap Zora"] },
  { fr: "Temple de la Grande Baie", en: "Great Bay Temple", excluded: ["Grande Baie", "Cap Zora"] },

  // Canyon Ikana
  { fr: "Canyon Ikana", en: "Ikana Canyon" },
  { fr: "Cimetière d'Ikana", en: "Ikana Graveyard", excluded: ["Canyon Ikana"] },
  { fr: "Maison à Boîte à Musique", en: "Music Box House", excluded: ["Canyon Ikana"] },
  { fr: "Puits (Ikana)", en: "Beneath the Well", excluded: ["Canyon Ikana"] },
  { fr: "Ancien Château d'Ikana", en: "Ancient Castle of Ikana", excluded: ["Canyon Ikana"] },
  { fr: "Repaire de Sakon", en: "Sakon's Hideout", excluded: ["Canyon Ikana"] },
  { fr: "Forteresse de Pierre", en: "Stone Tower", excluded: ["Canyon Ikana"] },
  { fr: "Temple de la Forteresse de Pierre", en: "Stone Tower Temple", excluded: ["Forteresse de Pierre"] },

  // Autres
  { fr: "Fontaine de la Grande Fée", en: "Great Fairy Fountain" },
  { fr: "La Lune", en: "The Moon" }
];

registerImageQuiz("lieu_zelda_mm", {
  name: "Lieux de Majora's Mask",
  layout: "gd-img",
  question: "Quel est ce lieu ?",
  items: data,
  resolveItem: (lieu) => resolveZeldaLocationImage({ gameTag: "MM", ...lieu })
});