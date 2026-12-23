(function (global) {
  'use strict';

  function resetExitTransitionState() {
    var exitClasses = [
      'is-leaving',
      'page-leaving',
      'page-is-leaving',
      'is-page-leaving',
      'is-exiting',
      'page-exiting',
      'is-page-exiting',
      'page-transition-out',
      'is-transitioning-out'
    ];
    var selector = exitClasses.map(function (className) {
      return '.' + className;
    }).join(', ');

    Array.prototype.forEach.call(document.querySelectorAll(selector), function (element) {
      exitClasses.forEach(function (className) {
        element.classList.remove(className);
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('body, main'), function (element) {
      element.style.setProperty('transition', 'none', 'important');
      element.style.setProperty('opacity', '1', 'important');
      element.style.setProperty('transform', 'none', 'important');
      global.requestAnimationFrame(function () {
        element.style.removeProperty('transition');
        element.style.removeProperty('opacity');
        element.style.removeProperty('transform');
      });
    });
  }

  resetExitTransitionState();
  global.addEventListener('pageshow', resetExitTransitionState);

  function isBelowViewport(element) {
    if (!element.getClientRects().length) return false;
    return element.getBoundingClientRect().top >= global.innerHeight;
  }

  function WordReveal(element) {
    if (!element || element.nodeType !== 1 || element.classList.contains('word-reveal')) return;

    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !global.IntersectionObserver || !isBelowViewport(element)) return;

    this.element = element;
    this.observer = null;
    element.classList.add('word-reveal');

    var self = this;
    this.observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= global.innerHeight) return;
        self.reveal();
      });
    }, { threshold: 0.01 });
    this.observer.observe(element);
  }

  WordReveal.prototype.reveal = function () {
    this.element.classList.add('is-word-revealed');
    if (!this.observer) return;
    this.observer.disconnect();
    this.observer = null;
  };

  global.WordReveal = WordReveal;

  function mount(selector) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (element) {
      new WordReveal(element);
    });
  }

  function initializeWordReveals() {
    mount(
      '.pa-eyebrow, .pa-heading, ' +
      '.philosophy-story-eyebrow, .philosophy-story-heading, ' +
      '.editorial-panel-heading, .approach-eyebrow > span:first-child, ' +
      '.approach-heading, .projects-eyebrow, .projects-heading'
    );
    mount(
      '.philosophy-story-body p, .editorial-panel-copy, .approach-intro, .projects-intro'
    );
  }

  function initializePageReveals() {
    var elements = document.querySelectorAll(
      '.projects-page-title, .projects-page-intro-row, .projects-page-card, ' +
      '.contact-page-title, .contact-page-details, .contact-page-form-intro, .contact-page-field, ' +
      '.featured-project, #philosophyStack .pa-icon-tile img'
    );
    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!elements.length || reduceMotion || !global.IntersectionObserver) return;

    var pending = Array.prototype.filter.call(elements, isBelowViewport);
    if (!pending.length) return;

    pending.forEach(function (element) {
      element.classList.add('scroll-reveal');
    });

    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= global.innerHeight) return;
        entry.target.classList.add('is-scroll-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.01 });

    pending.forEach(function (element) {
      observer.observe(element);
    });
  }

  function initializeBeliefReveal() {
    var section = document.querySelector('.belief-section');
    if (!section) return;

    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !global.IntersectionObserver || !isBelowViewport(section)) {
      section.classList.add('is-belief-revealed');
      return;
    }

    section.classList.add('has-belief-reveal');
    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= global.innerHeight) return;
        section.classList.add('is-belief-revealed');
        observer.disconnect();
      });
    }, { threshold: 0.01 });
    observer.observe(section);
  }

  function initializeFeaturedProjectParallax() {
    var frames = Array.prototype.slice.call(
      document.querySelectorAll('[data-featured-parallax]')
    );
    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!frames.length || reduceMotion || !global.IntersectionObserver) return;

    var activeFrames = new Set();
    var lastScrollY = global.scrollY;
    var animationFrame = 0;
    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          activeFrames.add(entry.target);
        } else {
          activeFrames.delete(entry.target);
          var image = entry.target.querySelector('img');
          if (image) image.style.setProperty('--featured-parallax-y', '0px');
        }
      });
    }, { rootMargin: '100px 0px' });

    frames.forEach(function (frame) {
      observer.observe(frame);
    });

    function updateParallax() {
      animationFrame = 0;
      var currentScrollY = global.scrollY;
      var scrollingUp = currentScrollY < lastScrollY;

      activeFrames.forEach(function (frame) {
        var image = frame.querySelector('img');
        if (!image) return;

        var frameBounds = frame.getBoundingClientRect();
        var travel = Math.max(
          0,
          Math.min(1, (global.innerHeight - frameBounds.top) / (global.innerHeight + frameBounds.height))
        );
        var maxDrift = frame.clientHeight * 0.035;
        var offset = scrollingUp ? -maxDrift * travel : 0;
        image.style.setProperty('--featured-parallax-y', offset + 'px');
      });

      lastScrollY = currentScrollY;
    }

    function scheduleParallaxUpdate() {
      if (!animationFrame) {
        animationFrame = global.requestAnimationFrame(updateParallax);
      }
    }

    global.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
    global.addEventListener('resize', scheduleParallaxUpdate);
    global.addEventListener('pageshow', function () {
      activeFrames.forEach(function (frame) {
        var image = frame.querySelector('img');
        if (image) image.style.setProperty('--featured-parallax-y', '0px');
      });
      lastScrollY = global.scrollY;
    });
  }

  initializeWordReveals();
  initializePageReveals();
  initializeBeliefReveal();
  initializeFeaturedProjectParallax();
})(window);