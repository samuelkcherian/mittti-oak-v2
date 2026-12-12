(function () {
  var stage = document.getElementById('heroTransformStage');
  var canvas = document.getElementById('heroWebglCanvas');
  var phaseNote = document.getElementById('heroPhaseNote');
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

  function resize() {
    var w = stage.clientWidth;
    var h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Load sketch & photorealistic textures
  var loader = new THREE.TextureLoader();
  var loaded = 0;
  var texSketch, texReal;

  function onTexLoaded() {
    loaded++;
    if (loaded === 2) initScene();
  }

  texSketch = loader.load('img/image-25.png', onTexLoaded);
  texReal = loader.load('img/tv-hall-realistic.jpg', onTexLoaded);

  function initScene() {
    texSketch.minFilter = THREE.LinearFilter;
    texReal.minFilter = THREE.LinearFilter;

    // Room plane dimensions matched to 4:3 aspect at z = 0
    var planeW = 4.2;
    var planeH = 3.15;

    var uniforms = {
      uSketch: { value: texSketch },
      uReal: { value: texReal },
      uProgress: { value: 0.0 }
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
        'void main() {',
        '  vec4 sketch = texture2D(uSketch, vUv);',
        '  vec4 real = texture2D(uReal, vUv);',
        '  float luma = dot(sketch.rgb, vec3(0.299, 0.587, 0.114));',
        '  float lineWeight = 1.0 - luma;',
        '  float sweep = vUv.x * 0.65 + (1.0 - vUv.y) * 0.35;',
        '  float order = mix(sweep, 1.0 - lineWeight, 0.3);',
        '  float edge = 0.16;',
        '  float t = smoothstep(order - edge, order + edge, uProgress * (1.0 + edge * 2.0) - edge);',
        '  gl_FragColor = vec4(mix(sketch.rgb, real.rgb, t), 1.0);',
        '}'
      ].join('\n')
    });

    var roomPlane = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeH), planeMat);
    scene.add(roomPlane);

    // 3D Architectural Wireframe Modules matched to the TV hall composition
    var wireGroup = new THREE.Group();
    scene.add(wireGroup);

    var modules = [
      // Center wall molding frame
      { x: 0.0, y: 0.22, w: 1.75, h: 1.95, d: 0.08, zOffset: 0.32 },
      // TV screen volume
      { x: 0.0, y: -0.04, w: 1.18, h: 0.68, d: 0.12, zOffset: 0.55 },
      // Fluted oak console
      { x: 0.0, y: -0.92, w: 1.65, h: 0.42, d: 0.22, zOffset: 0.46 },
      // Left geometric wall paneling
      { x: -1.32, y: 0.1, w: 0.68, h: 2.35, d: 0.1, zOffset: 0.38 },
      // Right floating shelves (top, mid, bottom)
      { x: 1.24, y: 0.56, w: 0.58, h: 0.06, d: 0.16, zOffset: 0.48 },
      { x: 1.24, y: -0.02, w: 0.58, h: 0.06, d: 0.16, zOffset: 0.44 },
      { x: 1.24, y: -0.60, w: 0.58, h: 0.06, d: 0.16, zOffset: 0.40 }
    ];

    var wireMat = new THREE.LineBasicMaterial({
      color: 0x3b352c,
      transparent: true,
      opacity: 0.0
    });

    var anchorMat = new THREE.MeshBasicMaterial({
      color: 0x9b7225,
      transparent: true,
      opacity: 0.0
    });

    var connectorMat = new THREE.LineBasicMaterial({
      color: 0x9b7225,
      transparent: true,
      opacity: 0.0
    });

    var animatedModules = [];

    modules.forEach(function (m) {
      var boxGeo = new THREE.BoxGeometry(m.w, m.h, m.d);
      var edgesGeo = new THREE.EdgesGeometry(boxGeo);
      var wire = new THREE.LineSegments(edgesGeo, wireMat);
      wire.position.set(m.x, m.y, 0);
      wireGroup.add(wire);

      // Corner anchor point + projection line to z=0
      var anchor = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), anchorMat);
      anchor.position.set(m.x - m.w * 0.5, m.y + m.h * 0.5, 0);
      wireGroup.add(anchor);

      var lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(m.x - m.w * 0.5, m.y + m.h * 0.5, 0),
        new THREE.Vector3(m.x - m.w * 0.5, m.y + m.h * 0.5, 0)
      ]);
      var connector = new THREE.Line(lineGeo, connectorMat);
      wireGroup.add(connector);

      animatedModules.push({
        wire: wire,
        anchor: anchor,
        connector: connector,
        x: m.x - m.w * 0.5,
        y: m.y + m.h * 0.5,
        maxZ: m.zOffset
      });
    });

    // Animation state: 0 -> 1 (Sketch -> 3D Assembly -> Photorealistic)
    var state = { t: 0 };
    var phases = [
      '01 — Architectural outlines & 3D wireframe.',
      '02 — Elements assemble into spatial depth.',
      '03 — Photorealistic space, settled in place.'
    ];
    var lastPhase = -1;

    if (typeof gsap !== 'undefined') {
      gsap.to(state, {
        t: 1,
        duration: 4.4,
        delay: 0.25,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        repeatDelay: 1.0
      });
    }

    function animate() {
      var t = state.t;

      // Bell curve for 3D separation: lifts out in mid-transition, settles to 0 at sketch & final
      var lift = Math.sin(t * Math.PI);
      var wireOpacity = Math.sin(t * Math.PI) * 0.72;

      wireMat.opacity = wireOpacity;
      anchorMat.opacity = wireOpacity * 1.15;
      connectorMat.opacity = wireOpacity * 0.55;

      animatedModules.forEach(function (item) {
        var z = item.maxZ * lift;
        item.wire.position.z = z;
        item.anchor.position.z = z;

        var pos = item.connector.geometry.attributes.position.array;
        pos[5] = z;
        item.connector.geometry.attributes.position.needsUpdate = true;
      });

      // Subtle architectural camera orbit during 3D assembly, settling to 0 at start & end
      camera.position.x = Math.sin(t * Math.PI) * 0.34;
      camera.position.y = Math.sin(t * Math.PI) * 0.14;
      camera.lookAt(0, 0, 0);

      // Photorealistic reveal ramps up in the second half as elements settle
      var realProgress = Math.max(0, Math.min(1, (t - 0.32) / 0.62));
      uniforms.uProgress.value = realProgress;

      if (phaseNote) {
        var idx = t < 0.32 ? 0 : t < 0.68 ? 1 : 2;
        if (idx !== lastPhase) {
          lastPhase = idx;
          phaseNote.textContent = phases[idx];
        }
      }

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }

    animate();
  }
})();
