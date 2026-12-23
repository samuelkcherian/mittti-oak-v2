(function () {
  var shell = document.querySelector('.projects-page-shell');
  var nav = document.querySelector('.hero-navigation-glass');
  if (shell) {
    function fitDesktop() {
      if (window.innerWidth > 900) {
        var zoom = document.documentElement.clientWidth / 1440;
        shell.style.zoom = zoom.toString();
        shell.style.setProperty('--site-zoom', zoom.toString());
      } else {
        shell.style.zoom = '';
        shell.style.setProperty('--site-zoom', '1');
      }
      if (nav) {
        nav.style.gridTemplateColumns = window.innerWidth <= 768 ? '1fr auto' : '';
      }
    }

    fitDesktop();
    window.addEventListener('resize', fitDesktop);
  }

  window.resetProjectTransitionState();
  window.addEventListener('pageshow', window.resetProjectTransitionState);

  var main = document.querySelector('.projects-page-main');

  if (main) window.bindProjectNavigationTransitions(main);
})();
