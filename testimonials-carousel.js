(function () {
  'use strict';

  var carousel = document.querySelector('.testimonials-carousel');
  if (!carousel) return;

  var slides = [
    {
      name: 'Keerthana',
      initials: 'K',
      image: 'img/projects/luxury/european/elegant-sage-green-living-room.webp',
      alt: 'Sage-green living room with soft seating and warm accents',
      quote: 'Honestly, we wanted a home with a little bit of everything — character, warmth, style and a touch of quirkiness! The mix of mid-century furniture, earthy Wabi-Sabi textures and organic forms turned out to be just what we had in mind. We love how nothing feels too perfect or overdone, yet everything comes together beautifully. It’s cosy, full of personality and has its own little vibe!'
    },
    {
      name: 'Ashwin',
      initials: 'A',
      image: 'img/projects/traditional/chettinad/walnut-and-sage-kitchen-retreat.webp',
      alt: 'Walnut kitchen with sage details and a warm, natural palette',
      quote: 'Right from the beginning, we wanted our home to have a traditional feel without looking too old-fashioned. We love the way the Chettinad influences come through in the wooden details, earthy colours and little design elements. Every space feels warm and inviting, with a lovely mix of tradition and modern comfort. It feels like a home with a story, and that’s exactly what we wanted.'
    },
    {
      name: 'Shreya & Ajay',
      initials: 'S&A',
      image: 'img/projects/contemporary/contemporary/open-plan-living-staircase-dining-courtyard.webp',
      alt: 'Contemporary open-plan home with a bright dining space and courtyard',
      quote: 'We wanted a home that brought together our roots in Mysore and Kolkata while embracing our modern lifestyle. Since we live with our parents, creating a space that felt warm, comfortable and welcoming for everyone was important to us. We love how the design blends subtle traditional touches with a contemporary feel. It feels personal, effortless and truly like home — a beautiful mix of both our worlds.'
    }
  ];

  var images = Array.prototype.slice.call(
    carousel.querySelectorAll('.testimonial-slide-image')
  );
  var quote = carousel.querySelector('.testimonial-quote p');
  var name = carousel.querySelector('.testimonial-name');
  var avatar = carousel.querySelector('.testimonial-avatar');
  var counter = carousel.querySelector('.testimonial-counter');
  var progress = carousel.querySelector('.testimonial-progress');
  var progressFill = carousel.querySelector('.testimonial-progress-fill');
  var previousButton = carousel.querySelector('[aria-label="Previous testimonial"]');
  var nextButton = carousel.querySelector('[aria-label="Next testimonial"]');
  var activeSlide = 0;
  var activeLayer = 0;
  var imageRequest = 0;
  var slideDuration = 6500;
  var elapsed = 0;
  var lastTimestamp = 0;
  var frameId = null;
  var pointerInside = false;
  var focusInside = false;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lastAnnouncedProgress = -1;

  function updateCopy(index) {
    var slide = slides[index];
    quote.textContent = slide.quote;
    name.textContent = slide.name;
    avatar.textContent = slide.initials;

    var value = String(index + 1).padStart(2, '0') + '/' +
      String(slides.length).padStart(2, '0');
    counter.textContent = value;
    progress.setAttribute('aria-valuetext', value + ', 0% elapsed');
  }

  function updateProgress(fraction) {
    var boundedFraction = Math.max(0, Math.min(1, fraction));
    var percent = Math.floor(boundedFraction * 100);
    progressFill.style.transform = 'scaleX(' + boundedFraction + ')';

    if (percent !== lastAnnouncedProgress) {
      progress.setAttribute('aria-valuenow', String(percent));
      progress.setAttribute(
        'aria-valuetext',
        counter.textContent + ', ' + percent + '% elapsed'
      );
      lastAnnouncedProgress = percent;
    }
  }

  function isPaused() {
    return pointerInside || focusInside || reducedMotion.matches;
  }

  function stopCountdown() {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }
    lastTimestamp = 0;
  }

  function advanceCountdown(timestamp) {
    frameId = null;
    if (isPaused()) return;

    if (lastTimestamp) elapsed += timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    var fraction = elapsed / slideDuration;
    updateProgress(fraction);

    if (fraction >= 1) {
      showSlide(activeSlide + 1);
      return;
    }

    frameId = window.requestAnimationFrame(advanceCountdown);
  }

  function startCountdown() {
    if (isPaused() || frameId !== null) return;
    lastTimestamp = 0;
    frameId = window.requestAnimationFrame(advanceCountdown);
  }

  function resetCountdown() {
    stopCountdown();
    elapsed = 0;
    lastAnnouncedProgress = -1;
    updateProgress(0);
    startCountdown();
  }

  function updatePauseState() {
    if (isPaused()) {
      stopCountdown();
    } else {
      startCountdown();
    }
  }

  function updateImage(index) {
    var slide = slides[index];
    var nextLayer = 1 - activeLayer;
    var nextImage = images[nextLayer];
    var request = ++imageRequest;

    function activateImage() {
      if (request !== imageRequest) return;

      nextImage.onload = null;
      nextImage.onerror = null;
      nextImage.alt = slide.alt;
      nextImage.removeAttribute('aria-hidden');
      nextImage.classList.add('is-active');

      var previousImage = images[activeLayer];
      previousImage.classList.remove('is-active');
      previousImage.alt = '';
      previousImage.setAttribute('aria-hidden', 'true');
      activeLayer = nextLayer;
    }

    nextImage.onload = activateImage;
    nextImage.onerror = function () {
      if (request !== imageRequest) return;
      nextImage.onload = null;
      nextImage.onerror = null;
      console.error('Unable to load testimonial image: ' + slide.image);
    };
    nextImage.src = slide.image;

    if (nextImage.complete && nextImage.naturalWidth > 0) {
      activateImage();
    }
  }

  function showSlide(index) {
    var nextIndex = (index + slides.length) % slides.length;
    activeSlide = nextIndex;
    updateCopy(activeSlide);
    updateImage(activeSlide);
    resetCountdown();
  }

  updateCopy(activeSlide);
  updateProgress(0);

  previousButton.addEventListener('click', function () {
    showSlide(activeSlide - 1);
  });

  nextButton.addEventListener('click', function () {
    showSlide(activeSlide + 1);
  });

  carousel.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(activeSlide - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeSlide + 1);
    }
  });

  carousel.addEventListener('mouseenter', function () {
    pointerInside = true;
    updatePauseState();
  });

  carousel.addEventListener('mouseleave', function () {
    pointerInside = false;
    updatePauseState();
  });

  carousel.addEventListener('focusin', function () {
    focusInside = true;
    updatePauseState();
  });

  carousel.addEventListener('focusout', function (event) {
    focusInside = Boolean(event.relatedTarget && carousel.contains(event.relatedTarget));
    updatePauseState();
  });

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', updatePauseState);
  } else if (typeof reducedMotion.addListener === 'function') {
    reducedMotion.addListener(updatePauseState);
  }

  startCountdown();
})();
