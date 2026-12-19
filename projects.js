(() => {
  const CATEGORIES = [
    {
      id: "traditional",
      index: "[01]",
      title: "Traditional",
      layout: "feature",
      editorialTitle: "The Chettinad Courtyard Residence",
      note: "Hand-carved teak, lime plaster, natural courtyard light.",
      materials: "TEAK · LIME PLASTER",
      lighting: "COURTYARD DAYLIGHT",
      subcategories: ["Chettinad", "Ethnic"],
      cover: "img/projects/traditional/chettinad/daylit-walnut-living-room-with-scalloped-mural.webp",
      items: [
        { src: "img/projects/traditional/chettinad/daylit-walnut-living-room-with-scalloped-mural.webp", sub: "Chettinad" },
        { src: "img/projects/traditional/chettinad/walnut-and-sage-kitchen-retreat.webp", sub: "Chettinad" },
        { src: "img/projects/traditional/ethnic/chettinadu-study-with-red-oxide-floors.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/ethnic-four-poster-bedroom-floral-tapestry-plates.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/olive-plaster-heritage-bedroom.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/sunlit-oak-divider-lounge.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/sunlit-sage-study-with-terracotta-tiles.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-minimalist-living-room-retreat.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-minimalist-tv-wall-living-room.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-minimalist-walnut-home-office.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-modern-foyer-with-sunburst-mirror.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-modern-living-room-with-gold-birds.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-rattan-kitchen-dining-retreat.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-walnut-kitchen-retreat.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-wood-bedroom-rattan-ceiling-textured-panel.webp", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-wooden-grid-headboard-bedroom-wicker-pendants.webp", sub: "Ethnic" }
      ]
    },
    {
      id: "contemporary",
      index: "[02]",
      title: "Contemporary",
      layout: "portrait",
      editorialTitle: "The Rattan & Arch Living Pavilion",
      note: "Woven rattan, sculpted arches, and garden light.",
      materials: "RATTAN · WALNUT · LIMEWASH",
      lighting: "SOFT GARDEN LIGHT",
      subcategories: ["Contemporary", "Modern", "Modern Luxury"],
      cover: "img/projects/contemporary/contemporary/open-plan-living-staircase-dining-courtyard.webp",
      items: [
        { src: "img/projects/contemporary/contemporary/arched-tv-wall-rattan-ceiling-living-room.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/curved-boucle-sofa-wavy-rug-living-room.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/dining-room-rattan-pendants-indoor-garden.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/glass-enclosed-indoor-courtyard-dining-aerial.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/indoor-courtyard-tree-arched-dining-view.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/open-plan-living-staircase-dining-courtyard.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/open-slatted-walnut-pantry-shelving.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/plaster-niche-wall-wooden-dining-table.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/warm-walnut-kitchen-arched-entry-indoor-tree.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/warm-walnut-kitchen-slatted-pantry-doors.webp", sub: "Contemporary" },
        { src: "img/projects/contemporary/modern-luxury/elegant-luxury-living-room-with-warm-accents.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/elegant-modern-foyer-with-golden-ring-chandelier.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/illuminated-brass-ganesha-puja-niche.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/luxurious-forest-green-bedroom-retreat.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/modern-luxury-living-room-with-sculptural-lighting.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/modern-neutral-living-room-with-sculptural-elegance.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/patterned-sectional-living-room-walnut-fluted-wall.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/serene-arched-mural-living-room.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-contemporary-tv-wall-living-room.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-luxury-bedroom-retreat.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-luxury-dining-room-with-arched-mirror.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-luxury-media-wall-with-netflix-display.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-marble-and-bronze-living-room.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-gallery-living-room.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-living-room-with-bronze-decor.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-luxury-bedroom.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-luxury-bedroom-wardrobe-vanity-view.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-luxury-tv-wall.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-open-plan-living-room.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-neutral-living-room-elegance.webp", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-walnut-and-marble-tv-wall.webp", sub: "Modern Luxury" }
      ]
    },
    {
      id: "minimalist",
      index: "[03]",
      title: "Minimalist",
      layout: "small-landscape",
      editorialTitle: "The Quiet Form Residence",
      note: "Quiet geometry, mineral finishes, and soft daylight.",
      materials: "OAK · LIMESTONE",
      lighting: "DIFFUSED DAYLIGHT",
      subcategories: ["Minimal", "Organic"],
      cover: "img/projects/minimalist/organic/organic-topographic-wall-minimalist-bedroom.webp",
      items: [
        { src: "img/projects/minimalist/organic/organic-topographic-wall-minimalist-bedroom.webp", sub: "Organic" }
      ]
    },
    {
      id: "luxury",
      index: "[04]",
      title: "Luxury",
      layout: "small-portrait",
      editorialTitle: "The Marbled Light Residence",
      note: "Book-matched stone, warm brass, and layered light.",
      materials: "MARBLE · BRASS · WALNUT",
      lighting: "LAYERED AMBIENT",
      subcategories: ["Luxury", "European", "Neo Classical"],
      cover: "img/projects/luxury/luxury/warm-beige-marble-tv-wall-fireplace-living-room.webp",
      items: [
        { src: "img/projects/luxury/luxury/warm-beige-marble-tv-wall-fireplace-living-room.webp", sub: "Luxury" },
        { src: "img/projects/luxury/european/elegant-sage-green-living-room.webp", sub: "European" },
        { src: "img/projects/luxury/european/elegant-sage-living-room-retreat.webp", sub: "European" },
        { src: "img/projects/luxury/european/elegant-teal-bedroom-with-palm-mural.webp", sub: "European" },
        { src: "img/projects/luxury/european/modern-minimalist-living-room-retreat.webp", sub: "European" },
        { src: "img/projects/luxury/european/warm-minimalist-kitchen-with-gold-accents.webp", sub: "European" },
        { src: "img/projects/luxury/european/warm-modern-kitchen-with-marble-island.webp", sub: "European" },
        { src: "img/projects/luxury/neo-classical/warm-beige-modern-kitchen-wall.webp", sub: "Neo Classical" },
        { src: "img/projects/luxury/neo-classical/warm-contemporary-kitchen-with-gold-accents.webp", sub: "Neo Classical" },
        { src: "img/projects/luxury/neo-classical/warm-modern-luxury-kitchen.webp", sub: "Neo Classical" }
      ]
    },
    {
      id: "lifestyle",
      index: "[05]",
      title: "Lifestyle",
      layout: "small-landscape",
      editorialTitle: "The Everyday Courtyard Home",
      note: "Tactile color, oak joinery, and generous daylight.",
      materials: "OAK · TERRAZZO · TEXTILE",
      lighting: "NATURAL MORNING LIGHT",
      subcategories: ["Kids", "Friends Inspired", "Tropical"],
      cover: "img/projects/lifestyle/tropical/teal-vaulted-ceiling-living-room-arched-niche.webp",
      items: [
        { src: "img/projects/lifestyle/kids/navy-blue-kids-bedroom-arched-study-desk-angle.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-kids-bedroom-arched-study-desk-front.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-kids-bedroom-wardrobe-and-study-view.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-twin-kids-bedroom-heart-arch-angle.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-twin-kids-bedroom-heart-arch-front.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/pastel-pink-kids-bedroom-hot-air-balloon-mural.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/sunlit-blush-bedroom-retreat.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/warm-blush-modern-bedroom-retreat.webp", sub: "Kids" },
        { src: "img/projects/lifestyle/friends-inspired/bright-cream-kitchen-sage-smeg-fridge-oak-island.webp", sub: "Friends Inspired" },
        { src: "img/projects/lifestyle/friends-inspired/purple-living-room-central-perk-sign.webp", sub: "Friends Inspired" },
        { src: "img/projects/lifestyle/friends-inspired/teal-kitchen-exposed-brick-wall-island.webp", sub: "Friends Inspired" },
        { src: "img/projects/lifestyle/tropical/teal-vaulted-ceiling-living-room-arched-niche.webp", sub: "Tropical" }
      ]
    },
    {
      id: "character-heritage",
      index: "[06]",
      title: "Character & Heritage",
      layout: "feature-tail",
      editorialTitle: "The Botanical Heritage Residence",
      note: "Botanical pattern, dark joinery, and warm lamplight.",
      materials: "WALNUT · VELVET · STONE",
      lighting: "WARM LAMP LIGHT",
      subcategories: ["Gothic", "Vintage"],
      cover: "img/projects/character-heritage/gothic/gothic-living-room-botanical-arches-burgundy-sofa.webp",
      items: [
        { src: "img/projects/character-heritage/gothic/dark-gothic-dining-room-plum-velvet-chairs.webp", sub: "Gothic" },
        { src: "img/projects/character-heritage/gothic/dark-marble-arched-tv-wall-living-room.webp", sub: "Gothic" },
        { src: "img/projects/character-heritage/gothic/gothic-bedroom-rattan-ceiling-burgundy-bed.webp", sub: "Gothic" },
        { src: "img/projects/character-heritage/gothic/gothic-living-room-botanical-arches-burgundy-sofa.webp", sub: "Gothic" }
      ]
    }
  ];

  const categoriesView = document.getElementById("projectsCategoriesView");
  const categoryGrid = document.getElementById("projectsCategoryGrid");
  const galleryView = document.getElementById("projectsGalleryView");
  const galleryGrid = document.getElementById("projectsGalleryGrid");
  const galleryIndex = document.getElementById("projectsGalleryIndex");
  const galleryTitle = document.getElementById("projectsGalleryTitle");
  const galleryCount = document.getElementById("projectsGalleryCount");
  const subcategoryFilters = document.getElementById("projectsSubcategoryFilters");
  const categoryFilters = document.getElementById("projectsFilterBar");
  const backBtn = document.getElementById("projectsBackBtn");
  const projectsSection = document.getElementById("projects");

  const lightbox = document.getElementById("projectsLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSpecs = document.getElementById("lightboxSpecs");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (!categoryGrid || !galleryGrid) return;

  let activeCategory = null;
  let activeSubcategory = "All";
  let visibleItems = [];
  let lightboxIndex = 0;
  let lightboxLoadHandler = null;
  let lightboxErrorHandler = null;
  const touchHoverQuery = window.matchMedia("(hover: none)");
  const touchCardObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle(
          "is-touch-active",
          entry.isIntersecting && entry.intersectionRatio >= 0.05
        );
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" })
    : null;

  function syncTouchCardObservation() {
    if (!touchCardObserver) return;
    document.querySelectorAll(".project-category-card, .project-photo-card").forEach((card) => {
      if (touchHoverQuery.matches) {
        touchCardObserver.observe(card);
      } else {
        touchCardObserver.unobserve(card);
        card.classList.remove("is-touch-active");
      }
    });
  }

  function observeTouchCard(card) {
    if (touchHoverQuery.matches && touchCardObserver) {
      touchCardObserver.observe(card);
    }
  }

  if (touchHoverQuery.addEventListener) {
    touchHoverQuery.addEventListener("change", syncTouchCardObservation);
  } else {
    touchHoverQuery.addListener(syncTouchCardObservation);
  }

  const CURATED_TITLES = {
    "arched-tv-wall-rattan-ceiling-living-room": "The Rattan & Arch Living Pavilion — Residence 04",
    "open-plan-living-staircase-dining-courtyard": "The Open Courtyard Residence",
    "glass-enclosed-indoor-courtyard-dining-aerial": "The Glass Courtyard Dining Pavilion",
    "indoor-courtyard-tree-arched-dining-view": "The Arched Garden Dining Room",
    "daylit-walnut-living-room-with-scalloped-mural": "The Scalloped Walnut Living Room",
    "organic-topographic-wall-minimalist-bedroom": "The Quiet Form Bedroom",
    "gothic-living-room-botanical-arches-burgundy-sofa": "The Botanical Heritage Residence"
  };

  function formatTitle(src) {
    const file = src.split("/").pop().replace(/\.[^.]+$/, "");
    if (CURATED_TITLES[file]) return CURATED_TITLES[file];

    return file
      .replace(/tv-wall/g, "media-wall")
      .replace(/living-room/g, "living-pavilion")
      .replace(/dining-room/g, "dining-pavilion")
      .replace(/bedroom(?!-retreat)/g, "bedroom-retreat")
      .split("-")
      .filter((word) => !["with", "view", "angle", "front", "aerial"].includes(word))
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function markImageLoaded(image) {
    image.classList.add("is-loaded");
  }

  function renderCategories() {
    categoryGrid.innerHTML = "";
    CATEGORIES.forEach((cat, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-category-card";
      card.setAttribute("data-category", cat.id);
      card.setAttribute("data-layout", cat.layout);

      const countLabel = cat.items.length === 1 ? "1 SPACE" : `${cat.items.length} SPACES`;
      card.setAttribute("aria-label", `View ${cat.editorialTitle} (${countLabel.toLowerCase()})`);
      const loading = idx < 2 ? "eager" : "lazy";
      const bannerCTA = cat.layout === "feature-tail"
        ? '<span class="project-category-banner-cta">EXPLORE COLLECTION <span aria-hidden="true">&#8599;</span></span>'
        : "";

      card.innerHTML = `
        <div class="project-category-media">
          <img src="${escapeHTML(cat.cover)}" alt="${escapeHTML(cat.editorialTitle)}" loading="${loading}" decoding="async" />
          <span class="project-category-grain" aria-hidden="true"></span>
          <div class="project-category-overlay">
            <span class="project-category-cta">EXPLORE COLLECTION <span aria-hidden="true">&#8599;</span></span>
          </div>
        </div>
        <div class="project-category-body">
          <div class="project-category-top">
            <span>${escapeHTML(cat.index.replace(/[\[\]]/g, ""))}</span>
            <span>${escapeHTML(countLabel)}</span>
          </div>
          <h3 class="project-category-title">${escapeHTML(cat.editorialTitle)}</h3>
          <p class="project-category-note">${escapeHTML(cat.note)}</p>
          <p class="project-category-tags">${escapeHTML(cat.materials)}</p>
          ${bannerCTA}
        </div>
      `;

      const image = card.querySelector("img");
      image.fetchPriority = idx === 0 ? "high" : "auto";
      image.addEventListener("load", () => markImageLoaded(image), { once: true });
      image.addEventListener("error", () => image.classList.add("is-error"), { once: true });
      if (image.complete && image.naturalWidth > 0) markImageLoaded(image);

      card.addEventListener("click", () => openCategory(cat.id));
      categoryGrid.appendChild(card);
      observeTouchCard(card);
    });
  }

  function filterCategories(categoryId) {
    const cards = Array.from(categoryGrid.querySelectorAll(".project-category-card"));
    const previousRects = new Map(
      cards
        .filter((card) => !card.hidden)
        .map((card) => [card, card.getBoundingClientRect()])
    );

    categoryGrid.classList.toggle("is-filtered", categoryId !== "all");
    categoryFilters.querySelectorAll("[data-project-filter]").forEach((button) => {
      const isActive = button.getAttribute("data-project-filter") === categoryId;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    cards.forEach((card) => {
      card.hidden = categoryId !== "all" && card.getAttribute("data-category") !== categoryId;
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    cards.forEach((card) => {
      if (card.hidden) return;
      const currentRect = card.getBoundingClientRect();
      const previousRect = previousRects.get(card);

      if (!previousRect) {
        card.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        return;
      }

      const scaleX = previousRect.width / Math.max(1, currentRect.width);
      const scaleY = previousRect.height / Math.max(1, currentRect.height);
      const deltaX = previousRect.left - currentRect.left;
      const deltaY = previousRect.top - currentRect.top;
      if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1 && Math.abs(scaleX - 1) < 0.01 && Math.abs(scaleY - 1) < 0.01) return;

      card.animate(
        [
          {
            transformOrigin: "top left",
            transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`
          },
          { transformOrigin: "top left", transform: "translate(0, 0) scale(1, 1)" }
        ],
        { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    });
  }

  function openCategory(categoryId) {
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    if (!cat) return;

    activeCategory = cat;
    activeSubcategory = "All";

    categoriesView.hidden = true;
    galleryView.hidden = false;

    galleryIndex.textContent = cat.index;
    galleryTitle.textContent = cat.title;

    renderSubcategoryFilters();
    renderGallery();

    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function showAllCategories() {
    activeCategory = null;
    galleryView.hidden = true;
    categoriesView.hidden = false;

    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderSubcategoryFilters() {
    subcategoryFilters.innerHTML = "";
    if (!activeCategory) return;

    const availableSubs = activeCategory.subcategories.filter((sub) =>
      activeCategory.items.some((item) => item.sub === sub)
    );

    const filterOptions = ["All", ...availableSubs];
    filterOptions.forEach((sub) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "projects-filter-pill" + (sub === activeSubcategory ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", sub === activeSubcategory ? "true" : "false");
      btn.textContent = sub;

      btn.addEventListener("click", () => {
        activeSubcategory = sub;
        renderSubcategoryFilters();
        renderGallery();
      });

      subcategoryFilters.appendChild(btn);
    });
  }

  function renderGallery() {
    if (!activeCategory) return;

    visibleItems =
      activeSubcategory === "All"
        ? activeCategory.items
        : activeCategory.items.filter((item) => item.sub === activeSubcategory);

    galleryCount.textContent = visibleItems.length === 1 ? "1 SPACE" : `${visibleItems.length} SPACES`;
    galleryGrid.innerHTML = "";

    visibleItems.forEach((item, idx) => {
      const title = item.title || formatTitle(item.src);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-photo-card";
      card.setAttribute("aria-label", `Inspect ${title}`);

      card.innerHTML = `
        <div class="project-photo-media">
          <img src="${escapeHTML(item.src)}" alt="${escapeHTML(title)}" loading="lazy" decoding="async" />
        </div>
        <div class="project-photo-meta">
          <span class="project-photo-sub">${escapeHTML(item.sub)}</span>
          <span class="project-photo-title">${escapeHTML(title)}</span>
          <span class="project-photo-specs">MATERIAL PALETTE · ${escapeHTML(activeCategory.materials)}</span>
          <span class="project-photo-specs">LIGHTING · ${escapeHTML(activeCategory.lighting)}</span>
          <span class="project-photo-specs">STYLE · ${escapeHTML(activeCategory.title)}</span>
        </div>
      `;

      const image = card.querySelector("img");
      image.addEventListener("load", () => markImageLoaded(image), { once: true });
      image.addEventListener("error", () => image.classList.add("is-error"), { once: true });
      if (image.complete && image.naturalWidth > 0) markImageLoaded(image);

      card.addEventListener("click", () => openLightbox(idx));
      galleryGrid.appendChild(card);
      observeTouchCard(card);
    });
  }

  function openLightbox(index) {
    if (!visibleItems.length) return;
    lightboxIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[lightboxIndex];
    const title = item.title || formatTitle(item.src);

    if (lightboxLoadHandler) lightboxImg.removeEventListener("load", lightboxLoadHandler);
    if (lightboxErrorHandler) lightboxImg.removeEventListener("error", lightboxErrorHandler);
    lightboxImg.classList.add("is-changing");
    lightboxImg.classList.remove("is-error");
    lightboxLoadHandler = () => lightboxImg.classList.remove("is-changing");
    lightboxErrorHandler = () => {
      lightboxImg.classList.remove("is-changing");
      lightboxImg.classList.add("is-error");
    };
    lightboxImg.addEventListener("load", lightboxLoadHandler, { once: true });
    lightboxImg.addEventListener("error", lightboxErrorHandler, { once: true });
    lightboxImg.src = item.src;
    if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
      requestAnimationFrame(lightboxLoadHandler);
    }
    lightboxImg.alt = title;
    lightboxTag.textContent = `${activeCategory.title} / ${item.sub}`;
    lightboxTitle.textContent = title;
    lightboxSpecs.textContent = `MATERIAL PALETTE · ${activeCategory.materials}   /   LIGHTING · ${activeCategory.lighting}   /   STYLE · ${activeCategory.title}`;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    if (lightboxLoadHandler) lightboxImg.removeEventListener("load", lightboxLoadHandler);
    if (lightboxErrorHandler) lightboxImg.removeEventListener("error", lightboxErrorHandler);
    lightboxLoadHandler = null;
    lightboxErrorHandler = null;
    lightboxImg.removeAttribute("src");
    lightboxImg.classList.remove("is-changing");
    lightboxImg.classList.remove("is-error");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (lightbox.hidden || !visibleItems.length) return;
    openLightbox(lightboxIndex + delta);
  }

  backBtn.addEventListener("click", showAllCategories);
  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-filter]");
    if (button) filterCategories(button.getAttribute("data-project-filter"));
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const heroNavContainer = document.querySelector(".hero-and-navigation");

  if (mobileMenuToggle && heroNavContainer) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = heroNavContainer.classList.toggle("is-menu-open");
      mobileMenuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileMenuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
  }

  document.querySelectorAll("[data-scroll-target]").forEach((el) => {
    const targetId = el.getAttribute("data-scroll-target");
    const scrollToTarget = (event) => {
      if (el instanceof HTMLAnchorElement && event) event.preventDefault();
      if (el.matches(".hero-nav-links .nav-link") && targetId) {
        pendingNavigationId = targetId;
        setActiveNavigation(targetId);
        window.clearTimeout(pendingNavigationTimeout);
        pendingNavigationTimeout = window.setTimeout(clearPendingNavigation, 8000);
      }
      if (heroNavContainer && heroNavContainer.classList.contains("is-menu-open")) {
        heroNavContainer.classList.remove("is-menu-open");
        if (mobileMenuToggle) {
          mobileMenuToggle.setAttribute("aria-expanded", "false");
          mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
        }
      }
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    el.addEventListener("click", scrollToTarget);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        scrollToTarget(e);
      }
    });
  });

  const sectionNavLinks = Array.from(document.querySelectorAll(".hero-nav-links [data-scroll-target], .hero-navigation-glass > .CONTACT-US"));
  const sectionTargets = sectionNavLinks
    .map((link) => document.getElementById(link.getAttribute("data-scroll-target")))
    .filter(Boolean);
  let scrollSpyFrame = 0;
  let pendingNavigationId = "";
  let pendingNavigationTimeout = 0;

  function setActiveNavigation(activeId) {
    sectionNavLinks.forEach((link) => {
      const isActive = link.getAttribute("data-scroll-target") === activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function clearPendingNavigation() {
    pendingNavigationId = "";
    window.clearTimeout(pendingNavigationTimeout);
    pendingNavigationTimeout = 0;
    scheduleActiveNavigationUpdate();
  }

  function updateActiveNavigation() {
    scrollSpyFrame = 0;
    if (pendingNavigationId) {
      setActiveNavigation(pendingNavigationId);
      return;
    }

    const focusLine = window.scrollY + 100;
    let activeId = "";
    sectionTargets.forEach((section) => {
      if (section.getBoundingClientRect().top + window.scrollY <= focusLine) {
        activeId = section.id;
      }
    });
    setActiveNavigation(activeId);
  }

  function scheduleActiveNavigationUpdate() {
    if (!scrollSpyFrame) {
      scrollSpyFrame = window.requestAnimationFrame(updateActiveNavigation);
    }
  }

  window.addEventListener("scroll", scheduleActiveNavigationUpdate, { passive: true });
  window.addEventListener("resize", scheduleActiveNavigationUpdate);
  window.addEventListener("scrollend", clearPendingNavigation);
  window.addEventListener("wheel", clearPendingNavigation, { passive: true });
  window.addEventListener("touchstart", clearPendingNavigation, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (!event.target.closest(".hero-nav-links") && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
      clearPendingNavigation();
    }
  });
  scheduleActiveNavigationUpdate();

  renderCategories();
})();
