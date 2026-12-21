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
  var navigation = document.querySelector('.projects-page-shell .hero-and-navigation');
  var toggle = document.getElementById('mobileMenuToggle');
  var links = document.getElementById('mobileNavDrawer');

  if (main) window.bindProjectNavigationTransitions(main);
  if (!navigation || !toggle || !links) return;

  toggle.addEventListener('click', function () {
    var isOpen = navigation.classList.toggle('is-menu-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.addEventListener('click', function (event) {
    if (!event.target.closest('a')) return;
    navigation.classList.remove('is-menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
})();
