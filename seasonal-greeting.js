document.querySelectorAll('[data-seasonal="christmas"] .seasonal-greeting-dismiss').forEach(function (button) {
  button.addEventListener('click', function () {
    var greeting = button.closest('.seasonal-greeting');
    if (greeting) greeting.remove();
  });
});
