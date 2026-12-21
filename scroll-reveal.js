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

  function WordReveal(element, options) {
    options = options || {};
    if (!element || element.nodeType !== 1 || element.classList.contains('word-reveal')) return;

    this.element = element;
    this.delay = Math.max(0, Number(options.delay) || 0);
    this.stagger = Math.max(0, Number(options.stagger) || 0);
    this.wordIndex = 0;
    this.observer = null;
    this.wrapWords();
    element.classList.add('word-reveal');

    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (options.immediate) {
      this.scheduleReveal();
    } else if (reduceMotion || !('IntersectionObserver' in global)) {
      this.reveal();
    } else {
      var self = this;
      this.observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          self.reveal();
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
      this.observer.observe(element);
    }
  }

  WordReveal.prototype.wrapWords = function () {
    var textNodes = [];
    var walker = document.createTreeWalker(this.element, global.NodeFilter.SHOW_TEXT);
    var node;

    while ((node = walker.nextNode())) {
      if (/\S/.test(node.nodeValue)) textNodes.push(node);
    }

    var self = this;
    textNodes.forEach(function (textNode) {
      var fragment = document.createDocumentFragment();
      var parts = textNode.nodeValue.match(/\s+|\S+/g) || [];

      parts.forEach(function (part) {
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
          return;
        }

        var mask = document.createElement('span');
        var word = document.createElement('span');
        mask.className = 'word-reveal-mask';
        word.className = 'word-reveal-word';
        word.textContent = part;
        word.style.setProperty(
          '--word-reveal-delay',
          (self.delay + self.wordIndex * self.stagger) + 'ms'
        );
        self.wordIndex += 1;
        mask.appendChild(word);
        fragment.appendChild(mask);
      });

      textNode.parentNode.replaceChild(fragment, textNode);
    });
  };

  WordReveal.prototype.scheduleReveal = function () {
    var self = this;
    global.requestAnimationFrame(function () {
      global.requestAnimationFrame(function () {
        self.reveal();
      });
    });
  };

  WordReveal.prototype.reveal = function () {
    this.element.classList.add('is-word-revealed');
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  };

  global.WordReveal = WordReveal;

  function mount(selector, options) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (element) {
      new WordReveal(element, options);
    });
  }

  function initializeWordReveals() {
    var displayOptions = { stagger: 32 };
    var bodyOptions = { stagger: 18 };
    var heroDisplayOptions = { stagger: 32, delay: 100, immediate: true };
    var heroBodyOptions = { stagger: 18, delay: 100, immediate: true };

    mount('.hero-kicker, .hero-editorial-title', heroDisplayOptions);
    mount('.hero-editorial-subtitle', heroBodyOptions);

    mount(
      '.pa-eyebrow, .pa-heading, ' +
      '.philosophy-story-eyebrow, .philosophy-story-heading, ' +
      '.editorial-panel-heading, .approach-eyebrow > span:first-child, ' +
      '.approach-heading, .projects-eyebrow, .projects-heading',
      displayOptions
    );
    mount(
      '.philosophy-story-body p, .editorial-panel-copy, .approach-intro, .projects-intro',
      bodyOptions
    );
  }

  function initializeBeliefReveal() {
    var section = document.querySelector('.belief-section');
    if (!section) return;

    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !global.IntersectionObserver) {
      section.classList.add('is-belief-revealed');
      return;
    }

    section.classList.add('has-belief-reveal');
    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        section.classList.add('is-belief-revealed');
        observer.disconnect();
      });
    }, { threshold: 0.2 });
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
  initializeBeliefReveal();
  initializeFeaturedProjectParallax();
})(window);