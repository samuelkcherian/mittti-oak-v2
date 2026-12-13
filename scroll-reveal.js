(function (global) {
  'use strict';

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

  initializeWordReveals();
})(window);