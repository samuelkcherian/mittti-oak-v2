(function () {
  var stage = document.getElementById('heroTransformStage');
  var canvas = document.getElementById('heroWebglCanvas');
  if (!stage || !canvas || typeof THREE === 'undefined') return;

  // Hide static fallback images once Three.js is active
  var fallbackImgs = stage.querySelectorAll('img');
  for (var i = 0; i < fallbackImgs.length; i++) {
    fallbackImgs[i].style.opacity = '0';
  }

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0xf4f1ea, 1);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(36, 4 / 3, 0.1, 100);
  camera.position.set(0, 0, 5.2);
  var roomPlane = null;
  var uniforms = null;

  function resize() {
    var w = stage.clientWidth;
    var h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (roomPlane) {
      var planeHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      roomPlane.geometry.dispose();
      roomPlane.geometry = new THREE.PlaneGeometry(planeHeight * camera.aspect, planeHeight);
    }
    if (uniforms) uniforms.uViewAspect.value = camera.aspect;
    if (renderScene) renderScene();
  }
  resize();
  window.addEventListener('resize', resize);
  var renderScene = null;

  // Load sketch & photorealistic textures
  var loader = new THREE.TextureLoader();
  var loaded = 0;
  var texSketch, texReal;

  function onTexLoaded() {
    loaded++;
    if (loaded === 2) initScene();
  }

  texSketch = loader.load('img/image-25.webp', onTexLoaded);
  texReal = loader.load('img/tv-hall-realistic.webp', onTexLoaded);

  function initScene() {
    texSketch.minFilter = THREE.LinearFilter;
    texReal.minFilter = THREE.LinearFilter;

    uniforms = {
      uSketch: { value: texSketch },
      uReal: { value: texReal },
      uProgress: { value: 0.0 },
      uViewAspect: { value: camera.aspect },
      uSketchAspect: { value: texSketch.image.width / texSketch.image.height },
      uRealAspect: { value: texReal.image.width / texReal.image.height }
    };

    var planeMat = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'precision highp float;',
        'varying vec2 vUv;',
        'uniform sampler2D uSketch;',
        'uniform sampler2D uReal;',
        'uniform float uProgress;',
        'uniform float uViewAspect;',
        'uniform float uSketchAspect;',
        'uniform float uRealAspect;',
        'vec2 coverUv(vec2 uv, float textureAspect) {',
        '  if (uViewAspect > textureAspect) {',
        '    uv.y = (uv.y - 0.5) * (textureAspect / uViewAspect) + 0.5;',
        '  } else {',
        '    uv.x = (uv.x - 0.5) * (uViewAspect / textureAspect) + 0.5;',
        '  }',
        '  return uv;',
        '}',
        'void main() {',
        '  vec4 sketch = texture2D(uSketch, coverUv(vUv, uSketchAspect));',
        '  vec4 real = texture2D(uReal, coverUv(vUv, uRealAspect));',
        '  float t = smoothstep(0.0, 1.0, uProgress);',
        '  gl_FragColor = vec4(mix(sketch.rgb, real.rgb, t), 1.0);',
        '}'
      ].join('\n')
    });

    var planeHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    roomPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(planeHeight * camera.aspect, planeHeight),
      planeMat
    );
    scene.add(roomPlane);
    resize();

    // Scroll progress: 0 -> 1 (architectural sketch -> photorealistic interior)
    var state = { t: 0 };

    renderScene = function () {
      var easedProgress = state.t * state.t * (3 - 2 * state.t);
      roomPlane.scale.setScalar(1.03 - 0.03 * easedProgress);
      uniforms.uProgress.value = easedProgress;
      renderer.render(scene, camera);
    };

    function setProgress(progress) {
      state.t = Math.max(0, Math.min(1, progress));
      renderScene();
    }

    var scrollTrack = document.getElementById('heroScrollTrack');
    if (scrollTrack && typeof gsap !== 'undefined') {
      if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
      var mobileQuery = window.matchMedia('(max-width: 768px)');
      var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      var desktopTween = null;
      var fallbackScrollListenerAdded = false;
      var fallbackUpdateFrame = 0;

      function updateFromScroll() {
        var rect = scrollTrack.getBoundingClientRect();
        var travel = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
        setProgress(Math.max(0, Math.min(1, -rect.top / travel)));
      }

      function addFallbackScrollListener() {
        if (fallbackScrollListenerAdded) return;
        window.addEventListener('scroll', scheduleFallbackUpdate, { passive: true });
        window.addEventListener('touchmove', scheduleFallbackUpdate, { passive: true });
        window.addEventListener('resize', scheduleFallbackUpdate);
        fallbackScrollListenerAdded = true;
        updateFromScroll();
      }

      function scheduleFallbackUpdate() {
        if (fallbackUpdateFrame) return;
        fallbackUpdateFrame = window.requestAnimationFrame(function () {
          fallbackUpdateFrame = 0;
          updateFromScroll();
        });
      }

      function removeFallbackScrollListener() {
        if (!fallbackScrollListenerAdded) return;
        window.removeEventListener('scroll', scheduleFallbackUpdate);
        window.removeEventListener('touchmove', scheduleFallbackUpdate);
        window.removeEventListener('resize', scheduleFallbackUpdate);
        if (fallbackUpdateFrame) {
          window.cancelAnimationFrame(fallbackUpdateFrame);
          fallbackUpdateFrame = 0;
        }
        fallbackScrollListenerAdded = false;
      }

      function updateAnimationMode() {
        var useNativeScroll = mobileQuery.matches || reducedMotionQuery.matches ||
          typeof ScrollTrigger === 'undefined';

        if (useNativeScroll) {
          if (desktopTween) {
            if (desktopTween.scrollTrigger) desktopTween.scrollTrigger.kill();
            desktopTween.kill();
            desktopTween = null;
          }
          addFallbackScrollListener();
        } else {
          removeFallbackScrollListener();
          if (!desktopTween) {
            desktopTween = gsap.fromTo(state, { t: 0 }, {
              t: 1,
              ease: 'none',
              onUpdate: function () {
                setProgress(state.t);
              },
              scrollTrigger: {
                trigger: scrollTrack,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.5,
                invalidateOnRefresh: true
              }
            });
          }
        }

        setProgress(state.t);
      }

      updateAnimationMode();
      if (mobileQuery.addEventListener) {
        mobileQuery.addEventListener('change', updateAnimationMode);
      } else {
        mobileQuery.addListener(updateAnimationMode);
      }
      if (reducedMotionQuery.addEventListener) {
        reducedMotionQuery.addEventListener('change', updateAnimationMode);
      } else {
        reducedMotionQuery.addListener(updateAnimationMode);
      }
    } else if (scrollTrack) {
      var updateFromScroll = function () {
        var rect = scrollTrack.getBoundingClientRect();
        var travel = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
        setProgress(Math.max(0, Math.min(1, -rect.top / travel)));
      };
      var updateFrame = 0;
      var scheduleUpdate = function () {
        if (updateFrame) return;
        updateFrame = window.requestAnimationFrame(function () {
          updateFrame = 0;
          updateFromScroll();
        });
      };
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('touchmove', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate);
      scheduleUpdate();
    }

    setProgress(state.t);
  }
})();
