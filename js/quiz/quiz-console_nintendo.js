const data = [
  { nom: "Color TV-Game", image: "7/7e/Nintendo-Color-TV-Game-Blockbreaker-FL.png" },
  { nom: "Famicom", image: "4/4c/Nintendo-Famicom-Console-Set-FL.png" },
  { nom: "Nintendo Entertainment System", image: "b/b2/NES-Console-Set.png" },
  { nom: "Nintendo Entertainment System Top Loader", image: "e/e0/NES-101-Console-Set.jpg" },
  { nom: "Super Nintendo Entertainment System", image: "8/82/USA-SNES_-_JPN-SuperFamicom.png" },
  { nom: "Nintendo 64", image: "0/02/N64-Console-Set.png" },
  { nom: "GameCube", image: "2/2b/GameCube-Console-Set.png" },
  { nom: "iQue Player", image: "0/03/Nintendo-N64-iQue-Player-FL.png" },
  { nom: "Wii", image: "f/f3/Wii-Console.png" },
  { nom: "Wii U", image: "4/4a/Wii_U_Console_and_Gamepad.png" },
  { nom: "Game and Watch", image: "9/95/Game%26watch-donkey-kong-2.jpg" },
  { nom: "Game Boy", image: "8/8f/Game-Boy-Original.jpg" },
  { nom: "Virtual Boy", image: "1/1d/Virtual-Boy-Set.png" },
  { nom: "Game Boy Color", image: "3/35/Nintendo-Game-Boy-Color-FL.png" },
  { nom: "Pokémon Pikachu", image: "e/e8/Pok%C3%A9mon_Pikachu_digital_pet.JPG" },
  { nom: "Game Boy Advance", image: "7/7d/Nintendo-Game-Boy-Advance-Purple-FL.jpg" },
  { nom: "Pokémon Mini", image: "c/c3/Pok%C3%A9mon_mini_system.jpg" },
  { nom: "Game Boy Advance SP", image: "a/a1/Game-Boy-Advance-SP-Mk1-Blue.jpg" },
  { nom: "Nintendo DS", image: "a/a3/Nintendo-DS-Fat-Blue.png" },
  { nom: "Game Boy Micro", image: "2/27/Game-Boy-Micro.png" },
  { nom: "Nintendo DS Lite", image: "c/c4/DSLite_white_trans.png" },
  { nom: "Nintendo DSi XL", image: "d/d5/Nintendo-DSi-XL-Burg.png" },
  { nom: "Nintendo 3DS", image: "0/0a/Nintendo-3DS-AquaOpen.png" },
  { nom: "Nintendo 2DS", image: "d/d7/Nintendo-2DS-angle.png" },
  { nom: "New Nintendo 3DS", image: "a/a1/New_Nintendo_3DS.png" },
  { nom: "New Nintendo 2DS XL", image: "a/a1/New_Nintendo_2ds_XL.png" },
  { nom: "Nintendo Switch Lite", image: "b/b0/Nintendo_Switch_Lite_representation.png" },
  { nom: "Nintendo Switch 2", image: "f/f2/Nintendo_Switch_2-Spieleequipment_20250605.png" }
];

const baseUrl = 'https://upload.wikimedia.org/wikipedia/commons/'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.console_nintendo = {
    name: "Trouver la console Nintendo",
    async generateQuizQuestions() {
        // S'assure que la liste des personnages est chargée
        if (!window.allQuizzes.console_nintendo._personnageList) {
            window.allQuizzes.console_nintendo._personnageList = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.console_nintendo._personnageList,
            {
                getQuestion: () => "Quel est le nom de cette console ?",
                getCorrectAnswer: personnage => personnage.nom,
                getWrongPool: list => list.map(i => i.nom),
                getImage: personnage => (`${baseUrl}${personnage.image}`)
            }
        );
    }
};