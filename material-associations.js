(function () {
  'use strict';

  var section = document.querySelector('.material-associations');

  if (!section) return;

  var rows = section.querySelectorAll('.material-associations-row');
  Array.prototype.forEach.call(rows, function (row, index) {
    row.style.setProperty('--association-delay', (270 + index * 90) + 'ms');
  });

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    section.classList.add('is-in-view');
    return;
  }

  section.classList.add('has-scroll-reveal');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      section.classList.add('is-in-view');
      observer.unobserve(section);
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  observer.observe(section);
})();