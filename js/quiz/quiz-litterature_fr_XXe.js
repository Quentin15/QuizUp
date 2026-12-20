const data = [
    { nom: "Marcel Proust", livre: "À la recherche du temps perdu" },
    { nom: "Alain-Fournier", livre: "Le Grand Meaulnes" },
    { nom: "Guillaume Apollinaire", livre: "Alcools" },
    { nom: "André Gide", livre: "Les Faux-monnayeurs" },
    { nom: "Louis-Ferdinand Céline", livre: "Voyage au bout de la nuit" },
    { nom: "André Malraux", livre: "La Condition humaine" },
    { nom: "Albert Camus", livre: "L’Étranger" },
    { nom: "Vercors", livre: "Le Silence de la mer" },
    { nom: "Boris Vian", livre: "L’Écume des jours" },
    { nom: "Albert Camus", livre: "La Peste" },
    { nom: "Louis Aragon", livre: "Aurélien" },
    { nom: "Jacques Prévert", livre: "Paroles" },
    { nom: "Marguerite Duras", livre: "Moderato Cantabile" },
    { nom: "Jean Giono", livre: "Le Hussard sur le toit" },
    { nom: "Georges Perec", livre: "La Vie mode d’emploi" },
    { nom: "Albert Cohen", livre: "Belle du Seigneur" },
    { nom: "Marguerite Yourcenar", livre: "L’Œuvre au noir" },
    { nom: "François Mauriac", livre: "Thérèse Desqueyroux" },
    { nom: "Nathalie Sarraute", livre: "Tropismes" },
    { nom: "J. M. G. Le Clézio", livre: "Le Procès-verbal" },
    { nom: "Romain Gary", livre: "La Promesse de l’aube" },
    { nom: "Simone de Beauvoir", livre: "Les Mandarins" },
    { nom: "Raymond Queneau", livre: "Zazie dans le métro" },
    { nom: "Jean-Paul Sartre", livre: "La Nausée" },
    { nom: "Antoine de Saint-Exupéry", livre: "Le Petit Prince" },
    { nom: "Colette", livre: "Chéri" },
    { nom: "Jean Genet", livre: "Notre-Dame-des-Fleurs" },
    { nom: "Michel Butor", livre: "La Modification" },
    { nom: "Marguerite Yourcenar", livre: "Mémoires d’Hadrien" },
    { nom: "Saint-John Perse", livre: "Amers" },
    { nom: "Georges Bernanos", livre: "Sous le soleil de Satan" },
    { nom: "Roland Barthes", livre: "Le Degré zéro de l’écriture" },
    { nom: "René Char", livre: "Fureur et Mystère" },
    { nom: "Blaise Cendrars", livre: "Moravagine" },
    { nom: "Jean-Paul Sartre", livre: "L’Être et le Néant" },
    { nom: "Jean Anouilh", livre: "Antigone" },
    { nom: "Paul Valéry", livre: "Le Cimetière marin" },
    { nom: "André Breton", livre: "Nadja" },
    { nom: "Jean-Paul Sartre", livre: "Les Mots" },
    { nom: "Marguerite Duras", livre: "L’Amant" },
    { nom: "Claude Simon", livre: "La Route des Flandres" },
    { nom: "Jean Echenoz", livre: "Je m’en vais" },
    { nom: "Patrick Modiano", livre: "Rue des boutiques obscures" },
    { nom: "Hervé Bazin", livre: "Vipère au poing" },
    { nom: "Jean-Marie Gustave Le Clézio", livre: "Désert" },
    { nom: "Annie Ernaux", livre: "La Place" },
    { nom: "Michel Houellebecq", livre: "Les Particules élémentaires" },
    { nom: "Romain Gary", livre: "La Vie devant soi" },
    { nom: "Samuel Beckett", livre: "En attendant Godot" },
    { nom: "Françoise Sagan", livre: "Bonjour tristesse" },
    { nom: "Jean Giraudoux", livre: "La Guerre de Troie n’aura pas lieu" }
];

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.litterature_fr_XXe = {
    name: "Littérature française du XXe siècle",
    async generateQuizQuestions() {
        if (!window.allQuizzes.litterature_fr_XXe._livre) {
            window.allQuizzes.litterature_fr_XXe._livre = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.litterature_fr_XXe._livre,
            {
                getQuestion: l => `Qui a écrit <strong>${l.livre}</strong>`,
                getCorrectAnswer: l => l.nom,
                getWrongPool: (list, l) => list.map(l => l.nom)
            }
        );
    }
};
