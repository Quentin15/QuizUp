const OFFICIAL_COUNTRY_CODES = [
  "af","al","dz","ad","ao","ag","ar","am","au","at","az","bs","bh","bd","bb","by","be","bz","bj","bt","bo","ba","bw","br","bn","bg","bf","bi","cv","kh","cm","ca","cf","td","cl","cn","co","km","cd","cg","cr","ci","hr","cu","cy","cz","dk","dj","dm","do","ec","eg","sv","gq","er","ee","sz","et","fj","fi","fr","ga","gm","ge","de","gh","gr","gd","gt","gn","gw","gy","ht","hn","hu","is","in","id","ir","iq","ie","il","it","jm","jp","jo","kz","ke","ki","kp","kr","kw","kg","la","lv","lb","ls","lr","ly","li","lt","lu","mk","mg","mw","my","mv","ml","mt","mh","mr","mu","mx","fm","md","mc","mn","me","ma","mz","mm","na","nr","np","nl","nz","ni","ne","ng","no","om","pk","pw","ps","pa","pg","py","pe","ph","pl","pt","qa","ro","ru","rw","kn","lc","vc","ws","sm","st","sa","sn","rs","sc","sl","sg","sk","si","sb","so","za","ss","es","lk","sd","sr","se","ch","sy","tw","tj","tz","th","tl","tg","to","tt","tn","tr","tm","tv","ug","ua","ae","gb","us","uy","uz","vu","va","ve","vn","ye","zm","zw","xk"
];

const capitalesFr = {
  "Abu Dhabi": "Abou Dabi",
  "Addis Ababa": "Addis-Abeba",
  "Algiers": "Alger",
  "Andorra la Vella": "Andorre-la-Vieille",
  "Ashgabat": "Achgabat",
  "Athens": "Athènes",
  "Baghdad": "Bagdad",
  "Baku": "Bakou",
  "Beijing": "Pékin",
  "Beirut": "Beyrouth",
  "Bern": "Berne",
  "Bishkek": "Bichkek",
  "Bogotá": "Bogota",
  "Brussels": "Bruxelles",
  "Bucharest": "Bucarest",
  "Cairo": "Le Caire",
  "Chisinau": "Chișinău",
  "Copenhagen": "Copenhague",
  "Damascus": "Damas",
  "Dhaka": "Dacca",
  "Dushanbe": "Douchanbé",
  "Guatemala City": "Guatemala",
  "Hanoi": "Hanoï",
  "Havana": "La Havane",
  "Jerusalem": "Jérusalem",
  "Juba": "Djouba",
  "Kabul": "Kaboul",
  "Kathmandu": "Katmandou",
  "Kuwait City": "Koweït",
  "Kyiv": "Kiev",
  "Lisbon": "Lisbonne",
  "London": "Londres",
  "Male": "Malé",
  "Manila": "Manille",
  "Mexico City": "Mexico",
  "Mogadishu": "Mogadiscio",
  "Moscow": "Moscou",
  "Muscat": "Mascate",
  "Nicosia": "Nicosie",
  "Nuku'alofa": "Nukualofa",
  "Panama City": "Panama",
  "Port Louis": "Port-Louis",
  "Port Vila": "Port-Vila",
  "Port of Spain": "Port-d'Espagne",
  "Riyadh": "Riyad",
  "Saint George's": "Saint-Georges",
  "San Marino": "Saint-Marin",
  "Sana'a": "Sanaa",
  "Santo Domingo": "Saint-Domingue",
  "Sao Tome": "Sao Tomé",
  "Seoul": "Séoul",
  "Singapore": "Singapour",
  "South Tarawa": "Tarawa-Sud",
  "Tashkent": "Tachkent",
  "Tbilisi": "Tbilissi",
  "Tehran": "Téhéran",
  "Thimphu": "Thimphou",
  "Ulaanbaatar": "Oulan-Bator",
  "Valletta": "La Valette",
  "Vatican City": "Vatican",
  "Vienna": "Vienne",
  "Warsaw": "Varsovie",
  "Washington, D.C.": "Washington",
  "Yerevan": "Erevan",
};



const paysAvecDeterminant = {
  "Afghanistan": "de l'Afghanistan",
  "Afrique du Sud": "de l'Afrique du Sud",
  "Albanie": "de l'Albanie",
  "Algérie": "de l'Algérie",
  "Allemagne": "de l'Allemagne",
  "Andorre": "d'Andorre",
  "Angola": "d'Angola",
  "Antigua-et-Barbuda": "d'Antigua-et-Barbuda",
  "Arabie saoudite": "de l'Arabie saoudite",
  "Argentine": "de l'Argentine",
  "Arménie": "de l'Arménie",
  "Australie": "de l'Australie",
  "Autriche": "de l'Autriche",
  "Azerbaïdjan": "de l'Azerbaïdjan",
  "Bahamas": "des Bahamas",
  "Bahreïn": "du Bahreïn",
  "Bangladesh": "du Bangladesh",
  "Barbade": "de la Barbade",
  "Belgique": "de la Belgique",
  "Belize": "du Belize",
  "Bénin": "du Bénin",
  "Bhoutan": "du Bhoutan",
  "Biélorussie": "de la Biélorussie",
  "Birmanie": "de la Birmanie",
  "Bolivie": "de la Bolivie",
  "Bosnie-Herzégovine": "de la Bosnie-Herzégovine",
  "Botswana": "du Botswana",
  "Brésil": "du Brésil",
  "Brunei": "du Brunei",
  "Bulgarie": "de la Bulgarie",
  "Burkina Faso": "du Burkina Faso",
  "Burundi": "du Burundi",
  "Cambodge": "du Cambodge",
  "Cameroun": "du Cameroun",
  "Canada": "du Canada",
  "Cap-Vert": "du Cap-Vert",
  "Chili": "du Chili",
  "Chine": "de la Chine",
  "Chypre": "de Chypre",
  "Colombie": "de la Colombie",
  "Comores": "des Comores",
  "Congo": "du Congo",
  "Corée du Nord": "de la Corée du Nord",
  "Corée du Sud": "de la Corée du Sud",
  "Costa Rica": "du Costa Rica",
  "Côte d'Ivoire": "de la Côte d'Ivoire",
  "Croatie": "de la Croatie",
  "Cuba": "de Cuba",
  "Danemark": "du Danemark",
  "Djibouti": "de Djibouti",
  "Dominique": "de la Dominique",
  "Égypte": "de l'Égypte",
  "Émirats arabes unis": "des Émirats arabes unis",
  "Équateur": "de l'Équateur",
  "Érythrée": "de l'Érythrée",
  "Espagne": "de l'Espagne",
  "Estonie": "de l'Estonie",
  "Eswatini": "de l'Eswatini",
  "États-Unis": "des États-Unis",
  "Éthiopie": "de l'Éthiopie",
  "Fidji": "des Fidji",
  "Finlande": "de la Finlande",
  "France": "de la France",
  "Gabon": "du Gabon",
  "Gambie": "de la Gambie",
  "Géorgie": "de la Géorgie",
  "Ghana": "du Ghana",
  "Grèce": "de la Grèce",
  "Grenade": "de la Grenade",
  "Guatemala": "du Guatemala",
  "Guinée": "de la Guinée",
  "Guinée-Bissau": "de la Guinée-Bissau",
  "Guinée équatoriale": "de la Guinée équatoriale",
  "Guyana": "du Guyana",
  "Haïti": "d'Haïti",
  "Honduras": "du Honduras",
  "Hongrie": "de la Hongrie",
  "Inde": "de l'Inde",
  "Indonésie": "de l'Indonésie",
  "Irak": "de l'Irak",
  "Iran": "de l'Iran",
  "Irlande": "de l'Irlande",
  "Islande": "de l'Islande",
  "Israël": "d'Israël",
  "Italie": "de l'Italie",
  "Jamaïque": "de la Jamaïque",
  "Japon": "du Japon",
  "Jordanie": "de la Jordanie",
  "Kazakhstan": "du Kazakhstan",
  "Kenya": "du Kenya",
  "Kirghizistan": "du Kirghizistan",
  "Kiribati": "des Kiribati",
  "Kosovo": "du Kosovo",
  "Koweït": "du Koweït",
  "Laos": "du Laos",
  "Lesotho": "du Lesotho",
  "Lettonie": "de la Lettonie",
  "Liban": "du Liban",
  "Libéria": "du Libéria",
  "Libye": "de la Libye",
  "Liechtenstein": "du Liechtenstein",
  "Lituanie": "de la Lituanie",
  "Luxembourg": "du Luxembourg",
  "Macédoine du Nord": "de la Macédoine du Nord",
  "Madagascar": "de Madagascar",
  "Malaisie": "de la Malaisie",
  "Malawi": "du Malawi",
  "Maldives": "des Maldives",
  "Mali": "du Mali",
  "Malte": "de Malte",
  "Maroc": "du Maroc",
  "Îles Marshall": "des Îles Marshall",
  "Maurice": "de Maurice",
  "Mauritanie": "de la Mauritanie",
  "Mexique": "du Mexique",
  "Micronésie": "des États fédérés de Micronésie",
  "Moldavie": "de la Moldavie",
  "Monaco": "de Monaco",
  "Mongolie": "de la Mongolie",
  "Monténégro": "du Monténégro",
  "Mozambique": "du Mozambique",
  "Namibie": "de la Namibie",
  "Nauru": "de Nauru",
  "Népal": "du Népal",
  "Nicaragua": "du Nicaragua",
  "Niger": "du Niger",
  "Nigeria": "du Nigeria",
  "Norvège": "de la Norvège",
  "Nouvelle-Zélande": "de la Nouvelle-Zélande",
  "Oman": "d'Oman",
  "Ouganda": "de l'Ouganda",
  "Ouzbékistan": "de l'Ouzbékistan",
  "Pakistan": "du Pakistan",
  "Palaos": "des Palaos",
  "Palestine": "de la Palestine",
  "Panama": "du Panama",
  "Papouasie-Nouvelle-Guinée": "de la Papouasie-Nouvelle-Guinée",
  "Paraguay": "du Paraguay",
  "Pays-Bas": "des Pays-Bas",
  "Pérou": "du Pérou",
  "Philippines": "des Philippines",
  "Pologne": "de la Pologne",
  "Portugal": "du Portugal",
  "Qatar": "du Qatar",
  "République centrafricaine": "de la République centrafricaine",
  "République démocratique du Congo": "de la République démocratique du Congo",
  "République dominicaine": "de la République dominicaine",
  "Roumanie": "de la Roumanie",
  "Royaume-Uni": "du Royaume-Uni",
  "Russie": "de la Russie",
  "Rwanda": "du Rwanda",
  "Saint-Christophe-et-Niévès": "de Saint-Christophe-et-Niévès",
  "Sainte-Lucie": "de Sainte-Lucie",
  "Saint-Marin": "de Saint-Marin",
  "Saint-Vincent-et-les-Grenadines": "de Saint-Vincent-et-les-Grenadines",
  "Îles Salomon": "des Îles Salomon",
  "Salvador": "du Salvador",
  "Samoa": "des Samoa",
  "Sao Tomé-et-Principe": "de Sao Tomé-et-Principe",
  "Sénégal": "du Sénégal",
  "Serbie": "de la Serbie",
  "Seychelles": "des Seychelles",
  "Sierra Leone": "de la Sierra Leone",
  "Singapour": "de Singapour",
  "Slovaquie": "de la Slovaquie",
  "Slovénie": "de la Slovénie",
  "Somalie": "de la Somalie",
  "Soudan": "du Soudan",
  "Soudan du Sud": "du Soudan du Sud",
  "Sri Lanka": "du Sri Lanka",
  "Suède": "de la Suède",
  "Suisse": "de la Suisse",
  "Suriname": "du Suriname",
  "Syrie": "de la Syrie",
  "Tadjikistan": "du Tadjikistan",
  "Taïwan": "de Taïwan",
  "Tanzanie": "de la Tanzanie",
  "Tchad": "du Tchad",
  "Tchéquie": "de la Tchéquie",
  "Thaïlande": "de la Thaïlande",
  "Timor oriental": "du Timor oriental",
  "Togo": "du Togo",
  "Tonga": "des Tonga",
  "Trinité-et-Tobago": "de Trinité-et-Tobago",
  "Tunisie": "de la Tunisie",
  "Turkménistan": "du Turkménistan",
  "Turquie": "de la Turquie",
  "Tuvalu": "des Tuvalu",
  "Ukraine": "de l'Ukraine",
  "Uruguay": "de l'Uruguay",
  "Vanuatu": "du Vanuatu",
  "Vatican": "du Vatican",
  "Venezuela": "du Venezuela",
  "Viêt Nam": "du Viêt Nam",
  "Yémen": "du Yémen",
  "Zambie": "de la Zambie",
  "Zimbabwe": "du Zimbabwe"
};


const COUNTRY_NAME_CORRECTIONS = {
  "Surinam": "Suriname",
  "Swaziland": "Eswatini",
  "Liberia": "Libéria",
  "Cité du Vatican": "Vatican",
  "Îles du Cap-Vert": "Cap-Vert",
  "Nigéria": "Nigeria",
  "Arabie Saoudite": "Arabie saoudite",
  "Île Maurice": "Maurice",
  "Congo (Rép. dém.)": "République démocratique du Congo",
  "Palaos (Palau)": "Palaos",
  "São Tomé et Príncipe": "Sao Tomé-et-Principe"
};

const nomsPays = {
  "Afghanistan": "Afghanistan",
  "Albania": "Albanie",
  "Algeria": "Algérie",
  "Andorra": "Andorre",
  "Angola": "Angola",
  "Antigua and Barbuda": "Antigua-et-Barbuda",
  "Argentina": "Argentine",
  "Armenia": "Arménie",
  "Australia": "Australie",
  "Austria": "Autriche",
  "Azerbaijan": "Azerbaïdjan",
  "Bahamas": "Bahamas",
  "Bahrain": "Bahreïn",
  "Bangladesh": "Bangladesh",
  "Barbados": "Barbade",
  "Belarus": "Biélorussie",
  "Belgium": "Belgique",
  "Belize": "Belize",
  "Benin": "Bénin",
  "Bhutan": "Bhoutan",
  "Bolivia": "Bolivie",
  "Bosnia and Herzegovina": "Bosnie-Herzégovine",
  "Botswana": "Botswana",
  "Brazil": "Brésil",
  "Brunei": "Brunei",
  "Bulgaria": "Bulgarie",
  "Burkina Faso": "Burkina Faso",
  "Burundi": "Burundi",
  "Cabo Verde": "Cap-Vert",
  "Cambodia": "Cambodge",
  "Cameroon": "Cameroun",
  "Canada": "Canada",
  "Central African Republic": "République centrafricaine",
  "Chad": "Tchad",
  "Chile": "Chili",
  "China": "Chine",
  "Colombia": "Colombie",
  "Comoros": "Comores",
  "Democratic Republic of the Congo": "République démocratique du Congo",
  "Republic of the Congo": "République du Congo",
  "Costa Rica": "Costa Rica",
  "Ivory Coast": "Côte d'Ivoire",
  "Croatia": "Croatie",
  "Cuba": "Cuba",
  "Cyprus": "Chypre",
  "Czechia": "Tchéquie",
  "Denmark": "Danemark",
  "Djibouti": "Djibouti",
  "Dominica": "Dominique",
  "Dominican Republic": "République dominicaine",
  "Ecuador": "Équateur",
  "Egypt": "Égypte",
  "El Salvador": "Salvador",
  "Equatorial Guinea": "Guinée équatoriale",
  "Eritrea": "Érythrée",
  "Estonia": "Estonie",
  "Eswatini": "Eswatini",
  "Ethiopia": "Éthiopie",
  "Fiji": "Fidji",
  "Finland": "Finlande",
  "France": "France",
  "Gabon": "Gabon",
  "Gambia": "Gambie",
  "Georgia": "Géorgie",
  "Germany": "Allemagne",
  "Ghana": "Ghana",
  "Greece": "Grèce",
  "Grenada": "Grenade",
  "Guatemala": "Guatemala",
  "Guinea": "Guinée",
  "Guinea-Bissau": "Guinée-Bissau",
  "Guyana": "Guyane",
  "Haiti": "Haïti",
  "Honduras": "Honduras",
  "Hungary": "Hongrie",
  "Iceland": "Islande",
  "India": "Inde",
  "Indonesia": "Indonésie",
  "Iran": "Iran",
  "Iraq": "Irak",
  "Ireland": "Irlande",
  "Israel": "Israël",
  "Italy": "Italie",
  "Jamaica": "Jamaïque",
  "Japan": "Japon",
  "Jordan": "Jordanie",
  "Kazakhstan": "Kazakhstan",
  "Kenya": "Kenya",
  "Kiribati": "Kiribati",
  "North Korea": "Corée du Nord",
  "South Korea": "Corée du Sud",
  "Kuwait": "Koweït",
  "Kyrgyzstan": "Kirghizistan",
  "Laos": "Laos",
  "Latvia": "Lettonie",
  "Lebanon": "Liban",
  "Lesotho": "Lesotho",
  "Liberia": "Libéria",
  "Libya": "Libye",
  "Liechtenstein": "Liechtenstein",
  "Lithuania": "Lituanie",
  "Luxembourg": "Luxembourg",
  "North Macedonia": "Macédoine du Nord",
  "Madagascar": "Madagascar",
  "Malawi": "Malawi",
  "Malaysia": "Malaisie",
  "Maldives": "Maldives",
  "Mali": "Mali",
  "Malta": "Malte",
  "Marshall Islands": "Îles Marshall",
  "Mauritania": "Mauritanie",
  "Mauritius": "Maurice",
  "Mexico": "Mexique",
  "Micronesia": "Micronésie",
  "Moldova": "Moldavie",
  "Monaco": "Monaco",
  "Mongolia": "Mongolie",
  "Montenegro": "Monténégro",
  "Morocco": "Maroc",
  "Mozambique": "Mozambique",
  "Myanmar": "Myanmar",
  "Namibia": "Namibie",
  "Nauru": "Nauru",
  "Nepal": "Népal",
  "Netherlands": "Pays-Bas",
  "New Zealand": "Nouvelle-Zélande",
  "Nicaragua": "Nicaragua",
  "Niger": "Niger",
  "Nigeria": "Nigéria",
  "Norway": "Norvège",
  "Oman": "Oman",
  "Pakistan": "Pakistan",
  "Palau": "Palaos",
  "Palestine": "Palestine",
  "Panama": "Panama",
  "Papua New Guinea": "Papouasie-Nouvelle-Guinée",
  "Paraguay": "Paraguay",
  "Peru": "Pérou",
  "Philippines": "Philippines",
  "Poland": "Pologne",
  "Portugal": "Portugal",
  "Qatar": "Qatar",
  "Romania": "Roumanie",
  "Russia": "Russie",
  "Rwanda": "Rwanda",
  "Saint Kitts and Nevis": "Saint-Christophe-et-Niévès",
  "Saint Lucia": "Sainte-Lucie",
  "Saint Vincent and the Grenadines": "Saint-Vincent-et-les-Grenadines",
  "Samoa": "Samoa",
  "San Marino": "Saint-Marin",
  "Sao Tome and Principe": "Sao Tomé-et-Principe",
  "Saudi Arabia": "Arabie saoudite",
  "Senegal": "Sénégal",
  "Serbia": "Serbie",
  "Seychelles": "Seychelles",
  "Sierra Leone": "Sierra Leone",
  "Singapore": "Singapour",
  "Slovakia": "Slovaquie",
  "Slovenia": "Slovénie",
  "Solomon Islands": "Îles Salomon",
  "Somalia": "Somalie",
  "South Africa": "Afrique du Sud",
  "South Sudan": "Soudan du Sud",
  "Spain": "Espagne",
  "Sri Lanka": "Sri Lanka",
  "Sudan": "Soudan",
  "Suriname": "Suriname",
  "Sweden": "Suède",
  "Switzerland": "Suisse",
  "Syria": "Syrie",
  "Taiwan": "Taïwan",
  "Tajikistan": "Tadjikistan",
  "Tanzania": "Tanzanie",
  "Thailand": "Thaïlande",
  "Timor-Leste": "Timor oriental",
  "Togo": "Togo",
  "Tonga": "Tonga",
  "Trinidad and Tobago": "Trinité-et-Tobago",
  "Tunisia": "Tunisie",
  "Turkey": "Turquie",
  "Turkmenistan": "Turkménistan",
  "Tuvalu": "Tuvalu",
  "Uganda": "Ouganda",
  "Ukraine": "Ukraine",
  "United Arab Emirates": "Émirats arabes unis",
  "United Kingdom": "Royaume-Uni",
  "United States": "États-Unis",
  "Uruguay": "Uruguay",
  "Uzbekistan": "Ouzbékistan",
  "Vanuatu": "Vanuatu",
  "Vatican City": "Vatican",
  "Venezuela": "Venezuela",
  "Vietnam": "Viêt Nam",
  "Yemen": "Yémen",
  "Zambia": "Zambie",
  "Zimbabwe": "Zimbabwe",
  "Kosovo": "Kosovo"
};


/**
 * Récupère la liste des pays avec les champs souhaités.
 * @param {string[]} fields - Les champs à extraire ('code', 'name', 'capital', 'flag', etc.)
 * @returns {Promise<Object[]>}
 */
async function getAllCountries(fields = ['code', 'name']) {
  try {
    const fieldMapping = {
      code: 'alpha2Code',
      name: 'name,translations',
      capital: 'capital',
      flag: 'flag'
    };

    const apiFields = [
      ...new Set(fields.flatMap(f =>
        (fieldMapping[f] || f).split(',')
      ))
    ].join(',');

    const url = `https://countries.dev/countries?fields=${encodeURIComponent(apiFields)}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erreur lors du chargement des pays (${response.status}).`);
    }

    const data = await response.json();

    return data.map(country => {
      const countryNames = new Intl.DisplayNames(['fr'], {
        type: 'region'
      });

      let name = country.alpha2Code
        ? countryNames.of(country.alpha2Code.toUpperCase())
        : country.name || '';

      if (COUNTRY_NAME_CORRECTIONS[name]) {
        name = COUNTRY_NAME_CORRECTIONS[name];
      }

      const result = {};

      if (fields.includes('code')) {
        result.code = country.alpha2Code
          ? country.alpha2Code.toLowerCase()
          : '';
      }

      if (fields.includes('name')) {
        result.name = name;
      }

      if (fields.includes('capital')) {
        result.capital = country.capital || '';
      }

      if (fields.includes('flag')) {
        result.flag = country.flag || '';
      }

      return result;
    }).filter(c =>
      (!fields.includes('code') || c.code) &&
      (!fields.includes('name') || c.name) &&
      (!fields.includes('code') ||
        OFFICIAL_COUNTRY_CODES.includes(c.code))
    );

  } catch (e) {
    console.error(e);
    alert(e.message);
    return [];
  }
}


// Cache local pour éviter les appels multiples à l'API
let departementsCache = null;

/**
 * Récupère la liste des départements français (code + nom) avec progression et optimisation.
 * @returns {Promise<Array<{code: string, nom: string}>>}
 */
async function getDepartements() {
  if (departementsCache) { return departementsCache; }

  try {
    const response = await fetch('https://geo.api.gouv.fr/departements');
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const data = await response.json();
    departementsCache = data.map(dep => ({ code: dep.code, nom: dep.nom }));
    return departementsCache;
  } catch (e) {
    console.error("Erreur lors du chargement des départements :", e.message);
    throw e;
  }
}
