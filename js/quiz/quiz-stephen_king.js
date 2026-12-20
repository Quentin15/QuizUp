const data = [
    { question: "Quel est le premier roman publié par Stephen King ?", correct: "Carrie", wrongs: ["Shining", "Salem", "Le Fléau"] },
    { question: "Sous quel pseudonyme Stephen King a-t-il publié plusieurs romans ?", correct: "Richard Bachman", wrongs: ["Robert Galbraith", "Dean Koontz", "Peter Straub"] },
    { question: "Dans quel roman trouve-t-on le personnage du clown Grippe-Sou ?", correct: "Ça", wrongs: ["Simetierre", "Shining", "Misery"] },
    { question: "Quel roman raconte l'histoire d'un écrivain séquestré par une admiratrice ?", correct: "Misery", wrongs: ["Jessie", "Docteur Sleep", "Bazaar"] },
    { question: "Quelle saga de fantasy a été écrite par Stephen King ?", correct: "La Tour Sombre", wrongs: ["Harry Potter", "Le Seigneur des Anneaux", "A la croisée des mondes"] },
    { question: "Dans quel État américain Stephen King est-il né ?", correct: "Maine", wrongs: ["Texas", "Californie", "New York"] },
    { question: "Quel animal est au centre du roman Cujo ?", correct: "Un chien", wrongs: ["Un chat", "Un cheval", "Un serpent"] },
    { question: "Comment se nomme la femme de Stephen King ?", correct: "Tabitha King", wrongs: ["Carrie King", "Susan King", "Mary King"] },
    { question: "Quel roman de Stephen King met en scène un hôtel hanté appelé l’Overlook ?", correct: "Shining", wrongs: ["Cujo", "Christine", "Simetierre"] },
    { question: "En quelle année Stephen King a-t-il publié son premier roman, Carrie ?", correct: 1974, wrongs: generateUniqueArrayWithCorrect(4,1974,1965,1982,1) },
    { question: "De quel roman Stephen King a-t-il jeté les premières pages à la poubelle avant d'être récupérées par sa femme ?", correct: "Carrie", wrongs: ["Shining", "Simetierre", "Le Fléau"] },
    { question: "Dans quel roman une voiture tue-t-elle ses propriétaires ?", correct: "Christine", wrongs: ["Cujo", "Carrie", "Docteur Sleep"] },
    {question:"En quelle année Stephen King est-il né ?", correct:1947, wrongs: generateUniqueArrayWithCorrect(4,1947,1939,1958,1)},
    {question:"Combien d'enfants Stephen King a-t-il ?", correct:3, wrongs:generateUniqueArrayWithCorrect(4,3,1,5,1)},
    {question:"Quel évènement a marqué Stephen King le 19 juin 1999 ?", correct:"Il a été percuté par une camionnette", wrongs:["Il est devenu papa", "Il a pris sa retraite littéraire","Il a reçu le prix Pulitzer"]},
    { question: "Quel prix prestigieux Stephen King a-t-il reçu en 2003 ?", correct: "National Book Award", wrongs: ["Prix Hugo", "Prix Pulitzer", "Prix Nobel de littérature"] },
    { question: "Quel est le métier de Stephen King avant d’être écrivain à plein temps ?", correct: "Professeur d’anglais", wrongs: ["Journaliste", "Médecin", "Avocat"] },
    { question: "Quel est le nom du groupe d’enfants dans Ça ?", correct: "Le Club des Ratés", wrongs: ["Les Justiciers", "Les Veilleurs", "La Brigade des Ombres"] },
    { question: "Quel personnage de Misery séquestre l’écrivain Paul Sheldon ?", correct: "Annie Wilkes", wrongs: ["Beverly Marsh", "Carrie White", "Dolores Claiborne"] },
    { question: "Quel roman de Stephen King se déroule sous un dôme mystérieux ?", correct: "Dôme", wrongs: ["Simetierre", "Le Fléau", "Charlie"] },
    { question: "Dans La Tempête du siècle, quel est le nom du mystérieux antagoniste ?", correct: "André Linoge", wrongs: ["Randall Flagg", "Leland Gaunt", "George Stark"] },
    { question: "Dans quel roman une ville est-elle assiégée par des vampires ?", correct: "Salem", wrongs: ["Le Fléau", "Désolation", "Dôme"] },
    { question: "Dans Jessie, que se passe-t-il après que la protagoniste est menottée au lit ?", correct: "Son mari meurt subitement", wrongs: ["Elle est kidnappée", "La maison prend feu", "Elle s'évanouit"] },
    { question: "Dans Sac d’os, quel est le métier du personnage principal ?", correct: "Écrivain", wrongs: ["Avocat", "Médecin", "Policier"] },
    { question: "Quel lien a Docteur Sleep avec Shining ?", correct: "C'est la suite de Shining", wrongs: ["C'est un préquel", "Aucun lien", "C'est une adaptation cinématographique"] },
    { question: "Dans 22/11/63, quel événement historique le héros tente-t-il d’empêcher ?", correct: "L’assassinat de John F. Kennedy", wrongs: ["La guerre du Vietnam", "La chute du mur de Berlin", "L’attentat du 11 septembre"] },
    { question: "Dans La Ligne verte, quel prisonnier possède un pouvoir de guérison ?", correct: "John Coffey", wrongs: ["Paul Edgecombe", "Percy Wetmore", "Eduard Delacroix"] },
    { question: "Dans Bazaar, quel est le nom du mystérieux propriétaire du magasin ?", correct: "Leland Gaunt", wrongs: ["Randall Flagg", "George Stark", "Greg Stillson"] },
    { question: "Quel est le titre original du roman Simetierre ?", correct: "Pet Sematary", wrongs: ["Cemetery Dance", "Dead Zone", "The Stand"] },
    { question: "Dans quel roman Stephen King imagine-t-il un concours de marche mortelle organisé par un gouvernement totalitaire ?", correct: "Marche ou crève", wrongs: ["Running Man", "Le Fléau", "Dôme"] },
    { question: "Dans quel roman Stephen King met-il en scène un homme qui peut voir l’avenir après un accident ?", correct: "Dead Zone", wrongs: ["Simetierre", "Le Corps", "Sac d’os"] },
    { question: "Dans Désolation, quel est le nom de la force maléfique ?", correct: "Tak", wrongs: ["Tok", "Telak", "Tanok"] }

]

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.stephen_king = {
    name: "Stephen King",
    async generateQuizQuestions() {
        if (!window.allQuizzes.stephen_king._questionsList) {
            window.allQuizzes.stephen_king._questionsList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.stephen_king._questionsList,
            {
                getQuestion: q => q.question,
                getCorrectAnswer: q => q.correct,
                getWrongPool: (qList,q) => q.wrongs
            }
        );
    }
};