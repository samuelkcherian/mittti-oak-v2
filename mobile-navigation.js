(function () {
  var navigation = document.querySelector('.hero-and-navigation');
  var toggle = document.getElementById('mobileMenuToggle');
  var links = document.getElementById('mobileNavDrawer');
  if (!navigation || !toggle || !links) return;

  var previousOverflow = null;

  function setMenuOpen(isOpen) {
    navigation.classList.toggle('is-menu-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

    if (isOpen) {
      previousOverflow = {
        document: document.documentElement.style.overflow,
        body: document.body.style.overflow
      };
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else if (previousOverflow) {
      document.documentElement.style.overflow = previousOverflow.document;
      document.body.style.overflow = previousOverflow.body;
      previousOverflow = null;
    }
  }

  toggle.addEventListener('click', function () {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  links.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
    }
  });

  window.addEventListener('resize', function () {
    if (window.matchMedia('(min-width: 992px)').matches
      && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
    }
  });
})();
