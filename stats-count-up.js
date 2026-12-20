(function () {
  'use strict';

  var stats = document.querySelector('.philosophy-story-stats');

  if (!stats) return;

  var values = Array.prototype.map.call(
    stats.querySelectorAll('.philosophy-story-stat strong'),
    function (element) {
      var text = element.textContent.trim();
      var match = text.match(/^(\d+)(\D*)$/);

      return {
        element: element,
        target: match ? Number(match[1]) : 0,
        suffix: match ? match[2] : '',
        finalText: text
      };
    }
  );

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  function animateCounts() {
    var duration = 1600;
    var startTime;

    function frame(currentTime) {
      if (startTime === undefined) startTime = currentTime;

      var elapsed = currentTime - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);

      values.forEach(function (value) {
        var current = Math.round(value.target * eased);
        value.element.textContent = current + value.suffix;
      });

      if (progress < 1) {
        window.requestAnimationFrame(frame);
        return;
      }

      values.forEach(function (value) {
        value.element.textContent = value.finalText;
      });
    }

    window.requestAnimationFrame(frame);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      observer.unobserve(stats);
      animateCounts();
    });
  }, {
    threshold: 0.3
  });

  observer.observe(stats);
})();
