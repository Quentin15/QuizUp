/**
 * Génère et affiche dynamiquement une partition Zelda dans le conteneur .quiz-image.partition.
 * @param {Object} q - Question courante (doit contenir q.partition = tableau de notes).
 */
function renderOcarinaPartition(q) {
  if (!q.partition) return;

  const notes = q.partition.split('');

  const container = document.querySelector('.quiz-partition');
  if (!container) return;

  // Construction de la partition
  container.innerHTML = `
    <div id="notes">
      <div class="line line1"></div>
      <div class="line line2"></div>
      <div class="line line3"></div>
      <div class="line line4"></div>
      <div id="notes-box"></div>
    </div>
  `;
  
  const notesBox = container.querySelector('#notes-box');
  notes.forEach((note, i) => {
    const el = document.createElement('span');
    el.setAttribute('data-x', i);

    if (note === 'A') {
      el.className = 'ocarina-note note-blue height-a';
      const label = document.createElement('span');
      label.className = 'a-label';
      label.textContent = 'A';
      el.appendChild(label);
    } else {
      let heightClass = '';
      let rotation = '0deg';
      switch (note) {
        case 'B':
          heightClass = 'height-b';
          rotation = '180deg';
          break;
        case 'D':
          heightClass = 'height-d';
          rotation = '90deg';
          break;
        case 'G':
          heightClass = 'height-g';
          rotation = '-90deg';
          break;
        case 'H':
          heightClass = 'height-h';
          rotation = '0deg';
          break;
        default:
          heightClass = 'height-a';
          rotation = '0deg';
          break;
      }
      el.className = `ocarina-note ${heightClass}`;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'triangle-svg');
      svg.setAttribute('viewBox', '0 0 22 22');
      svg.style.transform = `rotate(${rotation})`;
      const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      polygon.setAttribute('points', '11,3 20,19 2,19');
      polygon.setAttribute('fill', '#444');
      polygon.setAttribute('transform', 'translate(0, -2)');
      svg.appendChild(polygon);
      el.appendChild(svg);
    }

    notesBox.appendChild(el);
  });
}

/**
 * Génère et affiche dynamiquement une partition Zelda dans le conteneur .quiz-image.partition.
 * @param {Object} q - Question courante (doit contenir q.partition = tableau de notes).
 */
function renderWindPartition(q) {
  if (!q.partition) return;

  const notes = q.partition.split('');
  const container = document.querySelector('.quiz-partition');
  if (!container) return;

  container.innerHTML = `
    <div class="windwaker-notes">
      <div class="windwaker-notes-box"></div>
    </div>
  `;

  const notesBox = container.querySelector('.windwaker-notes-box');
  notes.forEach((note, i) => {
    notesBox.appendChild(createWindWakerNote(note));
  });
}

// Fabrique un élément SVG représentant une note Wind Waker
function createWindWakerNote(note) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const wrapper = document.createElement('span');
  wrapper.className = 'windwaker-note';

  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 40 40');
  svg.setAttribute('width', '40');
  svg.setAttribute('height', '40');

  // Losange de base (contour)
  svg.appendChild(createDiamond(svgNS, '#444', 2));

  // Partie remplie et cercle selon la note
  if (note === 'M') {
    svg.appendChild(createDiamond(svgNS, '#ffd700'));
    svg.appendChild(createCircle(svgNS, 20, 20));
  } else {
    const fillData = getWindWakerFillData(note);
    if (fillData) {
      svg.appendChild(createPath(svgNS, fillData.d, '#ffd700'));
      svg.appendChild(createCircle(svgNS, fillData.cx, fillData.cy));
    }
  }

  wrapper.appendChild(svg);
  return wrapper;
}

// Renvoie le chemin et la position du cercle selon la direction
function getWindWakerFillData(note) {
  switch (note) {
    case 'H': return { d: 'M20 2 L38 20 L2 20 Z', cx: 20, cy: 13 };
    case 'B': return { d: 'M20 38 L38 20 L2 20 Z', cx: 20, cy: 27 };
    case 'D': return { d: 'M38 20 L20 38 L20 2 Z', cx: 27, cy: 20 };
    case 'G': return { d: 'M2 20 L20 2 L20 38 Z', cx: 13, cy: 20 };
    default: return null;
  }
}

function renderSpiritPartition(q) {
  if (!q.partition) return;

  const notes = q.partition.split('');
  const container = document.querySelector('.quiz-partition');
  if (!container) return;

  container.innerHTML = `
    <div id="notes">
      <div class="line line1"></div>
      <div class="line line2"></div>
      <div class="line line3"></div>
      <div class="line line4"></div>
      <div id="notes-box"></div>
    </div>
  `;

  const notesBox = container.querySelector('#notes-box');

  const noteMap = {
    V: { color: '#9ED71F', className: 'height-green' },
    G: { color: '#D5D5D5', className: 'height-grey' },
    B: { color: '#83D7CD', className: 'height-blue' },
    O: { color: '#ED7634', className: 'height-orange' },
    J: { color: '#EEF34B', className: 'height-yellow' },
    P: { color: '#C4A5DB', className: 'height-purple' }
  };

  notes.forEach((note) => {
    const data = noteMap[note];
    if (!data) return;

    const el = document.createElement('span');
    el.className = `spirit-note ${data.className}`;

    el.innerHTML = `
      <svg viewBox="0 0 24 24">
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          rx="1"
          fill="${data.color}"
          transform="rotate(45 12 12)"
        />
      </svg>
    `;

    notesBox.appendChild(el);
  });
}

// Losange SVG (contour ou plein)
function createDiamond(svgNS, fill, strokeWidth = 0) {
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', 'M20 2 L38 20 L20 38 L2 20 Z');
  path.setAttribute('fill', fill);
  if (strokeWidth) {
    path.setAttribute('stroke', '#444');
    path.setAttribute('stroke-width', strokeWidth);
  }
  return path;
}

// Path SVG utilitaire
function createPath(svgNS, d, fill) {
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', fill);
  return path;
}

// Cercle noir centré
function createCircle(svgNS, cx, cy) {
  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('cx', cx);
  circle.setAttribute('cy', cy);
  circle.setAttribute('r', '6');
  circle.setAttribute('fill', '#000');
  return circle;
}

async function getImageZeldaWikiEN(nomFR, titreEN, gameTag = "OoT", fileMatch = "") {
  const base = "https://zeldawiki.wiki/w/api.php";

  const excludeRegex = /(\b|_)(map|icon|sprite|logo|artwork|concept|render|model|remake|hd|ss|botw|totk|alttp|tp|ww|mm|badge|thumb|key)(\b|_)/i;
  const tagStrictRegex = new RegExp(`^File:${gameTag}[_\\s]`, "i");
  const tagAltRegex = new RegExp(`^File:${gameTag === "OoT3D" ? "OoT" : `${gameTag}3D`}[_\\s]`, "i");

  const placeWords = titreEN
    .toLowerCase()
    .replace(/'s\b/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !["the", "inside", "bottom"].includes(w));

  const matchesPlaceName = (title) => {
    const lower = title.toLowerCase();
    return placeWords.some((w) => lower.includes(w));
  };

  try {
    const listUrl =
      `${base}?action=query&format=json&origin=*` +
      `&prop=images&imlimit=500&redirects=1&titles=${encodeURIComponent(titreEN)}`;
    const listResp = await fetch(listUrl);
    const listData = await listResp.json();
    const page = Object.values(listData.query?.pages || {})[0];
    const images = page?.images || [];

    const isValid = (title) =>
      /\.(png|jpe?g|webp)$/i.test(title) && !excludeRegex.test(title);

    let candidate = null;

    // P0 : mot-clé spécifique demandé (ex: "interior")
    if (fileMatch) {
      const matchRegex = new RegExp(fileMatch, "i");
      candidate =
        images.find((img) => tagStrictRegex.test(img.title) && isValid(img.title) && matchRegex.test(img.title)) ||
        images.find((img) => tagAltRegex.test(img.title) && isValid(img.title) && matchRegex.test(img.title));
    }

    // P1 : tag demandé (OoT ou OoT3D) + nom du lieu
    if (!candidate) {
      candidate = images.find(
        (img) => tagStrictRegex.test(img.title) && isValid(img.title) && matchesPlaceName(img.title)
      );
    }
    // P2 : tag alternatif + nom du lieu
    if (!candidate) {
      candidate = images.find(
        (img) => tagAltRegex.test(img.title) && isValid(img.title) && matchesPlaceName(img.title)
      );
    }
    // P3 : tag demandé valide quelconque
    if (!candidate) {
      candidate = images.find((img) => tagStrictRegex.test(img.title) && isValid(img.title));
    }
    // P4 : tag alternatif valide quelconque
    if (!candidate) {
      candidate = images.find((img) => tagAltRegex.test(img.title) && isValid(img.title));
    }

    if (!candidate) return null;

    const infoUrl =
      `${base}?action=query&format=json&origin=*` +
      `&prop=imageinfo&iiprop=url&titles=${encodeURIComponent(candidate.title)}`;
    const infoResp = await fetch(infoUrl);
    const infoData = await infoResp.json();
    const filePage = Object.values(infoData.query?.pages || {})[0];
    const imgUrl = filePage?.imageinfo?.[0]?.url;

    return imgUrl ? { nom: nomFR, image: imgUrl } : null;
  } catch (e) {
    return null;
  }
}