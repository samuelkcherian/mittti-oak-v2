(function () {
  var visual = document.querySelector('.philosophy-story-visual');
  var canvas = visual && visual.querySelector('.philosophy-story-model-canvas');
  if (!visual || !canvas) return;

  if (typeof THREE === 'undefined') {
    console.error('Three.js is required to render the architectural study model.');
    return;
  }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (error) {
    console.error('Unable to initialize the architectural study WebGL renderer.', error);
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(35, 4 / 3, 0.1, 80);
  var cameraBase = new THREE.Vector3(7.5, 6.5, 8.5);
  var cameraTarget = new THREE.Vector3(0, 1.35, 0);
  camera.position.copy(cameraBase);
  camera.lookAt(cameraTarget);

  var house = new THREE.Group();
  scene.add(house);

  var clayColor = new THREE.Color('#c9c3b8');
  var surfaces = [];
  var outlines = [];
  var interiorLights = [];
  var targetProgress = 0;
  var renderProgress = 0;
  var hasRendered = false;
  var resizeObserver = null;

  function makeLimestoneTexture() {
    var textureCanvas = document.createElement('canvas');
    textureCanvas.width = 64;
    textureCanvas.height = 64;
    var context = textureCanvas.getContext('2d');
    var imageData = context.createImageData(64, 64);

    for (var i = 0; i < imageData.data.length; i += 4) {
      var value = 228 + Math.floor(Math.random() * 27);
      imageData.data[i] = value;
      imageData.data[i + 1] = value;
      imageData.data[i + 2] = value - 2;
      imageData.data[i + 3] = 255;
    }

    context.putImageData(imageData, 0, 0);
    var texture = new THREE.CanvasTexture(textureCanvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(3, 3);
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  }

  var limestoneTexture = makeLimestoneTexture();
  var palette = {
    stone: { final: '#c4b393', roughness: 0.88 },
    lightStone: { final: '#d6c9b0', roughness: 0.84 },
    oak: { final: '#825b36', roughness: 0.64 },
    darkMetal: { final: '#4b4a43', roughness: 0.56, metalness: 0.28 },
    glass: { final: '#739598', roughness: 0.2, metalness: 0.14, opacity: 0.42 },
    water: { final: '#587e86', roughness: 0.15, metalness: 0.2, opacity: 0.82 },
    foliage: { final: '#657454', roughness: 0.92 },
    brass: { final: '#a47a3e', roughness: 0.34, metalness: 0.62 },
    interior: {
      final: '#b17743',
      roughness: 0.68,
      emissive: '#ff9e44',
      emissiveIntensity: 0.55
    }
  };

  function makeSurfaceMaterial(category) {
    var materialPalette = palette[category] || palette.stone;
    var material = new THREE.MeshStandardMaterial({
      color: clayColor,
      roughness: materialPalette.roughness,
      metalness: materialPalette.metalness || 0,
      emissive: materialPalette.emissive || 0x000000,
      emissiveIntensity: 0,
      map: category === 'stone' || category === 'lightStone' ? limestoneTexture : null,
      transparent: true,
      opacity: 0.08,
      depthWrite: false
    });

    material.userData.modelColor = clayColor.clone();
    material.userData.finalColor = new THREE.Color(materialPalette.final);
    material.userData.finalEmissiveIntensity = materialPalette.emissiveIntensity || 0;
    material.userData.finalOpacity = materialPalette.opacity === undefined ? 1 : materialPalette.opacity;
    surfaces.push(material);
    return material;
  }

  function addOutline(mesh, threshold) {
    var geometry = new THREE.EdgesGeometry(mesh.geometry, threshold === undefined ? 18 : threshold);
    var material = new THREE.LineBasicMaterial({
      color: 0x39362f,
      transparent: true,
      opacity: 1,
      depthWrite: false
    });
    var lines = new THREE.LineSegments(geometry, material);
    lines.scale.setScalar(1.001);
    lines.renderOrder = 5;
    mesh.add(lines);
    outlines.push(material);
  }

  function addMesh(geometry, category, x, y, z, options) {
    var config = options || {};
    var mesh = new THREE.Mesh(geometry, makeSurfaceMaterial(category));
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.castShadow = config.castShadow !== false && category !== 'foliage' && category !== 'glass';
    mesh.receiveShadow = config.receiveShadow !== false;
    house.add(mesh);
    if (config.outline !== false) addOutline(mesh, config.edgeThreshold);
    return mesh;
  }

  function box(width, height, depth, x, y, z, category, options) {
    return addMesh(new THREE.BoxGeometry(width, height, depth), category, x, y, z, options);
  }

  function addShapePlatform() {
    var shape = new THREE.Shape();
    shape.moveTo(-3.9, -2.95);
    shape.lineTo(3.9, -2.95);
    shape.lineTo(3.9, 2.45);
    shape.lineTo(3.35, 3.05);
    shape.lineTo(-3.35, 3.05);
    shape.lineTo(-3.9, 2.45);
    shape.closePath();

    var geometry = new THREE.ShapeGeometry(shape);
    geometry.rotateX(-Math.PI / 2);
    addMesh(geometry, 'stone', 0, 0.06, 0, { outline: false, castShadow: false });
  }

  function addCourtyardTiles() {
    for (var row = 0; row < 5; row++) {
      for (var column = 0; column < 7; column++) {
        var tileX = -2.72 + column * 0.9;
        var tileZ = -1.42 + row * 0.83;
        if (tileZ > 1.25 && tileX > -1.35 && tileX < 1.55) continue;
        box(0.84, 0.055, 0.76, tileX, 0.125, tileZ, 'lightStone', {
          outline: false,
          castShadow: false
        });
      }
    }
  }

  function addGlassPanel(width, height, depth, x, y, z) {
    return box(width, height, depth, x, y, z, 'glass', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
  }

  function addTree(x, z, scale) {
    var trunkHeight = 1.55 * scale;
    var trunk = addMesh(
      new THREE.CylinderGeometry(0.095 * scale, 0.15 * scale, trunkHeight, 7),
      'oak',
      x,
      0.14 + trunkHeight / 2,
      z,
      { outline: false }
    );
    trunk.rotation.z = -0.07;

    var canopyPositions = [
      [-0.28, 1.72, 0.02, 0.58],
      [0.2, 1.88, 0.08, 0.62],
      [0, 2.2, -0.08, 0.56],
      [0.35, 2.18, -0.12, 0.42],
      [-0.34, 2.12, -0.17, 0.42]
    ];

    for (var i = 0; i < canopyPositions.length; i++) {
      var leaf = canopyPositions[i];
      addMesh(
        new THREE.SphereGeometry(leaf[3] * scale, 10, 8),
        'foliage',
        x + leaf[0] * scale,
        leaf[1] * scale,
        z + leaf[2] * scale,
        { outline: false, castShadow: false }
      );
    }
  }

  function addShrub(x, z, scale) {
    box(0.55 * scale, 0.42 * scale, 0.55 * scale, x, 0.35 * scale, z, 'lightStone', {
      outline: false
    });
    for (var i = 0; i < 4; i++) {
      var offsetX = (i % 2 === 0 ? -0.14 : 0.14) * scale;
      var offsetZ = (i < 2 ? -0.12 : 0.12) * scale;
      addMesh(
        new THREE.SphereGeometry(0.28 * scale, 8, 7),
        'foliage',
        x + offsetX,
        0.75 * scale,
        z + offsetZ,
        { outline: false, castShadow: false }
      );
    }
  }

  function addDiningSet() {
    box(1.75, 0.13, 0.9, 0, 0.98, -1.7, 'oak', { outline: false });
    var legPositions = [
      [-0.72, -2.04],
      [0.72, -2.04],
      [-0.72, -1.36],
      [0.72, -1.36]
    ];
    for (var i = 0; i < legPositions.length; i++) {
      box(0.075, 0.8, 0.075, legPositions[i][0], 0.52, legPositions[i][1], 'oak', {
        outline: false
      });
    }

    var chairPositions = [
      [-1.12, -1.72],
      [1.12, -1.72],
      [-0.55, -2.35],
      [0.55, -2.35]
    ];
    for (var j = 0; j < chairPositions.length; j++) {
      var chairX = chairPositions[j][0];
      var chairZ = chairPositions[j][1];
      box(0.48, 0.09, 0.48, chairX, 0.62, chairZ, 'oak', { outline: false });
      box(0.48, 0.55, 0.08, chairX, 0.91, chairZ - 0.2, 'oak', { outline: false });
    }
  }

  function addPendant(x, z) {
    box(0.035, 0.55, 0.035, x, 2.52, z, 'darkMetal', { outline: false });
    var bulb = addMesh(
      new THREE.SphereGeometry(0.11, 12, 10),
      'brass',
      x,
      2.22,
      z,
      { outline: false, castShadow: false }
    );
    bulb.scale.y = 1.2;

    var pointLight = new THREE.PointLight(0xff9e44, 0, 4.5, 2);
    pointLight.position.set(x, 2.2, z);
    scene.add(pointLight);
    interiorLights.push(pointLight);
  }

  function addArchitecture() {
    addShapePlatform();
    addCourtyardTiles();

    box(0.18, 2.7, 4.35, -3.48, 1.42, 0.05, 'stone');
    box(0.18, 2.7, 4.35, 3.48, 1.42, 0.05, 'stone');
    box(0.16, 0.75, 4.05, -2.28, 0.48, 0.05, 'lightStone');
    box(0.16, 0.75, 4.05, 2.28, 0.48, 0.05, 'lightStone');
    box(0.16, 0.18, 4.05, -2.28, 2.76, 0.05, 'lightStone');
    box(0.16, 0.18, 4.05, 2.28, 2.76, 0.05, 'lightStone');

    addGlassPanel(0.06, 1.75, 3.05, -2.28, 1.67, -0.02);
    addGlassPanel(0.06, 1.75, 3.05, 2.28, 1.67, -0.02);
    for (var side = -1; side <= 1; side += 2) {
      for (var mullion = 0; mullion < 5; mullion++) {
        var mullionZ = -1.45 + mullion * 0.72;
        box(0.065, 1.8, 0.055, side * 2.23, 1.67, mullionZ, 'darkMetal', {
          outline: false
        });
      }
    }

    box(1.1, 2.7, 0.18, -2.85, 1.42, -2.08, 'stone');
    box(1.1, 2.7, 0.18, 2.85, 1.42, -2.08, 'stone');
    box(0.16, 2.7, 0.18, -1.85, 1.42, -2.08, 'lightStone');
    box(0.16, 2.7, 0.18, 1.85, 1.42, -2.08, 'lightStone');
    addGlassPanel(3.55, 2.05, 0.05, 0, 1.78, -2.08);

    for (var backMullion = 0; backMullion < 5; backMullion++) {
      var mullionX = -1.5 + backMullion * 0.75;
      box(0.055, 2.15, 0.075, mullionX, 1.73, -2.03, 'darkMetal', {
        outline: false
      });
    }

    box(0.84, 1.24, 0.07, -1.28, 1.46, -1.84, 'interior', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
    box(0.84, 1.24, 0.07, 1.28, 1.46, -1.84, 'interior', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
    box(2.55, 0.07, 0.1, 0, 2.56, -1.82, 'interior', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });

    box(0.1, 0.62, 0.16, -1.82, 3.14, -2.08, 'lightStone');
    box(0.1, 0.62, 0.16, 1.82, 3.14, -2.08, 'lightStone');
    addGlassPanel(3.55, 0.52, 0.08, 0, 3.12, -2.08);

    box(2.45, 0.22, 5.2, -2.82, 2.9, 0.02, 'lightStone');
    box(2.45, 0.22, 5.2, 2.82, 2.9, 0.02, 'lightStone');
    box(7.55, 0.25, 2.45, 0, 2.96, -2.15, 'lightStone');
    box(4.05, 0.18, 1.75, 0.12, 3.54, -2.15, 'stone');

    for (var wing = -1; wing <= 1; wing += 2) {
      for (var slat = 0; slat < 13; slat++) {
        var slatX = wing * (1.87 + slat * 0.155);
        box(0.065, 0.045, 4.75, slatX, 2.765, 0.02, 'oak', {
          outline: false,
          castShadow: false
        });
      }
    }

    for (var rearSlat = 0; rearSlat < 18; rearSlat++) {
      box(0.055, 0.04, 1.95, -3.32 + rearSlat * 0.39, 2.82, -2.13, 'oak', {
        outline: false,
        castShadow: false
      });
    }

    box(0.24, 2.45, 0.24, -2.05, 1.32, -1.8, 'lightStone');
    box(0.24, 2.45, 0.24, 2.05, 1.32, -1.8, 'lightStone');
    box(0.24, 2.45, 0.24, -2.05, 1.32, 1.82, 'lightStone');
    box(0.24, 2.45, 0.24, 2.05, 1.32, 1.82, 'lightStone');

    box(0.1, 0.5, 4.5, -1.93, 2.02, 0.02, 'oak', { outline: false });
    box(0.1, 0.5, 4.5, 1.93, 2.02, 0.02, 'oak', { outline: false });

    addDiningSet();
    addPendant(-0.74, -1.42);
    addPendant(0.68, -1.42);
    addTree(-1.22, 0.22, 0.95);
    addTree(1.58, -0.15, 0.72);
    addShrub(-3.05, 2.18, 0.85);
    addShrub(3.05, 2.18, 0.85);

    box(3.0, 0.18, 1.72, 0.05, 0.16, 1.75, 'lightStone');
    box(2.72, 0.045, 1.46, 0.05, 0.28, 1.75, 'darkMetal', {
      outline: false,
      castShadow: false
    });
    box(2.56, 0.025, 1.3, 0.05, 0.32, 1.75, 'water', {
      outline: false,
      castShadow: false
    });
    box(2.58, 0.012, 0.018, 0.05, 0.338, 1.1, 'brass', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
    box(2.58, 0.012, 0.018, 0.05, 0.338, 2.4, 'brass', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
    box(0.018, 0.012, 1.3, -1.24, 0.338, 1.75, 'brass', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
    box(0.018, 0.012, 1.3, 1.34, 0.338, 1.75, 'brass', {
      outline: false,
      castShadow: false,
      receiveShadow: false
    });
    for (var ripple = 0; ripple < 4; ripple++) {
      box(1.6 - ripple * 0.22, 0.008, 0.018, 0.08, 0.34 + ripple * 0.001, 1.42 + ripple * 0.18, 'glass', {
        outline: false,
        castShadow: false,
        receiveShadow: false
      });
    }
  }

  addArchitecture();

  var hemisphere = new THREE.HemisphereLight(0xfff8ec, 0x817668, 0.9);
  scene.add(hemisphere);
  var fillLight = new THREE.AmbientLight(0xf1e8d8, 0.2);
  scene.add(fillLight);

  var sun = new THREE.DirectionalLight(0xfff3df, 1.35);
  sun.position.set(-5.5, 8, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -8;
  sun.shadow.camera.right = 8;
  sun.shadow.camera.top = 8;
  sun.shadow.camera.bottom = -8;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 24;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.025;
  scene.add(sun);
  scene.add(sun.target);

  var targetSunPosition = new THREE.Vector3();
  var goldenSunColor = new THREE.Color('#ffae52');
  var baseSunColor = new THREE.Color('#fffdf8');
  var baseSunPosition = new THREE.Vector3(-5.5, 8, 6);
  var goldenSunPosition = new THREE.Vector3(-7, 2.25, 7.5);
  var daylightSkyColor = new THREE.Color('#fff8ec');
  var eveningSkyColor = new THREE.Color('#b8c4d0');
  var daylightGroundColor = new THREE.Color('#817668');
  var eveningGroundColor = new THREE.Color('#596471');
  var daylightFillColor = new THREE.Color('#f1e8d8');
  var eveningFillColor = new THREE.Color('#aebbc9');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function smoothstep(value) {
    var t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }

  function updateStage(progress) {
    var clayProgress = smoothstep((progress - 0.18) / 0.32);
    var materialsProgress = smoothstep((progress - 0.48) / 0.27);
    var lightProgress = smoothstep((progress - 0.75) / 0.25);
    var faceOpacity = 0.08 + clayProgress * 0.92;

    for (var i = 0; i < surfaces.length; i++) {
      var material = surfaces[i];
      material.color.copy(material.userData.modelColor).lerp(material.userData.finalColor, materialsProgress);
      material.opacity = faceOpacity * material.userData.finalOpacity;
      material.emissiveIntensity = material.userData.finalEmissiveIntensity * lightProgress;
      material.depthWrite = material.opacity > 0.94 && material.userData.finalOpacity > 0.9;
    }

    var lineOpacity = 1 - clayProgress * 0.86;
    for (var j = 0; j < outlines.length; j++) {
      outlines[j].opacity = lineOpacity;
    }

    hemisphere.color.copy(daylightSkyColor).lerp(eveningSkyColor, lightProgress);
    hemisphere.groundColor.copy(daylightGroundColor).lerp(eveningGroundColor, lightProgress);
    hemisphere.intensity = 0.9 - lightProgress * 0.4;
    fillLight.color.copy(daylightFillColor).lerp(eveningFillColor, lightProgress);
    fillLight.intensity = 0.2 - lightProgress * 0.12;
    sun.color.copy(baseSunColor).lerp(goldenSunColor, lightProgress);
    sun.intensity = 1.35 + lightProgress * 0.75;
    targetSunPosition.copy(baseSunPosition).lerp(goldenSunPosition, lightProgress);
    sun.position.copy(targetSunPosition);

    for (var k = 0; k < interiorLights.length; k++) {
      interiorLights[k].intensity = lightProgress * 3.6;
    }
  }

  function resize() {
    var bounds = visual.getBoundingClientRect();
    var width = Math.max(1, bounds.width);
    var height = Math.max(1, bounds.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function renderFrame() {
    requestAnimationFrame(renderFrame);

    var smoothing = reduceMotion.matches ? 1 : 0.085;
    renderProgress += (targetProgress - renderProgress) * smoothing;
    if (Math.abs(targetProgress - renderProgress) < 0.0005) {
      renderProgress = targetProgress;
    }

    var orbit = THREE.MathUtils.lerp(-32, 32, renderProgress) * Math.PI / 180;
    house.rotation.y += (orbit - house.rotation.y) * smoothing;
    camera.position.y = cameraBase.y + Math.sin(renderProgress * Math.PI) * 0.24;
    camera.lookAt(cameraTarget);
    updateStage(renderProgress);
    renderer.render(scene, camera);

    if (!hasRendered) {
      visual.classList.add('is-webgl-ready');
      hasRendered = true;
    }
  }

  window.updatePhilosophyModel = function (progress) {
    targetProgress = Math.max(0, Math.min(1, progress));
  };
  window.resizePhilosophyModel = resize;

  resize();
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(visual);
  }
  window.addEventListener('resize', function () {
    requestAnimationFrame(resize);
  });
  renderFrame();
})();
