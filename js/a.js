async function recupererPochettesPourArtistes(nomsArtistes, delai = 2000) {
  const userAgent = { 'User-Agent': 'MaAppMusique/1.0 (quentinperea13@gmail.com)' };
  const resultats = {};

  for (let i = 0; i < nomsArtistes.length; i++) {
    const nomArtiste = nomsArtistes[i];
    const percent = Math.round(((i + 1) / nomsArtistes.length) * 100);
    console.log(`[${i + 1}/${nomsArtistes.length}] ${nomArtiste} (${percent}%)`);

    try {
      // 1. Recherche de l'artiste
      const urlArtiste = `https://musicbrainz.org/ws/2/artist?query=artist:"${encodeURIComponent(nomArtiste)}"&fmt=json`;
      const resArtiste = await fetch(urlArtiste, { headers: userAgent });
      const donneesArtiste = await resArtiste.json();
      const artiste = donneesArtiste.artists?.[0];
      if (!artiste) {
        resultats[nomArtiste] = [];
        continue;
      }

      // 2. Albums (release-group) sans status=official
      const urlAlbums = `https://musicbrainz.org/ws/2/release-group?artist=${artiste.id}&type=album&fmt=json`;
      const resAlbums = await fetch(urlAlbums, { headers: userAgent });
      const donneesAlbums = await resAlbums.json();
      const albums = (donneesAlbums['release-groups'] || [])
        // Filtre pour éviter compilations/live
        .filter(album =>
          !(album['secondary-types'] && album['secondary-types'].length) // pas de type secondaire
        );

      const albumsAvecPochette = [];
      for (let j = 0; j < albums.length; j++) {
        const album = albums[j];
        console.log(`  - [${j + 1}/${albums.length}] ${album.title}`);

        // 3. On cherche une release "official" pour le release-group
        const urlReleases = `https://musicbrainz.org/ws/2/release?release-group=${album.id}&fmt=json&limit=10`;
        const resReleases = await fetch(urlReleases, { headers: userAgent });
        const donneesReleases = await resReleases.json();
        // On prend la première release officielle
        const release = (donneesReleases.releases || []).find(r => r.status === "Official");
        if (!release) continue;

        // 4. On tente de récupérer la pochette via Cover Art Archive (release-group d'abord, puis release si échec)
        let image = null;
        try {
          // Essai sur release-group (pochette principale)
          const urlCoverGroup = `https://coverartarchive.org/release-group/${album.id}`;
          const resCoverGroup = await fetch(urlCoverGroup);
          if (resCoverGroup.ok) {
            const donneesCover = await resCoverGroup.json();
            image = donneesCover.images?.find(img => img.front)?.image;
          }
        } catch {}

        if (!image) {
          try {
            // Essai sur release (édition précise)
            const urlCover = `https://coverartarchive.org/release/${release.id}`;
            const resCover = await fetch(urlCover);
            if (resCover.ok) {
              const donneesCover = await resCover.json();
              image = donneesCover.images?.find(img => img.front)?.image;
            }
          } catch {}
        }

        if (image) {
          albumsAvecPochette.push({
            album: album.title,
            pochette: image
          });
          console.log(`    ✔ Pochette trouvée`);
        } else {
          console.log(`    ✖ Pas de pochette`);
        }
        await new Promise(resolve => setTimeout(resolve, delai));
      }
      resultats[nomArtiste] = albumsAvecPochette;
    } catch (e) {
      resultats[nomArtiste] = [];
    }
    await new Promise(resolve => setTimeout(resolve, delai));
  }
  console.log("Téléchargement terminé.");
  return resultats;
}


const artistesAnglais = [
  "The Beatles",
  "The Rolling Stones",
  "Pink Floyd",
  "Queen",
  "David Bowie",
  "Radiohead",
  "Muse",
  "Coldplay",
  "Dire Straits",
  "The Who",
  "Led Zeppelin",
  "The Smiths",
  "Blur",
  "Oasis",
  "Genesis",
  "The Cure",
  "Depeche Mode",
  "Elton John",
  "George Michael",
  "Michael Jackson",
  "Guns N’ Roses"
];

// Appel de la fonction avec affichage du résultat
recupererPochettesPourArtistes(artistesAnglais, 20).then(resultats => {
  console.dir(resultats, { depth: null });
});

