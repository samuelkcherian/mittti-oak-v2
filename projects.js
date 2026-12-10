(() => {
  const CATEGORIES = [
    {
      id: "traditional",
      index: "[01]",
      title: "Traditional",
      subcategories: ["Chettinad", "Ethnic"],
      cover: "img/projects/traditional/chettinad/daylit-walnut-living-room-with-scalloped-mural.png",
      items: [
        { src: "img/projects/traditional/chettinad/daylit-walnut-living-room-with-scalloped-mural.png", sub: "Chettinad" },
        { src: "img/projects/traditional/chettinad/walnut-and-sage-kitchen-retreat.png", sub: "Chettinad" },
        { src: "img/projects/traditional/ethnic/chettinadu-study-with-red-oxide-floors.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/ethnic-four-poster-bedroom-floral-tapestry-plates.jpeg", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/olive-plaster-heritage-bedroom.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/sunlit-oak-divider-lounge.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/sunlit-sage-study-with-terracotta-tiles.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-minimalist-living-room-retreat.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-minimalist-tv-wall-living-room.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-minimalist-walnut-home-office.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-modern-foyer-with-sunburst-mirror.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-modern-living-room-with-gold-birds.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-rattan-kitchen-dining-retreat.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-walnut-kitchen-retreat.png", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-wood-bedroom-rattan-ceiling-textured-panel.jpeg", sub: "Ethnic" },
        { src: "img/projects/traditional/ethnic/warm-wooden-grid-headboard-bedroom-wicker-pendants.jpeg", sub: "Ethnic" }
      ]
    },
    {
      id: "contemporary",
      index: "[02]",
      title: "Contemporary",
      subcategories: ["Contemporary", "Modern", "Modern Luxury"],
      cover: "img/projects/contemporary/contemporary/open-plan-living-staircase-dining-courtyard.jpeg",
      items: [
        { src: "img/projects/contemporary/contemporary/arched-tv-wall-rattan-ceiling-living-room.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/curved-boucle-sofa-wavy-rug-living-room.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/dining-room-rattan-pendants-indoor-garden.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/glass-enclosed-indoor-courtyard-dining-aerial.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/indoor-courtyard-tree-arched-dining-view.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/open-plan-living-staircase-dining-courtyard.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/open-slatted-walnut-pantry-shelving.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/plaster-niche-wall-wooden-dining-table.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/warm-walnut-kitchen-arched-entry-indoor-tree.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/contemporary/warm-walnut-kitchen-slatted-pantry-doors.jpeg", sub: "Contemporary" },
        { src: "img/projects/contemporary/modern-luxury/elegant-luxury-living-room-with-warm-accents.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/elegant-modern-foyer-with-golden-ring-chandelier.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/illuminated-brass-ganesha-puja-niche.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/luxurious-forest-green-bedroom-retreat.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/modern-luxury-living-room-with-sculptural-lighting.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/modern-neutral-living-room-with-sculptural-elegance.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/patterned-sectional-living-room-walnut-fluted-wall.jpeg", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/serene-arched-mural-living-room.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-contemporary-tv-wall-living-room.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-luxury-bedroom-retreat.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-luxury-dining-room-with-arched-mirror.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-luxury-media-wall-with-netflix-display.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-marble-and-bronze-living-room.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-gallery-living-room.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-living-room-with-bronze-decor.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-luxury-bedroom.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-luxury-bedroom-wardrobe-vanity-view.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-luxury-tv-wall.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-modern-open-plan-living-room.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-neutral-living-room-elegance.png", sub: "Modern Luxury" },
        { src: "img/projects/contemporary/modern-luxury/warm-walnut-and-marble-tv-wall.png", sub: "Modern Luxury" }
      ]
    },
    {
      id: "minimalist",
      index: "[03]",
      title: "Minimalist",
      subcategories: ["Minimal", "Organic"],
      cover: "img/projects/minimalist/organic/organic-topographic-wall-minimalist-bedroom.jpeg",
      items: [
        { src: "img/projects/minimalist/organic/organic-topographic-wall-minimalist-bedroom.jpeg", sub: "Organic" }
      ]
    },
    {
      id: "luxury",
      index: "[04]",
      title: "Luxury",
      subcategories: ["Luxury", "European", "Neo Classical"],
      cover: "img/projects/luxury/luxury/warm-beige-marble-tv-wall-fireplace-living-room.jpeg",
      items: [
        { src: "img/projects/luxury/luxury/warm-beige-marble-tv-wall-fireplace-living-room.jpeg", sub: "Luxury" },
        { src: "img/projects/luxury/european/elegant-sage-green-living-room.png", sub: "European" },
        { src: "img/projects/luxury/european/elegant-sage-living-room-retreat.png", sub: "European" },
        { src: "img/projects/luxury/european/elegant-teal-bedroom-with-palm-mural.png", sub: "European" },
        { src: "img/projects/luxury/european/modern-minimalist-living-room-retreat.png", sub: "European" },
        { src: "img/projects/luxury/european/warm-minimalist-kitchen-with-gold-accents.png", sub: "European" },
        { src: "img/projects/luxury/european/warm-modern-kitchen-with-marble-island.png", sub: "European" },
        { src: "img/projects/luxury/neo-classical/warm-beige-modern-kitchen-wall.png", sub: "Neo Classical" },
        { src: "img/projects/luxury/neo-classical/warm-contemporary-kitchen-with-gold-accents.png", sub: "Neo Classical" },
        { src: "img/projects/luxury/neo-classical/warm-modern-luxury-kitchen.png", sub: "Neo Classical" }
      ]
    },
    {
      id: "lifestyle",
      index: "[05]",
      title: "Lifestyle",
      subcategories: ["Kids", "Friends Inspired", "Tropical"],
      cover: "img/projects/lifestyle/tropical/teal-vaulted-ceiling-living-room-arched-niche.jpeg",
      items: [
        { src: "img/projects/lifestyle/kids/navy-blue-kids-bedroom-arched-study-desk-angle.jpeg", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-kids-bedroom-arched-study-desk-front.jpeg", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-kids-bedroom-wardrobe-and-study-view.jpeg", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-twin-kids-bedroom-heart-arch-angle.jpeg", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/navy-blue-twin-kids-bedroom-heart-arch-front.jpeg", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/pastel-pink-kids-bedroom-hot-air-balloon-mural.jpeg", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/sunlit-blush-bedroom-retreat.png", sub: "Kids" },
        { src: "img/projects/lifestyle/kids/warm-blush-modern-bedroom-retreat.png", sub: "Kids" },
        { src: "img/projects/lifestyle/friends-inspired/bright-cream-kitchen-sage-smeg-fridge-oak-island.jpeg", sub: "Friends Inspired" },
        { src: "img/projects/lifestyle/friends-inspired/purple-living-room-central-perk-sign.jpeg", sub: "Friends Inspired" },
        { src: "img/projects/lifestyle/friends-inspired/teal-kitchen-exposed-brick-wall-island.jpeg", sub: "Friends Inspired" },
        { src: "img/projects/lifestyle/tropical/teal-vaulted-ceiling-living-room-arched-niche.jpeg", sub: "Tropical" }
      ]
    },
    {
      id: "character-heritage",
      index: "[06]",
      title: "Character & Heritage",
      subcategories: ["Gothic", "Vintage"],
      cover: "img/projects/character-heritage/gothic/gothic-living-room-botanical-arches-burgundy-sofa.jpeg",
      items: [
        { src: "img/projects/character-heritage/gothic/dark-gothic-dining-room-plum-velvet-chairs.jpeg", sub: "Gothic" },
        { src: "img/projects/character-heritage/gothic/dark-marble-arched-tv-wall-living-room.jpeg", sub: "Gothic" },
        { src: "img/projects/character-heritage/gothic/gothic-bedroom-rattan-ceiling-burgundy-bed.jpeg", sub: "Gothic" },
        { src: "img/projects/character-heritage/gothic/gothic-living-room-botanical-arches-burgundy-sofa.jpeg", sub: "Gothic" }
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
  const backBtn = document.getElementById("projectsBackBtn");
  const projectsSection = document.getElementById("projects");

  const lightbox = document.getElementById("projectsLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (!categoryGrid || !galleryGrid) return;

  let activeCategory = null;
  let activeSubcategory = "All";
  let visibleItems = [];
  let lightboxIndex = 0;

  function formatTitle(src) {
    const file = src.split("/").pop().replace(/\.[^.]+$/, "");
    return file
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  function renderCategories() {
    categoryGrid.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-category-card";
      card.setAttribute("data-category", cat.id);
      card.setAttribute("aria-label", `View ${cat.title} projects (${cat.items.length} spaces)`);

      const countLabel = cat.items.length === 1 ? "1 SPACE" : `${cat.items.length} SPACES`;

      card.innerHTML = `
        <div class="project-category-media">
          <img src="${cat.cover}" alt="${cat.title} interior design" loading="lazy" />
          <div class="project-category-overlay">
            <span class="project-category-cta">VIEW GALLERY &rarr;</span>
          </div>
        </div>
        <div class="project-category-body">
          <div class="project-category-top">
            <span>${cat.index}</span>
            <span>${countLabel}</span>
          </div>
          <h3 class="project-category-title">${cat.title}</h3>
          <p class="project-category-subs">${cat.subcategories.join(" &middot; ")}</p>
        </div>
      `;

      card.addEventListener("click", () => openCategory(cat.id));
      categoryGrid.appendChild(card);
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
      const title = formatTitle(item.src);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-photo-card";
      card.setAttribute("aria-label", `Inspect ${title}`);

      card.innerHTML = `
        <div class="project-photo-media">
          <img src="${item.src}" alt="${title}" loading="lazy" />
        </div>
        <div class="project-photo-meta">
          <span class="project-photo-sub">${item.sub}</span>
          <span class="project-photo-title">${title}</span>
        </div>
      `;

      card.addEventListener("click", () => openLightbox(idx));
      galleryGrid.appendChild(card);
    });
  }

  function openLightbox(index) {
    if (!visibleItems.length) return;
    lightboxIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[lightboxIndex];
    const title = formatTitle(item.src);

    lightboxImg.src = item.src;
    lightboxImg.alt = title;
    lightboxTag.textContent = `${activeCategory.title} / ${item.sub}`;
    lightboxTitle.textContent = title;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (lightbox.hidden || !visibleItems.length) return;
    openLightbox(lightboxIndex + delta);
  }

  backBtn.addEventListener("click", showAllCategories);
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
    });
  }

  document.querySelectorAll("[data-scroll-target]").forEach((el) => {
    const targetId = el.getAttribute("data-scroll-target");
    const scrollToTarget = () => {
      if (heroNavContainer && heroNavContainer.classList.contains("is-menu-open")) {
        heroNavContainer.classList.remove("is-menu-open");
        if (mobileMenuToggle) mobileMenuToggle.setAttribute("aria-expanded", "false");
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
        scrollToTarget();
      }
    });
  });

  renderCategories();
})();
