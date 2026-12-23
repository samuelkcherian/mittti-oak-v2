(function () {
  'use strict';

  var section = document.querySelector('.material-associations');

  if (!section) return;

  var rows = section.querySelectorAll('.material-associations-row');
  Array.prototype.forEach.call(rows, function (row, index) {
    row.style.setProperty('--association-delay', (index * 45) + 'ms');
  });

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sectionIsBelowViewport = section.getClientRects().length &&
    section.getBoundingClientRect().top >= window.innerHeight;

  if (reduceMotion || !('IntersectionObserver' in window) || !sectionIsBelowViewport) {
    section.classList.add('is-in-view');
    return;
  }

  section.classList.add('has-scroll-reveal');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) return;

      section.classList.add('is-in-view');
      observer.unobserve(section);
    });
  }, {
    threshold: 0.01
  });

  observer.observe(section);
})();