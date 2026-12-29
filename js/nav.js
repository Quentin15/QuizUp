(() => {
  const links = [
    { href: "index.html", label: "Accueil" },
    { href: "categories.html", label: "Catégories" },
    { href: "records.html", label: "Records" },
    { href: "apropos.html", label: "À propos" },
    { href: "diagnostic.html", label: "Diagnostics" },
    {
      label: "Tests",
      children: [
        { href: "test.html", label: "Persos GT" },
        { href: "test2.html", label: "Musiques dessins animés" },
        { href: "testaceattorney.html", label: "Persos AA" },
        { href: "testcomp.html", label: "Zone text à compléter" },
        { href: "testLieuZelda.html", label: "Lieux Zelda" },
        { href: "testmario.html", label: "Persos Mario" },
        { href: "testsimpson.html", label: "Persos Simpson" },
        { href: "test_logos_ligue_1_ligue_2.html", label: "Clubs Ligue 1 & Ligue 2"}
        // Ajoute tes autres pages de test ici :
        // { href: "test-ghost-trick.html", label: "Galerie Ghost Trick" },
      ],
    },
  ];

  // Récupère le nom du fichier actuel (ex: "apropos.html")
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  const linksHtml = links
    .map((item) => {
      // Sous-menu groupé
      if (item.children && item.children.length > 0) {
        const isGroupActive = item.children.some(
          (child) => child.href === currentPage
        );
        const subLinksHtml = item.children
          .map(({ href, label }) => {
            const isActive = currentPage === href ? ' class="active"' : "";
            return `<a href="${href}"${isActive}>${label}</a>`;
          })
          .join("\n          ");

        return `
      <div class="nav-group${isGroupActive ? " active" : ""}">
        <button
          type="button"
          class="nav-group-toggle${isGroupActive ? " active" : ""}"
          aria-expanded="false"
        >
          ${item.label} <span class="caret" aria-hidden="true">&#9662;</span>
        </button>
        <div class="nav-submenu">
          ${subLinksHtml}
        </div>
      </div>`;
      }

      // Lien simple
      const isActive = currentPage === item.href ? ' class="active"' : "";
      return `<a href="${item.href}"${isActive}>${item.label}</a>`;
    })
    .join("\n      ");

  const navHtml = `
  <nav class="topnav" id="myTopnav">
    <button
      class="icon"
      id="menu-toggle"
      type="button"
      aria-label="Ouvrir le menu"
      aria-expanded="false"
    >
      &#9776;
    </button>
    <div class="dropdown-menu">
      ${linksHtml}
    </div>
  </nav>`;

  // Injecte la nav au tout début du <body>
  document.body.insertAdjacentHTML("afterbegin", navHtml);

  // Gestion du menu mobile
  const nav = document.getElementById("myTopnav");
  const toggleBtn = document.getElementById("menu-toggle");

  if (nav && toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      nav.classList.toggle("responsive", opened);
      toggleBtn.setAttribute("aria-expanded", String(opened));
      toggleBtn.setAttribute(
        "aria-label",
        opened ? "Fermer le menu" : "Ouvrir le menu"
      );
    });
  }

  // Gestion du clic sur l'onglet groupé "Tests"
  const groups = nav.querySelectorAll(".nav-group");
  groups.forEach((group) => {
    const btn = group.querySelector(".nav-group-toggle");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = group.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Ferme le sous-menu si on clique ailleurs sur la page
  document.addEventListener("click", () => {
    groups.forEach((group) => {
      group.classList.remove("open");
      const btn = group.querySelector(".nav-group-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });
})();