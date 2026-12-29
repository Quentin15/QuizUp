const data = [
  // Ligue 1
  { nom: "AJ Auxerre", image: "https://a.espncdn.com/i/teamlogos/soccer/500/172.png" },
  { nom: "AS Monaco", image: "https://a.espncdn.com/i/teamlogos/soccer/500/174.png" },
  { nom: "Angers SCO", image: "https://a.espncdn.com/i/teamlogos/soccer/500/7868.png" },
  { nom: "Stade Brestois 29", image: "https://a.espncdn.com/i/teamlogos/soccer/500/6997.png" },
  { nom: "Le Havre AC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/3236.png" },
  { nom: "Le Mans FC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/2697.png" },
  { nom: "RC Lens", image: "https://a.espncdn.com/i/teamlogos/soccer/500/175.png" },
  { nom: "LOSC Lille", image: "https://a.espncdn.com/i/teamlogos/soccer/500/166.png" },
  { nom: "FC Lorient", image: "https://a.espncdn.com/i/teamlogos/soccer/500/273.png" },
  { nom: "Olympique Lyonnais", image: "https://a.espncdn.com/i/teamlogos/soccer/500/167.png" },
  { nom: "Olympique de Marseille", image: "https://a.espncdn.com/i/teamlogos/soccer/500/176.png" },
  { nom: "OGC Nice", image: "https://a.espncdn.com/i/teamlogos/soccer/500/2502.png" },
  { nom: "Paris FC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/6851.png" },
  { nom: "Paris Saint-Germain", image: "https://a.espncdn.com/i/teamlogos/soccer/500/160.png" },
  { nom: "Stade Rennais FC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/169.png" },
  { nom: "RC Strasbourg Alsace", image: "https://a.espncdn.com/i/teamlogos/soccer/500/180.png" },
  { nom: "Toulouse FC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/179.png" },
  { nom: "ESTAC Troyes", image: "https://a.espncdn.com/i/teamlogos/soccer/500/170.png" },

  // Ligue 2
  { nom: "AS Nancy-Lorraine", image: "https://a.espncdn.com/i/teamlogos/soccer/500/3267.png" },
  { nom: "FC Annecy", image: "https://a.espncdn.com/i/teamlogos/soccer/500/18066.png" },
  { nom: "US Boulogne", image: "https://a.espncdn.com/i/teamlogos/soccer/500/7869.png" },
  { nom: "Clermont Foot 63", image: "https://a.espncdn.com/i/teamlogos/soccer/500/3171.png" },
  { nom: "Dijon FCO", image: "https://a.espncdn.com/i/teamlogos/soccer/500/3170.png" },
  { nom: "USL Dunkerque", image: "https://a.espncdn.com/i/teamlogos/soccer/500/7732.png" },
  { nom: "Grenoble Foot 38", image: "https://a.espncdn.com/i/teamlogos/soccer/500/6994.png" },
  { nom: "EA Guingamp", image: "https://a.espncdn.com/i/teamlogos/soccer/500/171.png" },
  { nom: "FC Metz", image: "https://a.espncdn.com/i/teamlogos/soccer/500/177.png" },
  { nom: "Montpellier HSC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/274.png" },
  { nom: "FC Nantes", image: "https://a.espncdn.com/i/teamlogos/soccer/500/165.png" },
  { nom: "Pau FC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/10678.png" },
  { nom: "Red Star FC", image: "https://a.espncdn.com/i/teamlogos/soccer/500/11884.png" },
  { nom: "Rodez AF", image: "https://a.espncdn.com/i/teamlogos/soccer/500/7719.png" },
  { nom: "AS Saint-Étienne", image: "https://a.espncdn.com/i/teamlogos/soccer/500/178.png" },
  { nom: "FC Sochaux-Montbéliard", image: "https://a.espncdn.com/i/teamlogos/soccer/500/272.png" },
  { nom: "Stade Lavallois", image: "https://a.espncdn.com/i/teamlogos/soccer/500/3266.png" },
  { nom: "Stade de Reims", image: "https://a.espncdn.com/i/teamlogos/soccer/500/3243.png" }
];

registerImageQuiz("club_ligue_1_2_fr", {
  name: "Clubs français de Ligue 1 & Ligue 2",
  layout: "gd-img",
  question: "Quel est ce club ?",
  items: data,
  blur: true
});