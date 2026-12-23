const POKEMON_REGION_REGEX = /\b(Hisui|Galar|Alola|Paldea)\b/i;
const MISSINGNO_REGEX = /^missingno\.?$/i;

/**
 * Récupère et met en cache (localStorage) la liste allégée { nom, image }
 * des Pokémon français pour une génération donnée (ou null pour toutes).
 */
async function getFrenchPokemonData(gen) {
  const cacheKey = gen ? `pokemonQuizGen${gen}` : "pokemonQuizAll";
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    try {
      return JSON.parse(cached);
    } catch {
      localStorage.removeItem(cacheKey);
    }
  }

  const apiUrl = gen
    ? `https://tyradex.app/api/v1/gen/${gen}`
    : "https://tyradex.app/api/v1/pokemon";

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Erreur lors du chargement des Pokémon.");

    const data = await response.json();
    const formatted = data
      .filter((p) => p.name?.fr && !MISSINGNO_REGEX.test(p.name.fr) && !POKEMON_REGION_REGEX.test(p.name.fr))
      .map((p) => ({
        nom: p.name.fr.trim(),
        image: `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(p.pokedex_id).padStart(3, "0")}.png`
      }));

    try {
      localStorage.setItem(cacheKey, JSON.stringify(formatted));
    } catch {
      // Ignore si localStorage est plein ou désactivé
    }

    return formatted;
  } catch (e) {
    console.error(e);
    alert(e.message || "Impossible de charger la liste des Pokémon.");
    return [];
  }
}

/**
 * Crée et enregistre un quiz "Trouver le Pokémon" pour la génération donnée.
 */
function registerPokemonQuiz(gen) {
  const id = gen ? `trouver_pokemon_gen_${gen}` : "trouver_pokemon_all";
  const name = gen
    ? `Trouver le Pokémon (Génération ${gen})`
    : "Trouver le Pokémon (Toutes Générations)";

  window.allQuizzes = window.allQuizzes || {};
  window.allQuizzes[id] = {
    name,
    async generateQuizQuestions() {
      if (!this._pokemonList) {
        const list = await getFrenchPokemonData(gen);
        if (!list.length) return;
        this._pokemonList = list;
      }

      window.quizQuestions = generateQuiz(this._pokemonList, {
        getQuestion: () => "Quel est ce Pokémon ?",
        getCorrectAnswer: (item) => item.nom,
        getWrongPool: (list, current) =>
          list.filter((p) => p.nom !== current.nom).map((p) => p.nom),
        getImage: (item) => item.image
      });
    }
  };
}

// Initialisation des générations 1 à 9 + Toutes générations
for (let gen = 1; gen <= 9; gen++) {
  registerPokemonQuiz(gen);
}
registerPokemonQuiz(null);