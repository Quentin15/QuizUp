// https://www.rsssf.org/miscellaneous/europa-poy.html

const data = [
  { nom: "Karl-Heinz Rummenigge", lien: "https://fr.wikipedia.org/wiki/Karl-Heinz_Rummenigge" },
  { nom: "Paul Breitner", lien: "https://fr.wikipedia.org/wiki/Paul_Breitner" },
  { nom: "Bernd Schuster", lien: "https://fr.wikipedia.org/wiki/Bernd_Schuster" },
  { nom: "Paolo Rossi", lien: "https://fr.wikipedia.org/wiki/Paolo_Rossi_(football)" },
  { nom: "Alain Giresse", lien: "https://fr.wikipedia.org/wiki/Alain_Giresse" },
  { nom: "Zbigniew Boniek", lien: "https://fr.wikipedia.org/wiki/Zbigniew_Boniek" },
  { nom: "Michel Platini", lien: "https://fr.wikipedia.org/wiki/Michel_Platini" },
  { nom: "Kenny Dalglish", lien: "https://fr.wikipedia.org/wiki/Kenny_Dalglish" },
  { nom: "Allan Simonsen", lien: "https://fr.wikipedia.org/wiki/Allan_Simonsen" },
  { nom: "Jean Tigana", lien: "https://fr.wikipedia.org/wiki/Jean_Tigana" },
  { nom: "Preben Elkjær Larsen", lien: "https://fr.wikipedia.org/wiki/Preben_Elkj%C3%A6r_Larsen" },
  { nom: "Igor Belanov", lien: "https://fr.wikipedia.org/wiki/Igor_Belanov" },
  { nom: "Gary Lineker", lien: "https://fr.wikipedia.org/wiki/Gary_Lineker" },
  { nom: "Emilio Butragueño", lien: "https://fr.wikipedia.org/wiki/Emilio_Butrague%C3%B1o" },
  { nom: "Ruud Gullit", lien: "https://fr.wikipedia.org/wiki/Ruud_Gullit" },
  { nom: "Paulo Futre", lien: "https://fr.wikipedia.org/wiki/Paulo_Futre" },
  { nom: "Marco van Basten", lien: "https://fr.wikipedia.org/wiki/Marco_van_Basten" },
  { nom: "Frank Rijkaard", lien: "https://fr.wikipedia.org/wiki/Frank_Rijkaard" },
  { nom: "Franco Baresi", lien: "https://fr.wikipedia.org/wiki/Franco_Baresi" },
  { nom: "Lothar Matthäus", lien: "https://fr.wikipedia.org/wiki/Lothar_Matth%C3%A4us" },
  { nom: "Salvatore Schillaci", lien: "https://fr.wikipedia.org/wiki/Salvatore_Schillaci" },
  { nom: "Andreas Brehme", lien: "https://fr.wikipedia.org/wiki/Andreas_Brehme" },
  { nom: "Jean-Pierre Papin", lien: "https://fr.wikipedia.org/wiki/Jean-Pierre_Papin" },
  { nom: "Dejan Savićević", lien: "https://fr.wikipedia.org/wiki/Dejan_Savi%C4%87evi%C4%87" },
  { nom: "Hristo Stoitchkov", lien: "https://fr.wikipedia.org/wiki/Hristo_Stoitchkov" },
  { nom: "Dennis Bergkamp", lien: "https://fr.wikipedia.org/wiki/Dennis_Bergkamp" },
  { nom: "Roberto Baggio", lien: "https://fr.wikipedia.org/wiki/Roberto_Baggio" },
  { nom: "Éric Cantona", lien: "https://fr.wikipedia.org/wiki/%C3%89ric_Cantona" },
  { nom: "Paolo Maldini", lien: "https://fr.wikipedia.org/wiki/Paolo_Maldini" },
  { nom: "George Weah", lien: "https://fr.wikipedia.org/wiki/George_Weah" },
  { nom: "Jürgen Klinsmann", lien: "https://fr.wikipedia.org/wiki/J%C3%BCrgen_Klinsmann" },
  { nom: "Jari Litmanen", lien: "https://fr.wikipedia.org/wiki/Jari_Litmanen" },
  { nom: "Matthias Sammer", lien: "https://fr.wikipedia.org/wiki/Matthias_Sammer" },
  { nom: "Ronaldo", lien: "https://fr.wikipedia.org/wiki/Ronaldo", excluded: ["Cristiano Ronaldo"] },
  { nom: "Alan Shearer", lien: "https://fr.wikipedia.org/wiki/Alan_Shearer" },
  { nom: "Predrag Mijatović", lien: "https://fr.wikipedia.org/wiki/Predrag_Mijatovi%C4%87" },
  { nom: "Zinédine Zidane", lien: "https://fr.wikipedia.org/wiki/Zin%C3%A9dine_Zidane" },
  { nom: "Davor Šuker", lien: "https://fr.wikipedia.org/wiki/Davor_%C5%A0uker" },
  { nom: "Rivaldo", lien: "https://fr.wikipedia.org/wiki/Rivaldo" },
  { nom: "David Beckham", lien: "https://fr.wikipedia.org/wiki/David_Beckham" },
  { nom: "Andriy Chevtchenko", lien: "https://fr.wikipedia.org/wiki/Andriy_Chevtchenko" },
  { nom: "Luís Figo", lien: "https://fr.wikipedia.org/wiki/Lu%C3%ADs_Figo" },
  { nom: "Michael Owen", lien: "https://fr.wikipedia.org/wiki/Michael_Owen_(football)" },
  { nom: "Raúl", lien: "https://fr.wikipedia.org/wiki/Ra%C3%BAl_(football)" },
  { nom: "Oliver Kahn", lien: "https://fr.wikipedia.org/wiki/Oliver_Kahn" },
  { nom: "Roberto Carlos", lien: "https://fr.wikipedia.org/wiki/Roberto_Carlos_(football)" },
  { nom: "Pavel Nedvěd", lien: "https://fr.wikipedia.org/wiki/Pavel_Nedv%C4%9Bd" },
  { nom: "Thierry Henry", lien: "https://fr.wikipedia.org/wiki/Thierry_Henry" },
  { nom: "Deco", lien: "https://fr.wikipedia.org/wiki/Deco" },
  { nom: "Ronaldinho", lien: "https://fr.wikipedia.org/wiki/Ronaldinho" },
  { nom: "Frank Lampard", lien: "https://fr.wikipedia.org/wiki/Frank_Lampard" },
  { nom: "Steven Gerrard", lien: "https://fr.wikipedia.org/wiki/Steven_Gerrard" },
  { nom: "Fabio Cannavaro", lien: "https://fr.wikipedia.org/wiki/Fabio_Cannavaro" },
  { nom: "Gianluigi Buffon", lien: "https://fr.wikipedia.org/wiki/Gianluigi_Buffon" },
  { nom: "Kaká", lien: "https://fr.wikipedia.org/wiki/Kak%C3%A1" },
  { nom: "Cristiano Ronaldo", lien: "https://fr.wikipedia.org/wiki/Cristiano_Ronaldo", excluded: ["Ronaldo"] },
  { nom: "Lionel Messi", lien: "https://fr.wikipedia.org/wiki/Lionel_Messi" },
  { nom: "Fernando Torres", lien: "https://fr.wikipedia.org/wiki/Fernando_Torres" },
  { nom: "Xavi", lien: "https://fr.wikipedia.org/wiki/Xavi" },
  { nom: "Andrés Iniesta", lien: "https://fr.wikipedia.org/wiki/Andr%C3%A9s_Iniesta" },
  { nom: "Franck Ribéry", lien: "https://fr.wikipedia.org/wiki/Franck_Rib%C3%A9ry" },
  { nom: "Manuel Neuer", lien: "https://fr.wikipedia.org/wiki/Manuel_Neuer" },
  { nom: "Neymar", lien: "https://fr.wikipedia.org/wiki/Neymar" },
  { nom: "Antoine Griezmann", lien: "https://fr.wikipedia.org/wiki/Antoine_Griezmann" },
  { nom: "Luka Modrić", lien: "https://fr.wikipedia.org/wiki/Luka_Modri%C4%87" },
  { nom: "Virgil van Dijk", lien: "https://fr.wikipedia.org/wiki/Virgil_van_Dijk" },
  { nom: "Robert Lewandowski", lien: "https://fr.wikipedia.org/wiki/Robert_Lewandowski" },
  { nom: "Jorginho", lien: "https://fr.wikipedia.org/wiki/Jorginho_(football,_1991)" },
  { nom: "Karim Benzema", lien: "https://fr.wikipedia.org/wiki/Karim_Benzema" },
  { nom: "Sadio Mané", lien: "https://fr.wikipedia.org/wiki/Sadio_Man%C3%A9" },
  { nom: "Kevin De Bruyne", lien: "https://fr.wikipedia.org/wiki/Kevin_De_Bruyne" },
  { nom: "Erling Haaland", lien: "https://fr.wikipedia.org/wiki/Erling_Haaland" },
  { nom: "Kylian Mbappé", lien: "https://fr.wikipedia.org/wiki/Kylian_Mbapp%C3%A9" },
  { nom: "Rodri", lien: "https://fr.wikipedia.org/wiki/Rodri_(football,_1996)" },
  { nom: "Vinícius Júnior", lien: "https://fr.wikipedia.org/wiki/Vin%C3%ADcius_J%C3%BAnior" },
  { nom: "Jude Bellingham", lien: "https://fr.wikipedia.org/wiki/Jude_Bellingham" }
];

const baseUrl = 'https://fr.wikipedia.org/api/rest_v1/page/summary/';

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.ballon_or_1980_2024 = {
  name: "Trouver les joueurs du podium au ballon d'or (1980 – 2024)",
  layout: "gd-img",
  async generateQuizQuestions() {
    if (!window.allQuizzes.ballon_or_1980_2024.foot) {
      // Récupère toutes les images en parallèle depuis l'API Wikipédia
      const enriched = await Promise.all(
        data.map(async player => ({
          ...player,
          image: await fetchWikiImage(player.lien)
        }))
      );
      // On garde uniquement les joueurs pour lesquels une image a été trouvée
      window.allQuizzes.ballon_or_1980_2024.foot = enriched.filter(p => p.image);
    }

    window.quizQuestions = generateQuiz(
      window.allQuizzes.ballon_or_1980_2024.foot,
      {
        getQuestion: () => "Qui est-ce ?",
        getCorrectAnswer: foot => foot.nom,
        getWrongPool: (list, personnage) => {
                    return list
                        .map(i => i.nom)
                        .filter(nom => nom !== personnage.nom && 
                                      !(personnage.excluded || []).includes(nom));
                },
        getImage: foot => foot.image
      }
    );
  }
};