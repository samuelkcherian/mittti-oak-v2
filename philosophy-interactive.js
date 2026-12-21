(function () {
  var section = document.querySelector('.philosophy-interactive-section');
  if (!section) return;

  var triggers = Array.prototype.slice.call(section.querySelectorAll('[data-philosophy-step]'));
  var images = Array.prototype.slice.call(section.querySelectorAll('[data-philosophy-image]'));

  function activateStep(step) {
    triggers.forEach(function (trigger) {
      var isActive = trigger.getAttribute('data-philosophy-step') === step;
      var item = trigger.closest('.philosophy-menu-item');
      var description = section.querySelector('#' + trigger.getAttribute('aria-controls'));

      item.classList.toggle('is-active', isActive);
      trigger.setAttribute('aria-expanded', String(isActive));
      description.setAttribute('aria-hidden', String(!isActive));
    });

    images.forEach(function (image) {
      var isActive = image.getAttribute('data-philosophy-image') === step;
      image.classList.toggle('is-active', isActive);
      image.alt = isActive ? image.getAttribute('data-alt') : '';
      image.setAttribute('aria-hidden', String(!isActive));
    });
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      activateStep(trigger.getAttribute('data-philosophy-step'));
    });
  });
})();
