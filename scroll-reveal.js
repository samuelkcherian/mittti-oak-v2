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

  function isPastEntryPoint(entry, threshold) {
    return (entry.isIntersecting && entry.intersectionRatio >= threshold) ||
      entry.boundingClientRect.bottom <= 0;
  }

  function splitTextIntoLines(element) {
    if (element.childNodes.length !== 1 || element.firstChild.nodeType !== global.Node.TEXT_NODE) {
      return false;
    }

    if (global.getComputedStyle(element).display === 'inline') return false;

    var textNode = element.firstChild;
    var text = textNode.nodeValue;
    var wordPattern = /\S+/g;
    var range = document.createRange();
    var lines = [];
    var match;

    while ((match = wordPattern.exec(text))) {
      range.setStart(textNode, match.index);
      range.setEnd(textNode, match.index + match[0].length);
      var bounds = range.getBoundingClientRect();
      var lineTop = Math.round(bounds.top);
      var line = lines[lines.length - 1];

      if (!line || line.top !== lineTop) {
        line = { top: lineTop, start: match.index, end: match.index + match[0].length };
        lines.push(line);
      } else {
        line.end = match.index + match[0].length;
      }
    }

    if (!lines.length) return false;

    var fragment = document.createDocumentFragment();
    lines.forEach(function (line, index) {
      var lineWrapper = document.createElement('span');
      var lineContent = document.createElement('span');
      lineWrapper.className = 'text-reveal-line';
      lineContent.className = 'text-reveal-line-inner';
      lineContent.textContent = text.slice(line.start, line.end);
      lineContent.style.transitionDelay = (index * 75) + 'ms';
      lineWrapper.appendChild(lineContent);
      fragment.appendChild(lineWrapper);
    });

    element.replaceChild(fragment, textNode);
    return true;
  }

  function TextReveal(element) {
    if (!element || element.nodeType !== 1 || element.classList.contains('text-reveal')) return;

    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !global.IntersectionObserver || !isBelowViewport(element)) return;

    this.element = element;
    this.observer = null;
    if (splitTextIntoLines(element)) {
      element.classList.add('text-reveal');
      this.revealedClass = 'is-text-revealed';
      this.threshold = 0.5;
    } else {
      element.classList.add('text-reveal-fallback');
      this.revealedClass = 'is-text-revealed';
      this.threshold = 0.01;
    }

    var self = this;
    this.observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!isPastEntryPoint(entry, self.threshold)) return;
        self.reveal();
      });
    }, { threshold: this.threshold });
    this.observer.observe(element);
  }

  TextReveal.prototype.reveal = function () {
    this.element.classList.add(this.revealedClass);
    if (!this.observer) return;
    this.observer.unobserve(this.element);
    this.observer = null;
  };

  function initializeTextReveals() {
    var targets = document.querySelectorAll(
      '.pa-eyebrow, .pa-heading, ' +
      '.philosophy-story-eyebrow, .philosophy-story-heading, ' +
      '.editorial-panel-heading, .approach-eyebrow > span:first-child, ' +
      '.approach-heading, .projects-eyebrow, .projects-heading, ' +
      '.belief-heading, .philosophy-principles-heading, .featured-projects-heading, ' +
      '.projects-page-title, .projects-page-card-title, .contact-page-title, ' +
      '.philosophy-story-body p, .editorial-panel-copy, .approach-intro, .projects-intro'
    );
    Array.prototype.forEach.call(targets, function (element) {
      new TextReveal(element);
    });
  }

  function initializePageReveals() {
    var elements = document.querySelectorAll(
      '.projects-page-intro-row, .projects-page-card, ' +
      '.contact-page-details, .contact-page-form-intro, .contact-page-field, ' +
      '.featured-project'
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

  function revealImage(image) {
    function show() {
      image.classList.add('is-image-revealed');
      function cleanup(event) {
        if (event.propertyName !== 'transform') return;
        image.classList.remove('image-reveal', 'is-image-revealed');
        image.removeEventListener('transitionend', cleanup);
      }
      image.addEventListener('transitionend', cleanup);
    }

    if (image.complete) {
      global.requestAnimationFrame(show);
      return;
    }

    function onImageReady() {
      image.removeEventListener('load', onImageReady);
      image.removeEventListener('error', onImageReady);
      show();
    }

    image.addEventListener('load', onImageReady, { once: true });
    image.addEventListener('error', onImageReady, { once: true });
  }

  function initializeImageReveals() {
    var images = document.querySelectorAll(
      '.projects-page-media img, #philosophyStack .pa-icon-tile img'
    );
    var reduceMotion = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!images.length || reduceMotion || !global.IntersectionObserver) return;

    var pending = Array.prototype.filter.call(images, isBelowViewport);
    if (!pending.length) return;

    pending.forEach(function (image) {
      image.classList.add('image-reveal');
    });

    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!isPastEntryPoint(entry, 0.01)) return;
        observer.unobserve(entry.target);
        revealImage(entry.target);
      });
    }, { threshold: 0.01 });

    pending.forEach(function (image) {
      observer.observe(image);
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
    var animationFrame = 0;
    var pendingReveals = [];

    frames.forEach(function (frame) {
      if (!isBelowViewport(frame)) return;
      frame.classList.add('has-image-reveal');
      pendingReveals.push(frame);
    });

    function updateParallax() {
      animationFrame = 0;
      activeFrames.forEach(function (frame) {
        var image = frame.querySelector('img');
        if (!image) return;

        var bounds = frame.getBoundingClientRect();
        var progress = Math.max(
          0,
          Math.min(1, (global.innerHeight - bounds.top) / (global.innerHeight + bounds.height))
        );
        var maxDrift = frame.clientHeight * 0.035;
        image.style.setProperty('--featured-parallax-y', (-maxDrift * progress) + 'px');
      });
    }

    function scheduleParallaxUpdate() {
      if (!animationFrame) {
        animationFrame = global.requestAnimationFrame(updateParallax);
      }
    }

    function revealFrameImage(frame) {
      var image = frame.querySelector('img');
      if (!image || image.complete) {
        frame.classList.add('is-image-revealed');
        return;
      }

      function onImageReady() {
        image.removeEventListener('load', onImageReady);
        image.removeEventListener('error', onImageReady);
        frame.classList.add('is-image-revealed');
      }

      image.addEventListener('load', onImageReady, { once: true });
      image.addEventListener('error', onImageReady, { once: true });
    }

    var observer = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          activeFrames.add(entry.target);
          scheduleParallaxUpdate();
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

    global.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
    global.addEventListener('resize', scheduleParallaxUpdate);

    if (pendingReveals.length) {
      var revealObserver = new global.IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!isPastEntryPoint(entry, 0.01)) return;
          revealObserver.unobserve(entry.target);
          revealFrameImage(entry.target);
        });
      }, { threshold: 0.01 });

      pendingReveals.forEach(function (frame) {
        revealObserver.observe(frame);
      });
    }

    global.addEventListener('pageshow', scheduleParallaxUpdate);
  }

  initializeTextReveals();
  initializePageReveals();
  initializeImageReveals();
  initializeBeliefReveal();
  initializeFeaturedProjectParallax();
})(window);