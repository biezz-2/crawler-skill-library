"use strict";
/* Landing page Crawler Skill Library.
   Pola visual mengikuti referensi landing studio (hero terpusat, kipas kartu,
   seksi bernomor, slider sebelum-sesudah, galeri masonry, kartu tengah gradien,
   FAQ dua kolom, footer wordmark raksasa) dengan copy, gambar demo, dan merek
   library sendiri. Semua angka dibaca dari data katalog saat runtime. */
(function () {
  /* Pilihan carousel/compare/galeri TIDAK hardcoded: dihitung runtime dari
     data/catalog.json (field fidelity, verification, example_video,
     materials, tags, category, demo, demo_screenshot). Mengubah katalog
     mengubah tampilan tanpa edit kode. Web & UI diberi bobot kecil karena
     42 entrinya baru tuntas dibangun ulang gelombang 1-7. */
  var CAROUSEL_N = 19;
  function scoreEntry(e) {
    return (window.CSL.fidelityKind(e) === "deviasi" ? 40 : 0) +
      (e.verification === "verified" ? 20 : 0) +
      (e.example_video ? 10 : 0) +
      Math.min((e.materials || []).length, 8) +
      Math.min((e.tags || []).length, 6) +
      (e.category === "web-ui" ? 6 : 0);
  }
  function rankedPool() {
    return entries().filter(function (e) {
      return e.demo && (e.demo_screenshot || e.example_path);
    }).sort(function (a, b) {
      return scoreEntry(b) - scoreEntry(a) ||
        String(a.title).localeCompare(String(b.title));
    });
  }
  /* Round-robin antar kategori (web-ui dulu) dari antrean terurut skor,
     supaya carousel beragam kategori, bukan satu rak saja. */
  function diversePick(n) {
    var order = ["web-ui", "motion-3d", "video", "referensi", "histori"];
    var queues = {};
    rankedPool().forEach(function (e) {
      (queues[e.category] = queues[e.category] || []).push(e);
    });
    var picks = [], round = 0;
    while (picks.length < n) {
      var added = false;
      for (var i = 0; i < order.length && picks.length < n; i++) {
        var q = queues[order[i]] || [];
        if (q[round]) { picks.push(q[round]); added = true; }
      }
      if (!added) break;
      round++;
    }
    return picks;
  }
  function comparePicks() {
    return rankedPool().filter(function (e) {
      return e.example_path && e.demo_screenshot && e.example_path !== e.demo_screenshot;
    }).slice(0, 4);
  }
  var CAT_COPY = {
    "video": "Remotion, HyperFrames, kit UGC, dan alur render yang bisa diulang dari parameter, bukan dari tebakan.",
    "motion-3d": "GSAP, three.js, rig karakter, terrain, dan animasi yang ditulis sebagai kode lalu diperiksa frame-nya.",
    "web-ui": "Komponen, design system, dan pola antarmuka yang bahannya ditelusuri sampai ke repo aslinya.",
    "histori": "Hasil kerja nyata Maringai: skill yang terpasang, video yang ter-render, dan pelajaran dari tiap revisi.",
    "referensi": "Kumpulan prompt, skill agen, dan galeri yang jadi bahan mentah sebelum diolah jadi entri sendiri."
  };
  var FAQ = [
    ["Apa isi library ini sebenarnya?",
     "Setiap entri adalah satu sumber yang sudah ditelusuri: dossier riset berisi bahan persis yang dipakai penulisnya, SKILL.md siap salin, demo hidup yang bisa dimainkan, dan screenshot-nya. Bukan daftar tautan, tapi arsip kerja yang bisa langsung dipakai ulang."],
    ["Bagaimana cara memakai skill-nya?",
     "Buka katalog, cari entri yang cocok, lalu salin prompt pakainya ke agenmu atau unduh SKILL.md-nya. Prompt itu menyuruh agen membaca berkas skill secara utuh dan mengikuti alur, input, serta jebakan yang tertulis di sana."],
    ["Fidelitas “1:1 · deviasi tercatat” artinya apa?",
     "Demo dibangun ulang memakai bahan dan stack asli penulisnya sejauh lisensi mengizinkan, dan setiap penyimpangan dicatat terbuka di dossier. Belum ada entri yang diklaim 1:1 terverifikasi penuh, karena itu butuh perbandingan screenshot sumber lawan hasil."],
    ["Kenapa ada entri partial terhalang?",
     "Sumbernya belum bisa dibuka penuh: kit yang gerbangnya butuh tautan postingan spesifik, situs yang sudah mati, atau berkas final yang hanya ada di mesin lain. Sebab persisnya tertulis di entri itu, dan isinya tidak dikarang."],
    ["Lisensi dan atribusi bagaimana?",
     "Library ini MIT, tapi bahan tiap entri tetap milik penulis aslinya. Lisensi, atribusi, dan tautan sumber dicatat per entri di dossier. Prompt pendek yang memang dibagikan untuk dipakai ulang dikutip dengan kredit; teks panjang dan isi kit diringkas."],
    ["Bisa tambah entri sendiri?",
     "Bisa. Di katalog ada tombol Tambah entri; entri lokal tersimpan di peramban ini dan bisa diekspor sebagai JSON. Untuk entri permanen, jalankan pipeline ingest di repo agar dossier, skill, dan demo-nya ikut terbuat."]
  ];

  var compareSlug = null;
  var calc = { cat: "", need: "demo" };
  var rendered = false;
  var lastFocused = null;

  function esc(v) { return window.CSL.escapeHtml(v); }
  function entry(slug) { return window.CSL.findEntry(slug); }
  function entries() { return window.CSL.entries(); }
  function shot(e) { return window.CSL.safeUrl(e.demo_screenshot || e.example_path); }
  function catLabel(e) { return window.CSL.categories[e.category].label; }

  function stats() {
    var list = entries();
    var dev = list.filter(function (e) { return window.CSL.fidelityKind(e) === "deviasi"; }).length;
    var partial = list.filter(function (e) { return window.CSL.fidelityKind(e) === "partial"; }).length;
    var demos = list.filter(function (e) { return e.demo; }).length;
    var videos = list.filter(function (e) { return e.example_video; }).length;
    var counts = {};
    list.forEach(function (e) { counts[e.category] = (counts[e.category] || 0) + 1; });
    return { total: list.length, dev: dev, partial: partial, demos: demos, videos: videos, counts: counts };
  }

  function fanHtml() {
    var picks = diversePick(CAROUSEL_N);
    if (!picks.length) {
      return '<div class="lp-carousel-wrap"><p class="lp-car-hint">Katalog belum ' +
        'memuat demo untuk carousel. <a href="#/katalog">Buka katalog</a> atau ' +
        '<a href="status.html">cek status layanan</a>.</p></div>';
    }
    var cards = picks.map(function (e, i) {
      var slug = e.slug;
      return '<a class="lp-car-card" href="#/entry/' + encodeURIComponent(slug) +
        '" aria-label="Buka detail ' + esc(e.title) + '" draggable="false">' +
        '<img src="' + esc(shot(e)) + '" alt="Screenshot demo ' + esc(e.title) +
        '" loading="' + (i > 6 && i < 12 ? "eager" : "lazy") + '" draggable="false">' +
        '<span class="lp-car-meta"><span class="lp-car-cat">' + esc(catLabel(e)) +
        '</span><span class="lp-car-title">' + esc(e.title) + '</span></span></a>';
    }).join("");
    var dots = picks.map(function (e, i) {
      return '<button type="button" class="lp-car-dot" aria-label="Ke kartu ' + (i + 1) +
        (e ? ": " + esc(e.title) : "") + '"></button>';
    }).join("");
    return '<div class="lp-carousel-wrap">' +
      '<div class="lp-carousel" tabindex="0" role="region" ' +
        'aria-label="Carousel demo library, geser dengan cursor atau tombol panah">' +
        '<div class="lp-carousel-track">' + cards + '</div></div>' +
      '<div class="lp-carousel-ui">' +
        '<button type="button" class="lp-car-btn" data-car-prev aria-label="Kartu sebelumnya">←</button>' +
        '<div class="lp-car-dots">' + dots + '</div>' +
        '<span class="lp-car-count" aria-live="polite"></span>' +
        '<button type="button" class="lp-car-btn" data-car-next aria-label="Kartu berikutnya">→</button>' +
        '<p class="lp-car-hint">Geser untuk menjelajah · klik kartu tengah untuk membuka detail</p>' +
      '</div></div>';
  }

  function categoryHtml(st) {
    return window.CSL.categoryOrder.map(function (cat) {
      var c = window.CSL.categories[cat];
      return '<a class="lp-cat-card" href="#/katalog?cat=' + cat + '">' +
        '<span class="lp-cat-dot" style="background:' + c.color + '"></span>' +
        '<h3>' + esc(c.label) + '</h3>' +
        '<p>' + esc(CAT_COPY[cat]) + '</p>' +
        '<span class="lp-cat-count">' + (st.counts[cat] || 0) + ' entri</span>' +
        '<span class="lp-cat-link">Lihat katalognya <span aria-hidden="true">→</span></span></a>';
    }).join("");
  }

  function compareHtml() {
    var picks = comparePicks();
    var e = (compareSlug && entry(compareSlug)) || picks[0] || entries()[0];
    if (!e) return "";
    compareSlug = e.slug;
    var thumbs = picks.map(function (t) {
      var slug = t.slug;
      var sel = slug === compareSlug;
      return '<button type="button" class="lp-thumb' + (sel ? " is-selected" : "") +
        '" data-compare="' + esc(slug) + '" aria-pressed="' + sel +
        '" aria-label="Bandingkan ' + esc(t.title) + '">' +
        '<img src="' + esc(shot(t)) + '" alt="" loading="lazy">' +
        '<span>' + esc(t.title) + '</span>' + (sel ? '<span class="lp-thumb-check" aria-hidden="true">✓</span>' : "") +
        '</button>';
    }).join("");
    return '<div class="lp-compare-grid">' +
      '<div class="lp-compare-side">' +
        '<div class="lp-thumbs" role="group" aria-label="Pilih entri pembanding">' + thumbs + '</div>' +
        '<div class="lp-prompt-card">' +
          '<p class="lp-prompt-label">Prompt pakai · ' + esc(e.title) + '</p>' +
          '<p class="lp-prompt-text">' + esc(window.CSL.promptFor(e)) + '</p>' +
          '<button type="button" class="btn-pill-dark" data-copy-prompt="' + esc(e.slug) + '">Salin prompt</button>' +
        '</div>' +
      '</div>' +
      '<div class="lp-compare" id="lpCompare" style="--pos:45%">' +
        '<img class="lp-compare-after" src="' + esc(shot(e)) + '" alt="Screenshot demo hidup ' + esc(e.title) + '">' +
        '<div class="lp-compare-before-wrap"><img class="lp-compare-before" src="' +
          esc(window.CSL.safeUrl(e.example_path)) + '" alt="Contoh visual awal ' + esc(e.title) + '"></div>' +
        '<span class="lp-compare-tag lp-tag-before">Contoh awal</span>' +
        '<span class="lp-compare-tag lp-tag-after">Demo hidup</span>' +
        '<div class="lp-compare-line" aria-hidden="true"><span class="lp-compare-handle">‹›</span></div>' +
        '<input class="lp-compare-range" id="lpCompareRange" type="range" min="2" max="98" value="45" ' +
          'aria-label="Porsi contoh awal dalam persen">' +
      '</div>' +
    '</div>';
  }

  function galleryHtml() {
    var picks = diversePick(CAROUSEL_N).filter(function (_, i) { return i % 2 === 1; }).slice(0, 9);
    var cols = [[], [], []];
    picks.forEach(function (e, i) { cols[i % 3].push(e); });
    return cols.map(function (col, ci) {
      return '<div class="lp-gallery-col' + (ci === 1 ? " is-offset" : "") + '">' +
        col.map(function (e) {
          var slug = e.slug;
          return '<button type="button" class="lp-gallery-card" data-gallery="' + esc(slug) +
            '" aria-label="Lihat ' + esc(e.title) + ' dan prompt-nya">' +
            '<img src="' + esc(shot(e)) + '" alt="Screenshot demo ' + esc(e.title) + '" loading="lazy">' +
            '<span class="lp-gallery-meta"><strong>' + esc(e.title) + '</strong>' +
            '<span>' + esc(catLabel(e)) + ' · ' + esc(e.fidelity || "") + '</span></span></button>';
        }).join("") + '</div>';
    }).join("");
  }

  function calcResult() {
    var list = entries().filter(function (e) { return !calc.cat || e.category === calc.cat; });
    if (calc.need === "demo") return list.filter(function (e) { return e.demo; }).length;
    if (calc.need === "video") return list.filter(function (e) { return e.example_video; }).length;
    if (calc.need === "deviasi") return list.filter(function (e) { return window.CSL.fidelityKind(e) === "deviasi"; }).length;
    return list.length;
  }
  function calcLabel() {
    return { semua: "entri siap dijelajahi", demo: "demo hidup bisa dimainkan",
             video: "video contoh ter-render", deviasi: "entri 1:1 deviasi tercatat" }[calc.need];
  }

  function caraHtml(st) {
    var catOptions = '<option value="">Semua kategori</option>' +
      window.CSL.categoryOrder.map(function (cat) {
        return '<option value="' + cat + '"' + (calc.cat === cat ? " selected" : "") + '>' +
          esc(window.CSL.categories[cat].label) + ' (' + (st.counts[cat] || 0) + ')</option>';
      }).join("");
    var needs = [["semua", "Semua entri"], ["demo", "Demo hidup"], ["video", "Video contoh"], ["deviasi", "Fidelitas 1:1"]];
    var seg = needs.map(function (n) {
      return '<button type="button" data-need="' + n[0] + '" aria-pressed="' + (calc.need === n[0]) +
        '" class="' + (calc.need === n[0] ? "is-active" : "") + '">' + n[1] + '</button>';
    }).join("");
    var n = calcResult();
    var cards = [
      { cls: "is-light", title: "Cari skill", big: st.total, unit: "entri terindeks",
        body: "Tekan Ctrl K di mana pun, ketik judul atau kategori, lompat langsung ke entrinya. Filter kategori, tag, dan fidelitas hidup di URL.",
        cta: "Masuk katalog", href: "#/katalog" },
      { cls: "is-gradient", title: "Salin prompt", big: st.dev, unit: "entri 1:1 deviasi tercatat",
        body: "Tiap entri punya prompt pakai dan SKILL.md siap tempel ke agen berikutnya, lengkap dengan bahan asli dan jebakannya.",
        cta: "Lihat yang terverifikasi", href: "#/katalog?fid=deviasi" },
      { cls: "is-dark", title: "Buka demo", big: st.demos, unit: "demo hidup · " + st.videos + " video contoh",
        body: "Demo-nya bukan gambar mati: animasi, slider, dan antarmuka aslinya bisa dimainkan sebelum kamu memutuskan memakai skill-nya.",
        cta: "Jelajahi demo", href: "#/katalog?cat=motion-3d" }
    ];
    return '<div class="lp-calc" role="group" aria-label="Jelajah isi library">' +
        '<div class="lp-seg">' + seg + '</div>' +
        '<label class="lp-calc-select">Kategori<select id="lpCalcCat">' + catOptions + '</select></label>' +
        '<p class="lp-calc-result" aria-live="polite"><strong id="lpCalcNumber">' + n + '</strong> ' +
          '<span id="lpCalcLabel">' + esc(calcLabel()) + '</span>' +
          (calc.cat ? ' di kategori ' + esc(window.CSL.categories[calc.cat].label) : ' di seluruh library') + '.</p>' +
      '</div>' +
      '<div class="lp-paths">' + cards.map(function (c) {
        return '<article class="lp-path-card ' + c.cls + '">' +
          '<h3>' + esc(c.title) + '</h3>' +
          '<p class="lp-path-big">' + c.big + '</p>' +
          '<p class="lp-path-unit">' + esc(c.unit) + '</p>' +
          '<p>' + esc(c.body) + '</p>' +
          '<a class="lp-path-cta" href="' + c.href + '">' + esc(c.cta) + '</a></article>';
      }).join("") + '</div>' +
      '<p class="lp-cara-note">Angka di atas dibaca langsung dari katalog saat halaman dibuka, bukan ditulis tangan. ' +
      st.partial + ' entri masih partial terhalang dan sebabnya tercatat terbuka.</p>';
  }

  function faqHtml() {
    return FAQ.map(function (qa, i) {
      return '<div class="lp-faq-item">' +
        '<button type="button" class="lp-faq-q" aria-expanded="false" aria-controls="lp-faq-a-' + i + '">' +
        '<span>' + esc(qa[0]) + '</span><span class="lp-faq-icon" aria-hidden="true">+</span></button>' +
        '<div class="lp-faq-a" id="lp-faq-a-' + i + '" hidden><p>' + esc(qa[1]) + '</p></div></div>';
    }).join("");
  }

  function renderLanding() {
    var root = document.getElementById("landingView");
    if (!root || !window.CSL) return;
    if (!window.CSL.loaded()) {
      if (!rendered) root.innerHTML = '<div class="lp-loading"><p>Memuat katalog…</p></div>';
      return;
    }
    if (window.CSL.loadError && window.CSL.loadError()) {
      root.innerHTML = '<section class="lp-section"><p class="lp-eyebrow">Katalog gagal dimuat</p>' +
        '<h2 class="lp-stretch">Datanya belum sampai.</h2>' +
        '<p class="lp-section-sub">data/catalog.json tidak bisa dibaca dari peramban ini. ' +
        'Coba muat ulang, atau periksa <a href="status.html">status layanan</a> dan ' +
        '<a href="https://biezz-2.github.io/crawler-skill-library/">mirror GitHub Pages</a>.</p>' +
        '<p><button type="button" class="btn-pill-dark" onclick="location.reload()">Muat ulang</button></p></section>';
      rendered = true;
      return;
    }
    var st = stats();
    root.innerHTML =
      '<section class="lp-hero">' +
        '<div class="lp-hero-3d" aria-hidden="true"></div>' +
        '<div class="lp-hero-glow" aria-hidden="true"></div>' +
        '<h1 class="lp-stretch">Satu sumber.<br><em>Jadi skill siap pakai.</em></h1>' +
        '<p class="lp-hero-sub">Setiap tautan yang ditelusuri dibedah bahannya dan dibangun ulang demonya, ' +
        'lalu ditulis jadi <code>SKILL.md</code> yang bisa langsung disalin ke agen berikutnya.</p>' +
        '<div class="lp-hero-ctas">' +
          '<button type="button" class="btn-pill-dark lp-hero-cta" data-scroll-to="lp-demo">Lihat demo <span aria-hidden="true">↓</span></button>' +
          '<a class="lp-hero-alt" href="#/katalog">atau langsung ke katalog</a>' +
        '</div>' +
        '<ul class="lp-hero-stats" aria-label="Statistik library">' +
          '<li><strong data-count="' + st.total + '">0</strong> entri</li>' +
          '<li><strong data-count="' + st.dev + '">0</strong> fidelitas 1:1 deviasi tercatat</li>' +
          '<li><strong data-count="' + st.demos + '">0</strong> demo hidup</li>' +
          '<li><strong data-count="' + st.videos + '">0</strong> video contoh</li>' +
        '</ul>' +
        fanHtml() +
      '</section>' +

      '<section class="lp-section" id="lp-kategori">' +
        '<p class="lp-eyebrow">01 / Kategori</p>' +
        '<h2 class="lp-stretch">Mulai dari mana?</h2>' +
        '<p class="lp-section-sub">Lima rak, satu cara kerja: telusuri sumbernya, catat bahannya, bangun ulang, lalu simpan sebagai skill.</p>' +
        '<div class="lp-cat-grid">' + categoryHtml(st) + '</div>' +
      '</section>' +

      '<section class="lp-section" id="lp-demo">' +
        '<p class="lp-eyebrow">Demo interaktif</p>' +
        '<h2 class="lp-stretch">Contoh awal, lalu demo hidupnya.</h2>' +
        '<p class="lp-section-sub">Geser pembatasnya. Kiri contoh visual awal entri itu, kanan screenshot demo hidup hasil bangun ulangnya. Pilih entri lain, prompt pakainya ikut berganti.</p>' +
        '<div id="lpCompareMount">' + compareHtml() + '</div>' +
      '</section>' +

      '<section class="lp-section" id="lp-galeri">' +
        '<p class="lp-eyebrow">02 / Galeri</p>' +
        '<h2 class="lp-stretch">Di balik demo.</h2>' +
        '<p class="lp-section-sub">Pilih karya untuk melihat prompt pakainya, menyalinnya, atau membuka detail dan demo hidupnya.</p>' +
        '<div class="lp-gallery">' + galleryHtml() + '</div>' +
      '</section>' +

      '<section class="lp-section" id="lp-cara">' +
        '<p class="lp-eyebrow">03 / Cara pakai</p>' +
        '<h2 class="lp-stretch">Berapa banyak yang bisa kamu pakai?</h2>' +
        '<p class="lp-section-sub">Tanpa kredit, tanpa langganan. Pilih kebutuhan dan kategori, angkanya berubah dari isi katalog yang sebenarnya.</p>' +
        '<div id="lpCaraMount">' + caraHtml(st) + '</div>' +
      '</section>' +

      '<section class="lp-section lp-faq" id="lp-faq">' +
        '<div class="lp-faq-head"><p class="lp-eyebrow">FAQ</p><h2>Sering ditanya.</h2></div>' +
        '<div class="lp-faq-list">' + faqHtml() + '</div>' +
      '</section>' +

      '<footer class="lp-footer">' +
        '<div class="lp-footer-row">' +
          '<a class="btn-pill-dark" href="#/katalog">Buka Library</a>' +
          '<button type="button" class="lp-top-link" data-scroll-top>Kembali ke atas <span aria-hidden="true">↑</span></button>' +
        '</div>' +
        '<p class="lp-footer-note">Crawler Skill Library milik Maringai (<a href="https://github.com/biezz-2" target="_blank" rel="noopener noreferrer"><strong>biezz-2</strong> di GitHub ↗</a>), publik untuk dipakai orang lain juga. ' +
        'Bahan tiap entri tetap milik penulis aslinya; lisensi dan atribusi tercatat di dossier. ' +
        '<a href="docs.html"><strong>Dokumentasi</strong></a> &middot; <a href="mcp.html"><strong>MCP</strong></a> &middot; <a href="status.html"><strong>Status layanan</strong></a></p>' +
        '<p class="lp-wordmark lp-stretch" aria-hidden="true">Crawler Skill Library</p>' +
      '</footer>';
    rendered = true;
    root.dataset.carouselSlugs = diversePick(CAROUSEL_N).map(function (e) { return e.slug; }).join(",");
    bindLanding(root);
    if (window.LandingFX) window.LandingFX.init(root);
  }

  function scrollToId(id) {
    var go = function () {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if ((window.location.hash || "#/") !== "#/" && window.location.hash !== "") {
      window.location.hash = "#/";
      window.setTimeout(go, 60);
    } else go();
  }

  function openGallery(slug) {
    var e = entry(slug);
    if (!e) return;
    lastFocused = document.activeElement;
    document.getElementById("galleryModalTitle").textContent = e.title;
    document.getElementById("galleryModalBody").innerHTML =
      '<img class="lp-modal-img" src="' + esc(shot(e)) + '" alt="Screenshot demo ' + esc(e.title) + '">' +
      '<p class="lp-modal-meta">' + esc(catLabel(e)) + ' · ' + esc(e.fidelity || "") + '</p>' +
      '<p>' + esc(e.description_id || "") + '</p>' +
      '<p class="lp-prompt-label">Prompt pakai</p>' +
      '<p class="lp-prompt-text">' + esc(window.CSL.promptFor(e)) + '</p>' +
      '<div class="lp-modal-actions">' +
        '<button type="button" class="btn-pill-dark" data-copy-prompt="' + esc(e.slug) + '">Salin prompt</button>' +
        '<a class="btn" href="#/entry/' + encodeURIComponent(e.slug) + '" data-close-gallery>Buka detail</a>' +
        (e.demo ? '<a class="btn" href="' + esc(window.CSL.safeUrl(e.demo)) + '" target="_blank" rel="noopener">▶ Demo hidup</a>' : "") +
      '</div>';
    document.getElementById("galleryBackdrop").hidden = false;
    document.getElementById("galleryCloseBtn").focus();
  }
  function closeGallery() {
    document.getElementById("galleryBackdrop").hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function once(el) {
    if (el.dataset.lpBound) return false;
    el.dataset.lpBound = "1";
    return true;
  }

  function bindLanding(root) {
    root.querySelectorAll("[data-scroll-to]").forEach(function (btn) {
      if (!once(btn)) return;
      btn.addEventListener("click", function () { scrollToId(btn.getAttribute("data-scroll-to")); });
    });
    var top = root.querySelector("[data-scroll-top]");
    if (top && once(top)) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    root.querySelectorAll("[data-compare]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        compareSlug = btn.getAttribute("data-compare");
        document.getElementById("lpCompareMount").innerHTML = compareHtml();
        bindLanding(root);
      });
    });
    var range = document.getElementById("lpCompareRange");
    var compare = document.getElementById("lpCompare");
    if (range && compare) {
      range.addEventListener("input", function () {
        compare.style.setProperty("--pos", range.value + "%");
      });
    }
    root.querySelectorAll("[data-gallery]").forEach(function (btn) {
      if (!once(btn)) return;
      btn.addEventListener("click", function () { openGallery(btn.getAttribute("data-gallery")); });
    });
    root.querySelectorAll("[data-copy-prompt]").forEach(function (btn) {
      if (!once(btn)) return;
      btn.addEventListener("click", function () {
        var e = entry(btn.getAttribute("data-copy-prompt"));
        if (!e) return;
        window.CSL.copyText(window.CSL.promptFor(e), "Prompt pakai tersalin. Tempel ke agenmu.");
        var old = btn.textContent;
        btn.textContent = "Tersalin ✓";
        window.setTimeout(function () { btn.textContent = old; }, 1800);
      });
    });
    root.querySelectorAll("[data-need]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        calc.need = btn.getAttribute("data-need");
        document.getElementById("lpCaraMount").innerHTML = caraHtml(stats());
        bindLanding(root);
      });
    });
    var catSel = document.getElementById("lpCalcCat");
    if (catSel) catSel.addEventListener("change", function () {
      calc.cat = catSel.value;
      document.getElementById("lpCaraMount").innerHTML = caraHtml(stats());
      bindLanding(root);
      var again = document.getElementById("lpCalcCat");
      if (again) again.focus();
    });
    root.querySelectorAll(".lp-faq-q").forEach(function (btn) {
      if (!once(btn)) return;
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        btn.querySelector(".lp-faq-icon").textContent = open ? "+" : "−";
        panel.hidden = open;
      });
    });
  }

  /* Nav atas + modal galeri: diikat sekali, di luar render landing. */
  document.querySelectorAll(".topbar [data-scroll-to]").forEach(function (btn) {
    btn.addEventListener("click", function () { scrollToId(btn.getAttribute("data-scroll-to")); });
  });
  var backdrop = document.getElementById("galleryBackdrop");
  document.getElementById("galleryCloseBtn").addEventListener("click", closeGallery);
  backdrop.addEventListener("click", function (event) {
    if (event.target === backdrop) closeGallery();
    var closer = event.target.closest ? event.target.closest("[data-close-gallery]") : null;
    if (closer) closeGallery();
    var copy = event.target.closest ? event.target.closest("[data-copy-prompt]") : null;
    if (copy) {
      var e = entry(copy.getAttribute("data-copy-prompt"));
      if (e) {
        window.CSL.copyText(window.CSL.promptFor(e), "Prompt pakai tersalin. Tempel ke agenmu.");
        var old = copy.textContent;
        copy.textContent = "Tersalin ✓";
        window.setTimeout(function () { copy.textContent = old; }, 1800);
      }
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !backdrop.hidden) closeGallery();
  });

  window.renderLanding = renderLanding;
  renderLanding();
})();
