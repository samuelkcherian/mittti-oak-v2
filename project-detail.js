(function () {
  window.resetProjectTransitionState();
  window.addEventListener("pageshow", window.resetProjectTransitionState);

  const projects = window.PROJECTS;
  if (!Array.isArray(projects) || projects.length < 3) {
    throw new Error("Project detail data must include at least three projects.");
  }

  const requestedId = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === requestedId) || projects[0];
  const hero = document.getElementById("projectDetailHero");
  const heroBackdrop = document.getElementById("projectHeroBackdrop");
  const heroImage = document.getElementById("projectHeroImage");
  const navigation = document.getElementById("projectDetailNav");
  const navigationContainer = navigation && navigation.closest(".hero-and-navigation");
  const menuToggle = document.getElementById("mobileMenuToggle");

  if (!hero || !heroBackdrop || !heroImage || !navigation || !navigationContainer) {
    throw new Error("Project detail page is missing required layout elements.");
  }

  document.title = project.title
    ? `${project.title} — Mittti Oak`
    : "Mittti Oak | Home interior designers in Bengaluru";
  heroBackdrop.src = project.heroImage;
  heroImage.src = project.heroImage;
  heroImage.alt = `${project.title} interior`;
  document.getElementById("projectTitle").textContent = project.title;
  document.getElementById("projectLead").textContent = project.lead;
  document.getElementById("projectLocation").textContent = project.location;
  document.getElementById("projectType").textContent = project.type;

  const story = document.getElementById("projectStory");
  project.story.forEach((paragraph) => {
    const element = document.createElement("p");
    element.textContent = paragraph;
    story.append(element);
  });

  const gallery = document.getElementById("projectGallery");
  project.gallery.forEach((imagePath, index) => {
    const frame = document.createElement("div");
    frame.className = "project-detail-gallery-item";

    const image = document.createElement("img");
    image.src = imagePath;
    image.alt = `${project.title} interior detail ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";
    frame.append(image);
    gallery.append(frame);
  });

  function createNextProjectCard(nextProject) {
    const card = document.createElement("a");
    card.className = "projects-page-card";
    card.href = `project-detail.html?id=${encodeURIComponent(nextProject.id)}`;
    card.setAttribute("aria-label", `View ${nextProject.title}`);

    const media = document.createElement("div");
    media.className = "projects-page-media";

    const image = document.createElement("img");
    image.src = nextProject.heroImage;
    image.alt = nextProject.title;
    image.loading = "lazy";
    image.decoding = "async";
    media.append(image);

    const title = document.createElement("h3");
    title.className = "projects-page-card-title";
    title.textContent = nextProject.title;

    const metadata = document.createElement("dl");
    metadata.className = "projects-page-meta";
    [
      ["Location", nextProject.location],
      ["Type", nextProject.type]
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      item.append(term, description);
      metadata.append(item);
    });

    card.append(media, title, metadata);
    return card;
  }

  const nextProjectGrid = document.getElementById("nextProjectGrid");
  window.getNextProjects(project.id).forEach((nextProject) => {
    nextProjectGrid.append(createNextProjectCard(nextProject));
  });
  window.bindProjectNavigationTransitions(document.querySelector(".project-detail-main"));

  let lastScrollY = window.scrollY;
  let navigationFrame = 0;

  function updateNavigation() {
    navigationFrame = 0;
    const currentScrollY = window.scrollY;
    const heroBottom = hero.getBoundingClientRect().bottom + currentScrollY;
    const isPastHero = currentScrollY >= heroBottom - navigation.offsetHeight;

    navigation.classList.toggle("is-scrolled", isPastHero);
    if (!isPastHero || currentScrollY < lastScrollY - 2) {
      navigation.classList.remove("is-hidden");
    } else if (currentScrollY > lastScrollY + 2) {
      navigation.classList.add("is-hidden");
    }

    lastScrollY = currentScrollY;
  }

  function scheduleNavigationUpdate() {
    if (!navigationFrame) {
      navigationFrame = window.requestAnimationFrame(updateNavigation);
    }
  }

  window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
  window.addEventListener("resize", scheduleNavigationUpdate);
  scheduleNavigationUpdate();

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navigationContainer.classList.toggle("is-menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        navigationContainer.classList.remove("is-menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }
})();
