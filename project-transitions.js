(function () {
  var leaveClasses = [
    "is-leaving",
    "page-leaving",
    "page-is-leaving",
    "is-page-leaving",
    "is-exiting",
    "page-exiting",
    "is-page-exiting",
    "page-transition-out",
    "is-transitioning-out"
  ];

  window.resetProjectTransitionState = function () {
    var selector = leaveClasses.map(function (className) {
      return "." + className;
    }).join(", ");

    document.querySelectorAll(selector).forEach(function (element) {
      leaveClasses.forEach(function (className) {
        element.classList.remove(className);
      });
    });

    document.querySelectorAll("body, main").forEach(function (element) {
      element.style.setProperty("transition", "none", "important");
      element.style.setProperty("opacity", "1", "important");
      element.style.setProperty("transform", "none", "important");
      window.requestAnimationFrame(function () {
        element.style.removeProperty("transition");
        element.style.removeProperty("opacity");
        element.style.removeProperty("transform");
      });
    });
  };

  window.bindProjectNavigationTransitions = function (root) {
    if (!(root instanceof HTMLElement)) {
      throw new Error("Project navigation transitions need a root element.");
    }

    root.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a.projects-page-card");
      if (
        !link ||
        !root.contains(link) ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        (link.target && link.target !== "_self") ||
        link.hasAttribute("download") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const main = link.closest("main");
      if (!main || main.classList.contains("is-leaving")) return;

      event.preventDefault();
      const destination = link.href;
      let hasNavigated = false;

      function navigate() {
        if (hasNavigated) return;
        hasNavigated = true;
        window.location.assign(destination);
      }

      function finishTransition(transitionEvent) {
        if (transitionEvent.target !== main || transitionEvent.propertyName !== "opacity") return;
        window.clearTimeout(fallbackTimer);
        main.removeEventListener("transitionend", finishTransition);
        navigate();
      }

      main.addEventListener("transitionend", finishTransition);
      const fallbackTimer = window.setTimeout(navigate, 350);
      main.classList.add("is-leaving");
    });
  };
})();
