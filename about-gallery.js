(function () {
  var section = document.querySelector('.about-gallery-section');
  var viewport = section && section.querySelector('.about-gallery-strip');
  if (!viewport) return;

  var options = {
    layoutMode: 'columns',
    sizingMode: 'auto',
    minHeight: 0.30,
    maxHeight: 1,
    gap: 0,
    smoothing: 6,
    snap: true,
    enableScroll: true,
    scrollAxis: 'horizontal',
    autoplay: true,
    autoplaySpeed: 0.18
  };
  var sources = Array.prototype.slice.call(viewport.querySelectorAll('figure'));
  if (!sources.length) return;

  var cards = sources.map(function (main) {
    var image = main.querySelector('img');
    if (!image) return null;

    main.classList.add('about-gallery-card', 'about-gallery-card--main');
    image.draggable = false;

    var clone = main.cloneNode(true);
    clone.classList.add('about-gallery-card', 'about-gallery-card--clone');
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach(function (cloneImage) {
      cloneImage.alt = '';
      cloneImage.loading = 'lazy';
      cloneImage.decoding = 'async';
      cloneImage.draggable = false;
    });
    viewport.appendChild(clone);

    return { main: main, clone: clone };
  }).filter(Boolean);

  if (!cards.length) return;

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var current = 0;
  var target = 0;
  var width = 0;
  var height = 0;
  var inputWidth = 0;
  var pointer = null;
  var lastFrameTime = 0;
  var animationFrame = 0;
  var snapTimer = 0;
  var autoplayPausedUntil = 0;

  function render(currentPosition) {
    if (!width || !height) return;

    var n = cards.length;
    var columnWidth = (width - options.gap * n) / n;

    cards.forEach(function (card, k) {
      var p = (((k + currentPosition) % n) + n) % n;
      var scale = n === 1
        ? options.maxHeight
        : options.minHeight + (options.maxHeight - options.minHeight) * Math.min(p, n - 1) / (n - 1);
      var x = p * columnWidth;
      var y = height * (1 - scale);

      card.main.style.display = 'block';
      card.main.style.visibility = 'visible';
      card.main.style.width = (columnWidth / scale) + 'px';
      card.main.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0) scale(' + scale + ', ' + scale + ')';

      var cloneSlots = [p - n, p + n];
      var cloneSlot = cloneSlots.find(function (slot) {
        var cloneX = slot * columnWidth;
        return cloneX < width && cloneX + columnWidth > 0;
      });

      card.clone.style.display = 'block';
      card.clone.style.visibility = cloneSlot === undefined ? 'hidden' : 'visible';
      card.clone.style.width = (columnWidth / scale) + 'px';
      if (cloneSlot !== undefined) {
        var cloneScale = n === 1
          ? options.maxHeight
          : options.minHeight + (options.maxHeight - options.minHeight) * Math.max(0, Math.min(cloneSlot, n - 1)) / (n - 1);
        var cloneY = height * (1 - cloneScale);
        card.clone.style.width = (columnWidth / cloneScale) + 'px';
        card.clone.style.transform = 'translate3d(' + (cloneSlot * columnWidth) + 'px, ' + cloneY + 'px, 0) scale(' + cloneScale + ', ' + cloneScale + ')';
      }
    });
  }

  function measure() {
    var bounds = viewport.getBoundingClientRect();
    width = viewport.clientWidth;
    height = viewport.clientHeight;
    inputWidth = bounds.width;
    render(reducedMotion.matches ? 0 : current);
  }

  function scheduleSnap() {
    if (!options.snap || reducedMotion.matches) return;
    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(function () {
      target = Math.round(target);
    }, 140);
  }

  function registerInput() {
    autoplayPausedUntil = performance.now() + 1200;
    scheduleSnap();
  }

  function animate(now) {
    animationFrame = 0;
    if (reducedMotion.matches) return;

    var deltaTime = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 0;
    lastFrameTime = now;
    if (options.autoplay && now >= autoplayPausedUntil) {
      target += options.autoplaySpeed * deltaTime;
    }

    current += (target - current) * Math.min(1, deltaTime * options.smoothing);
    if (Math.abs(current) > 10000) {
      var cycles = Math.trunc(current / cards.length);
      current -= cycles * cards.length;
      target -= cycles * cards.length;
    }
    render(current);
    animationFrame = window.requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (!reducedMotion.matches && !animationFrame) {
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(animate);
    }
  }

  function handleWheel(event) {
    if (
      !options.enableScroll ||
      reducedMotion.matches ||
      options.scrollAxis !== 'horizontal' ||
      !event.deltaX ||
      Math.abs(event.deltaX) <= Math.abs(event.deltaY)
    ) return;
    event.preventDefault();
    target += event.deltaX / Math.max(1, inputWidth / cards.length);
    registerInput();
  }

  viewport.addEventListener('wheel', handleWheel, { passive: false });
  viewport.addEventListener('pointerdown', function (event) {
    event.preventDefault();
    if (event.button !== 0 || reducedMotion.matches) return;
    pointer = { id: event.pointerId, x: event.clientX, moved: false };
    viewport.setPointerCapture(event.pointerId);
    window.clearTimeout(snapTimer);
    autoplayPausedUntil = performance.now() + 1200;
  });
  viewport.addEventListener('dragstart', function (event) {
    event.preventDefault();
  });
  viewport.addEventListener('pointermove', function (event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    var deltaX = event.clientX - pointer.x;
    if (Math.abs(deltaX) > 0) {
      pointer.moved = true;
      target -= deltaX / Math.max(1, inputWidth / cards.length);
      pointer.x = event.clientX;
      autoplayPausedUntil = performance.now() + 1200;
      if (event.pointerType === 'mouse') event.preventDefault();
    }
  });

  function finishPointer(event) {
    if (!pointer || (event && pointer.id !== event.pointerId)) return;
    var moved = pointer.moved;
    pointer = null;
    if (moved) scheduleSnap();
  }

  viewport.addEventListener('pointerup', finishPointer);
  viewport.addEventListener('pointercancel', finishPointer);
  viewport.addEventListener('lostpointercapture', finishPointer);

  if ('ResizeObserver' in window) {
    var resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
  } else {
    window.addEventListener('resize', measure, { passive: true });
  }

  function handleMotionPreferenceChange() {
    window.clearTimeout(snapTimer);
    if (reducedMotion.matches) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      current = 0;
      target = 0;
      render(0);
    } else {
      startAnimation();
    }
  }

  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener('change', handleMotionPreferenceChange);
  } else {
    reducedMotion.addListener(handleMotionPreferenceChange);
  }

  measure();
  startAnimation();
})();
