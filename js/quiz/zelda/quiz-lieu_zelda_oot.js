const lieuxOOT = [
  { fr: "Forêt Kokiri", en: "Kokiri Forest" },
  { fr: "Bois Perdus", en: "Lost Woods" },
  { fr: "Bosquet Sacré", en: "Sacred Forest Meadow" },
  { fr: "Plaine d'Hyrule", en: "Hyrule Field" },
  { fr: "Place du Marché", en: "Market" },
  { fr: "Château d'Hyrule", en: "Hyrule Castle" },
  { fr: "Village Cocorico", en: "Kakariko Village" },
  { fr: "Cimetière", en: "Kakariko Graveyard" },
  { fr: "Mont du Péril", en: "Death Mountain Trail" },
  { fr: "Village Goron", en: "Goron City" },
  { fr: "Fleuve Zora", en: "Zora's River" },
  { fr: "Domaine Zora", en: "Zora's Domain" },
  { fr: "Fontaine Zora", en: "Zora's Fountain" },
  { fr: "Lac Hylia", en: "Lake Hylia" },
  { fr: "Ranch Lon Lon", en: "Lon Lon Ranch" },
  { fr: "Vallée Gerudo", en: "Gerudo Valley" },
  { fr: "Forteresse Gerudo", en: "Gerudo Fortress" },
  { fr: "Désert Hanté", en: "Haunted Wasteland" },
  { fr: "Colosse du Désert", en: "Desert Colossus" },
  { fr: "Temple de l'Esprit", en: "Spirit Temple" },
  { fr: "Temple de la Forêt", en: "Forest Temple" },
  { fr: "Temple du Feu", en: "Fire Temple" },
  { fr: "Temple de l'Eau", en: "Water Temple" },
  { fr: "Temple de l'Ombre", en: "Shadow Temple", gameTag: "OoT3D" },
  { fr: "Temple du Temps", en: "Temple of Time", fileMatch: "Interior" },
  { fr: "Arbre Mojo", en: "Inside the Deku Tree" },
  { fr: "Caverne Dodongo", en: "Dodongo's Cavern" },
  { fr: "Ventre de Jabu-Jabu", en: "Inside Jabu-Jabu's Belly" },
  { fr: "Caverne Polaire", en: "Ice Cavern" },
  { fr: "Puits", en: "Bottom of the Well" },
  { fr: "Château de Ganon", en: "Ganon's Castle" },
  { fr: "Tombe d'Igor", en: "Unknown" },
  { fr: "Boutique Zora", en: "Zora Shop" },
  { fr: "Boutique Goron", en: "Goron Shop" },
  { fr: "Boutique de potions", en: "Potion Shop" },
  { fr: "Bazar", en: "Bazaar" }
];

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.lieu_zelda_oot = {
  name: "Lieux d'Ocarina of Time",
  layout: "tgd-img",
  async generateQuizQuestions() {
    if (!window.allQuizzes.lieu_zelda_oot._data) {
      const results = await Promise.all(
        lieuxOOT.map(async (lieu) => {
          if (lieu.image) return { nom: lieu.fr, image: lieu.image };
          const res = await getImageZeldaWikiEN(lieu.fr, lieu.en, lieu.gameTag || "OoT", lieu.fileMatch || "");
          if (!res) console.warn("Image ignorée ou non trouvée :", lieu.fr, `(${lieu.en})`);
          return res;
        })
      );
      window.allQuizzes.lieu_zelda_oot._data = results.filter(Boolean);
    }

    window.quizQuestions = generateQuiz(
      window.allQuizzes.lieu_zelda_oot._data,
      {
        getQuestion: () => "Quel est ce lieu ?",
        getCorrectAnswer: (item) => item.nom,
        getWrongPool: (list, item) => list.map((i) => i.nom).filter((n) => n !== item.nom),
        getImage: (item) => item.image
      }
    );
  }
};