/**
 * Récupère la liste complète des Pokémon (objets) pour une génération donnée,
 * avec cache localStorage, en excluant les formes régionales.
 * @param {number|null} gen - Numéro de la génération (1 = Kanto, 2 = Johto, etc.), ou null pour tous les Pokémon.
 * @returns {Promise<object[]>}
 */
async function getFrenchPokemonData(gen) {
    const cacheKey = gen ? `pokemonDataGen${gen}` : 'pokemonDataAll';
    const apiUrl = gen
        ? `https://tyradex.app/api/v1/gen/${gen}`
        : `https://tyradex.app/api/v1/pokemon`;

    // Essaye de charger depuis le cache
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
        try {
            return JSON.parse(cached);
        } catch {
            localStorage.removeItem(cacheKey);
        }
    }

    // Sinon, récupère depuis l'API
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Erreur lors du chargement des Pokémon.');

        const data = await response.json();

        // Filtre les Pokémon valides (nom fr existant, pas MissingNo, pas forme régionale)
        const regionPattern = /\b(Hisui|Galar|Alola|Paldea)\b/i;

        const filtered = data.filter(
            pokemon =>
                pokemon.name?.fr &&
                !/^missingno\.?$/i.test(pokemon.name.fr) &&
                !regionPattern.test(pokemon.name.fr)
        );

        localStorage.setItem(cacheKey, JSON.stringify(filtered));
        return filtered;
    } catch (e) {
        console.error(e);
        alert(e.message);
        return [];
    }
}


/**
 * Crée un objet quiz "Trouver le Pokémon" pour la génération spécifiée.
 * @param {number|null} gen - Numéro de la génération, ou null pour toutes générations.
 * @returns {object} - Objet quiz prêt à l'emploi.
 */
function createPokemonQuiz(gen) {
    const quizName = gen
        ? `Trouver le Pokémon (Génération ${gen})`
        : "Trouver le Pokémon (Toutes Générations)";

    return {
        name: quizName,
        /**
         * Génère les questions du quiz et prépare la liste interne.
         */
        async generateQuizQuestions() {
            if (!this._pokemonList) {
                const pokemons = await getFrenchPokemonData(gen);
                if (!pokemons.length) {
                    alert("Impossible de charger la liste des Pokémon.");
                    return;
                }
                this._pokemonList = pokemons.map(pokemon => ({
                    nom: pokemon.name.fr.trim(),
                    image: `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(pokemon.pokedex_id).padStart(3, '0')}.png`
                }));
            }

            window.quizQuestions = generateQuiz(
                this._pokemonList,
                {
                    getQuestion: () => "Quel est ce Pokémon ?",
                    getCorrectAnswer: item => item.nom,
                    getWrongPool: list => list.map(p => p.nom),
                    getImage: item => item.image
                }
            );
        }
    };
}

// -- Initialisation des quiz par génération --
window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.trouver_pokemon_gen_1 = createPokemonQuiz(1);      // Génération 1
window.allQuizzes.trouver_pokemon_gen_2 = createPokemonQuiz(2);      // Génération 2
window.allQuizzes.trouver_pokemon_gen_3 = createPokemonQuiz(3);      // Génération 3
window.allQuizzes.trouver_pokemon_gen_4 = createPokemonQuiz(4);      // Génération 4
window.allQuizzes.trouver_pokemon_gen_5 = createPokemonQuiz(5);      // Génération 5
window.allQuizzes.trouver_pokemon_gen_6 = createPokemonQuiz(6);      // Génération 6
window.allQuizzes.trouver_pokemon_gen_7 = createPokemonQuiz(7);      // Génération 7
window.allQuizzes.trouver_pokemon_gen_8 = createPokemonQuiz(8);      // Génération 8
window.allQuizzes.trouver_pokemon_gen_9 = createPokemonQuiz(9);      // Génération 9
window.allQuizzes.trouver_pokemon_all  = createPokemonQuiz(null);    // Toutes générations

