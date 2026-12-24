/*
  HOME PAGE LOGIC
  ===============
  Builds one section per entry in KINDS (see js/data.js): a random selection
  of up to HOMEPAGE_LIMIT species "cover cards", then a button to the full,
  filterable list for that kind (all.html?kind=...). There are no filters on
  the homepage itself - filtering lives on the "see all" page.
  Clicking a card goes to species.html?slug=... (see js/species.js).
*/

(function () {
  const main = document.getElementById("kind-sections");

  // Fisher-Yates shuffle on a copy of the array
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  KINDS.forEach((kind) => {
    // Shuffled once per page load, so visitors see a different selection each
    // visit. (The "see all" page keeps the regular numbered order.)
    const kindSpecies = shuffle(getSpeciesByKind(kind.id));
    if (kindSpecies.length === 0) return;
    const visible = kindSpecies.slice(0, HOMEPAGE_LIMIT);

    const section = document.createElement("section");
    section.className = "section";
    section.id = `kind-${kind.id}`;
    section.setAttribute("aria-labelledby", `${kind.id}-heading`);

    const head = document.createElement("div");
    head.className = "section__head";
    const h2 = document.createElement("h2");
    h2.className = "section__title";
    h2.id = `${kind.id}-heading`;
    h2.textContent = kind.label;
    const count = document.createElement("span");
    count.className = "section__count";
    count.textContent =
      kindSpecies.length > HOMEPAGE_LIMIT
        ? `Showing ${visible.length} of ${kindSpecies.length}`
        : `${kindSpecies.length} ${kindSpecies.length === 1 ? "entry" : "entries"}`;
    head.appendChild(h2);
    head.appendChild(count);
    section.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "photo-grid";
    visible.forEach((s) => grid.appendChild(createCoverCard(s)));
    section.appendChild(grid);

    const cta = document.createElement("div");
    cta.className = "section__cta";
    const link = document.createElement("a");
    link.className = "see-all-button";
    link.href = `all.html?kind=${encodeURIComponent(kind.id)}`;
    link.textContent = `See and filter all ${kind.label.toLowerCase()} \u2192`;
    cta.appendChild(link);
    section.appendChild(cta);

    main.appendChild(section);
  });
})();
