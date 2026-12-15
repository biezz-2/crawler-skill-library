/* Objek 3D hero landing: skulptur high-poly Three.js.
   Torus knot segmen sangat tinggi + inti icosahedron detail tinggi dengan
   noise displacement di vertex shader, material fisik chrome-iridescent,
   environment studio PMREM RoomEnvironment, ACES tone mapping.
   three.js memakai salinan tervendor repo (demos/three-js/vendor, MIT). */
(function () {
  var state = null;
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  var scrollY = 0;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function triangles(geo) {
    var idx = geo.index ? geo.index.count : geo.attributes.position.count;
    return Math.round(idx / 3);
  }

  async function mount(el) {
    destroy();
    if (!el) return;
    var THREE, RoomEnvironment;
    try {
      THREE = await import("three");
      RoomEnvironment = (await import("../demos/three-js/vendor/RoomEnvironment.js")).RoomEnvironment;
    } catch (e) {
      el.dataset.webgl = "gagal-impor";
      return;
    }
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      el.dataset.webgl = "tidak-tersedia";
      return;
    }
    var mobile = window.innerWidth < 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0, 0.1, 8.4);

    var pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    var key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(4, 6, 6);
    scene.add(key);
    var rim = new THREE.PointLight(0x7c5cf0, 60, 30);
    rim.position.set(-5, 2, 3);
    scene.add(rim);
    var warm = new THREE.PointLight(0xf6c6a8, 34, 26);
    warm.position.set(5, -3, 4);
    scene.add(warm);

    var group = new THREE.Group();
    scene.add(group);

    var uniforms = { uTime: { value: 0 }, uAmp: { value: mobile ? 0.045 : 0.065 } };
    function displace(material) {
      material.onBeforeCompile = function (shader) {
        shader.uniforms.uTime = uniforms.uTime;
        shader.uniforms.uAmp = uniforms.uAmp;
        shader.vertexShader = "uniform float uTime;\nuniform float uAmp;\n" +
          "float fxNoise(vec3 p){ return sin(p.x*2.6+uTime*0.7)*0.45 + sin(p.y*3.4-uTime*0.55)*0.35 + sin(p.z*3.0+uTime*0.62)*0.4; }\n" +
          shader.vertexShader.replace("#include <begin_vertex>",
            "#include <begin_vertex>\n" +
            "float fxN = fxNoise(normalize(position) * 1.7);\n" +
            "transformed += normal * fxN * uAmp;\n" +
            "objectNormal = normalize(objectNormal + 0.22 * vec3(fxNoise(position.yzx*2.1), fxNoise(position.zxy*2.1), fxNoise(position.xyz*2.1)));\n");
      };
      return material;
    }

    var knotGeo = new THREE.TorusKnotGeometry(1.06, 0.34, mobile ? 300 : 460, mobile ? 52 : 80, 2, 3);
    var knotMat = displace(new THREE.MeshPhysicalMaterial({
      color: 0xb9a8ff, metalness: 0.92, roughness: 0.16,
      clearcoat: 1, clearcoatRoughness: 0.12,
      iridescence: 0.95, iridescenceIOR: 1.6, envMapIntensity: 1.35
    }));
    var knot = new THREE.Mesh(knotGeo, knotMat);
    group.add(knot);

    var coreGeo = new THREE.IcosahedronGeometry(0.58, mobile ? 24 : 40);
    var coreMat = displace(new THREE.MeshPhysicalMaterial({
      color: 0xf2c9a4, metalness: 0.85, roughness: 0.24,
      clearcoat: 0.8, iridescence: 0.55, iridescenceIOR: 1.35, envMapIntensity: 1.15
    }));
    var core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    var ringGeo = new THREE.TorusGeometry(1.78, 0.016, 16, 256);
    var ring = new THREE.Mesh(ringGeo, new THREE.MeshPhysicalMaterial({
      color: 0x5b3df0, metalness: 0.7, roughness: 0.25, envMapIntensity: 1.2
    }));
    ring.rotation.x = Math.PI / 2.35;
    group.add(ring);

    var satGeo = new THREE.SphereGeometry(0.09, 36, 24);
    var satMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0.95, roughness: 0.1, iridescence: 0.8, envMapIntensity: 1.4
    });
    var sats = new THREE.InstancedMesh(satGeo, satMat, 14);
    group.add(sats);

    var pCount = mobile ? 420 : 950;
    var pPos = new Float32Array(pCount * 3);
    for (var i = 0; i < pCount; i++) {
      var r = 2.1 + Math.random() * 2.6;
      var th = Math.random() * Math.PI * 2;
      var ph = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pPos[i * 3 + 1] = r * Math.cos(ph) * 0.72;
      pPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 0.6;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    var points = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0x8b6ff0, size: 0.035, transparent: true, opacity: 0.75,
      depthWrite: false, blending: THREE.AdditiveBlending
    }));
    scene.add(points);

    var totalTris = triangles(knotGeo) + triangles(coreGeo) + triangles(ringGeo) +
      triangles(satGeo) * 14;
    el.dataset.triangles = String(totalTris);
    el.dataset.webgl = "ok";

    function layout() {
      var w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      var wide = w > 980;
      group.position.x = wide ? 3.15 : 0;
      group.position.y = wide ? 0.95 : 1.9;
      var s = wide ? 0.8 : 0.58;
      group.scale.setScalar(s);
      points.position.x = group.position.x;
      points.position.y = group.position.y;
    }
    layout();

    var visible = true, running = false, rafId = 0, t0 = performance.now();
    var frameAcc = 0, frameN = 0, degraded = 0, lastFrame = 0;
    var dummy = new THREE.Object3D();
    function frame(now) {
      if (!running) return;
      var t = (now - t0) / 1000;
      uniforms.uTime.value = reduced ? 0 : t;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      group.rotation.y = t * 0.16 + pointer.x * 0.55;
      group.rotation.x = Math.sin(t * 0.24) * 0.14 + pointer.y * 0.34;
      knot.rotation.z = t * 0.07;
      core.rotation.y = -t * 0.3;
      core.rotation.x = t * 0.18;
      ring.rotation.z = t * 0.12;
      group.position.y = (window.innerWidth > 980 ? 0.95 : 1.9) +
        Math.sin(t * 0.8) * 0.09 - Math.min(scrollY, 700) * 0.0009;
      for (var i = 0; i < 14; i++) {
        var a = t * 0.35 + (i / 14) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 1.78, Math.sin(a * 2) * 0.34, Math.sin(a) * 1.78);
        var sc = 0.75 + 0.45 * Math.sin(t * 1.4 + i);
        dummy.scale.setScalar(sc);
        dummy.updateMatrix();
        sats.setMatrixAt(i, dummy.matrix);
      }
      sats.instanceMatrix.needsUpdate = true;
      points.rotation.y = t * 0.03 + pointer.x * 0.12;
      renderer.render(scene, camera);
      if (!el.classList.contains("is-ready")) el.classList.add("is-ready");
      /* Kualitas adaptif: perangkat lambat turun resolusi, lalu partikel mati. */
      if (lastFrame) {
        frameAcc += now - lastFrame; frameN++;
        if (frameN >= 80) {
          var avg = frameAcc / frameN; frameAcc = 0; frameN = 0;
          if (avg > 42 && degraded === 0) { degraded = 1; renderer.setPixelRatio(1); layout(); }
          else if (avg > 55 && degraded === 1) { degraded = 2; points.visible = false; }
          el.dataset.degraded = String(degraded);
        }
      }
      lastFrame = now;
      rafId = requestAnimationFrame(frame);
    }
    function start() { if (!running && visible && !document.hidden) { running = true; rafId = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(rafId); }

    var io = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0.02 });
    io.observe(el);
    function onVis() { if (document.hidden) stop(); else start(); }
    document.addEventListener("visibilitychange", onVis);
    var ro = new ResizeObserver(layout);
    ro.observe(el);
    var mo = new MutationObserver(function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      renderer.toneMappingExposure = dark ? 1.28 : 1.12;
      rim.intensity = dark ? 85 : 60;
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    if (reduced) {
      renderer.render(scene, camera);
      el.classList.add("is-ready");
    } else start();

    state = {
      el: el,
      destroy: function () {
        stop();
        io.disconnect(); ro.disconnect(); mo.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        [knotGeo, coreGeo, ringGeo, satGeo, pGeo].forEach(function (g) { g.dispose(); });
        [knotMat, coreMat, ring.material, satMat, points.material].forEach(function (m) { m.dispose(); });
        if (scene.environment) scene.environment.dispose();
        pmrem.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  function destroy() {
    if (state) { state.destroy(); state = null; }
  }

  window.Hero3D = {
    mount: mount,
    destroy: destroy,
    setPointer: function (x, y) { pointer.tx = x; pointer.ty = y; },
    setScroll: function (y) { scrollY = y; }
  };
})();
