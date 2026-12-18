(function () {
  'use strict';

  var section = document.querySelector('.philosophy-story-section');
  var svg = section && section.querySelector('.architectural-elevation');

  if (!section || !svg) return;

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    section.classList.add('is-in-view');
    return;
  }

  var paths = svg.querySelectorAll(
    '.architectural-elevation__outer-arch, ' +
    '.architectural-elevation__inner-arch'
  );

  Array.prototype.forEach.call(paths, function (path) {
    var length = path.getTotalLength();
    path.style.setProperty('--elevation-length', length + 'px');
  });

  section.classList.add('has-elevation-reveal');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      section.classList.add('is-in-view');
      observer.unobserve(section);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  observer.observe(section);
})();
