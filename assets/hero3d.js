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

    /* Latar aurora selebar hero: aliran gelombang shader violet-lavender-peach
       mengisi sisi kiri dan belakang teks seperti video background. */
    var auroraUniforms = {
      uTime: { value: 0 },
      uDark: { value: document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0 }
    };
    var auroraGeo = new THREE.PlaneGeometry(1, 1);
    var auroraMat = new THREE.ShaderMaterial({
      uniforms: auroraUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec2 vUv;\nvoid main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: [
        "precision highp float;",
        "varying vec2 vUv;",
        "uniform float uTime;",
        "uniform float uDark;",
        "float wave(vec2 p, float t){",
        "  float v = 0.0;",
        "  v += sin(p.x * 2.1 + t * 0.32 + sin(p.y * 3.0 - t * 0.21) * 1.4);",
        "  v += sin(p.y * 3.4 - t * 0.26 + sin(p.x * 1.7 + t * 0.18) * 1.6);",
        "  v += sin((p.x + p.y) * 1.9 + t * 0.22);",
        "  v += sin(length(p - vec2(-0.55, 0.25)) * 4.2 - t * 0.35);",
        "  return v / 4.0;",
        "}",
        "void main(){",
        "  vec2 p = vec2(vUv.x * 2.4 - 1.2, vUv.y * 1.5 - 0.75);",
        "  float t = uTime;",
        "  float n = wave(p, t) * 0.5 + 0.5;",
        "  float n2 = wave(p * 1.7 + vec2(2.3, -1.1), t * 0.8) * 0.5 + 0.5;",
        "  vec3 violet = mix(vec3(0.36, 0.24, 0.94), vec3(0.30, 0.18, 0.85), uDark);",
        "  vec3 lavender = vec3(0.79, 0.61, 0.95);",
        "  vec3 peach = vec3(0.96, 0.78, 0.66);",
        "  vec3 col = mix(violet, lavender, smoothstep(0.25, 0.75, n));",
        "  col = mix(col, peach, smoothstep(0.62, 0.95, n2) * 0.55);",
        "  float band = pow(0.5 + 0.5 * sin((vUv.y * 2.6 + n * 1.8) * 3.14159 - t * 0.25), 2.0);",
        "  float leftBoost = mix(1.25, 0.55, smoothstep(0.0, 0.85, vUv.x));",
        "  float edgeFade = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.86, 1.0, vUv.y) * 0.55);",
        "  float a = (0.16 + 0.5 * band * n) * leftBoost * edgeFade;",
        "  a *= mix(0.5, 0.95, uDark);",
        "  gl_FragColor = vec4(col, a);",
        "}"
      ].join("\n")
    });
    var aurora = new THREE.Mesh(auroraGeo, auroraMat);
    aurora.position.set(0, 0.25, -4.5);
    aurora.renderOrder = -1;
    scene.add(aurora);

    /* Debu partikel lebar mengisi seluruh hero, terutama sisi kiri. */
    var dCount = mobile ? 380 : 850;
    var dPos = new Float32Array(dCount * 3);
    for (var di = 0; di < dCount; di++) {
      dPos[di * 3] = -7.5 + Math.random() * 15;
      dPos[di * 3 + 1] = -3.6 + Math.random() * 7.2;
      dPos[di * 3 + 2] = -3.2 + Math.random() * 3.0;
    }
    var dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
    var dust = new THREE.Points(dGeo, new THREE.PointsMaterial({
      color: 0xb79bf2, size: 0.018, transparent: true, opacity: 0.38,
      depthWrite: false, blending: THREE.AdditiveBlending
    }));
    scene.add(dust);
    el.dataset.aurora = "1";

    var totalTris = triangles(knotGeo) + triangles(coreGeo) + triangles(ringGeo) +
      triangles(satGeo) * 14;
    el.dataset.triangles = String(totalTris);
    el.dataset.webgl = "ok";

    var baseY = 1.05;
    function layout() {
      var w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      var wide = w > 980;
      /* Desktop: knot di tepi kanan. Mobile/tablet: knot kecil di pita
         kosong antara statistik dan carousel (margin khusus di CSS),
         dihitung dari posisi DOM nyata agar tidak menimpa teks apa pun. */
      group.position.x = wide ? 3.95 : 0;
      if (wide) {
        baseY = 1.05;
      } else {
        var hero = el.parentElement;
        var stats = hero && hero.querySelector(".lp-hero-stats");
        var wrap = hero && hero.querySelector(".lp-carousel-wrap");
        var visibleH = 2 * Math.tan((36 * Math.PI / 180) / 2) * 8.4;
        if (stats && wrap) {
          var er = el.getBoundingClientRect();
          var sr = stats.getBoundingClientRect();
          var wr = wrap.getBoundingClientRect();
          var centerPx = ((sr.bottom - er.top) + (wr.top - er.top)) / 2;
          baseY = (0.5 - centerPx / h) * visibleH;
        } else {
          baseY = -1.7;
        }
      }
      group.position.y = baseY;
      var s = wide ? 0.66 : 0.21;
      group.scale.setScalar(s);
      points.position.x = group.position.x;
      points.position.y = group.position.y;
      var dist = 8.4 + 4.5;
      var ah = 2 * Math.tan((36 * Math.PI / 180) / 2) * dist;
      aurora.scale.set(ah * camera.aspect * 1.06, ah * 1.06, 1);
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
      group.position.y = baseY +
        Math.sin(t * 0.8) * 0.05 - Math.min(scrollY, 700) * 0.0009;
      points.position.y = group.position.y;
      auroraUniforms.uTime.value = reduced ? 14 : t;
      dust.rotation.z = Math.sin(t * 0.05) * 0.02;
      dust.position.x = Math.sin(t * 0.07) * 0.35 + pointer.x * -0.25;
      dust.position.y = Math.cos(t * 0.06) * 0.18 + pointer.y * -0.15;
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
          else if (avg > 55 && degraded === 1) { degraded = 2; points.visible = false; dust.visible = false; }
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
      auroraUniforms.uDark.value = dark ? 1 : 0;
      dust.material.opacity = dark ? 0.38 : 0.26;
      if (reduced) renderer.render(scene, camera);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    if (reduced) {
      auroraUniforms.uTime.value = 14;
      renderer.render(scene, camera);
      el.classList.add("is-ready");
    } else start();

    state = {
      el: el,
      destroy: function () {
        stop();
        io.disconnect(); ro.disconnect(); mo.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        [knotGeo, coreGeo, ringGeo, satGeo, pGeo, auroraGeo, dGeo].forEach(function (g) { g.dispose(); });
        [knotMat, coreMat, ring.material, satMat, points.material, auroraMat, dust.material].forEach(function (m) { m.dispose(); });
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
