(function () {
  var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lenis = null;
  var animationFrame = 0;

  function scrollToAnchor(event) {
    if (!lenis || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    var hash = link.getAttribute('href');
    if (!hash || hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target);
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
  }

  function start() {
    if (lenis || typeof window.Lenis !== 'function') return;

    lenis = new window.Lenis({
      duration: 1.05,
      lerp: 0,
      smoothWheel: true,
      smoothTouch: true,
      touchMultiplier: 1.5,
      autoRaf: false
    });

    if (window.ScrollTrigger && typeof window.ScrollTrigger.update === 'function') {
      lenis.on('scroll', function () {
        window.ScrollTrigger.update();
      });
    }

    function raf(time) {
      if (!lenis) return;
      lenis.raf(time);
      animationFrame = window.requestAnimationFrame(raf);
    }

    animationFrame = window.requestAnimationFrame(raf);
    document.addEventListener('click', scrollToAnchor);
  }

  function stop() {
    if (!lenis) return;
    document.removeEventListener('click', scrollToAnchor);
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    lenis.destroy();
    lenis = null;
  }

  if (!motionPreference.matches) start();

  if (motionPreference.addEventListener) {
    motionPreference.addEventListener('change', function (event) {
      if (event.matches) stop();
      else start();
    });
  } else {
    motionPreference.addListener(function (event) {
      if (event.matches) stop();
      else start();
    });
  }
})();
