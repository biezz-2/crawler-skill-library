"use strict";

/* ============================================================
   Crawler Skill Library — Maringai
   Vanilla JS, tanpa dependensi, tanpa CDN.
   Data: data/catalog.json (atau ?data=path/lain.json untuk uji).
   Entri lokal: localStorage, menyatu di grid dengan badge "lokal".
   Routing: #/entry/<slug> untuk detail, #/?q=..&cat=.. untuk filter.
   ============================================================ */

var CATEGORIES = {
  "video":      { label: "Video",       color: "var(--cat-video)" },
  "motion-3d":  { label: "Motion & 3D", color: "var(--cat-motion-3d)" },
  "web-ui":     { label: "Web & UI",    color: "var(--cat-web-ui)" },
  "histori":    { label: "Histori",     color: "var(--cat-histori)" },
  "referensi":  { label: "Referensi",   color: "var(--cat-referensi)" }
};
var CATEGORY_ORDER = ["video", "motion-3d", "web-ui", "histori", "referensi"];

var VERIFICATION = {
  "verified":    { label: "Terverifikasi",   cls: "badge-verified" },
  "partial":     { label: "Sebagian",        cls: "badge-partial" },
  "unreachable": { label: "Tidak terjangkau", cls: "badge-unreachable" },
  "local":       { label: "Belum diverifikasi", cls: "badge-local" }
};

var LOCAL_KEY = "crawler-skill-library.local-entries.v1";
var DATA_URL = new URLSearchParams(window.location.search).get("data") || "data/catalog.json";

var state = {
  catalogEntries: [],
  localEntries: loadLocalEntries(),
  generatedAt: null,
  loaded: false,
  loadError: null,
  filters: { q: "", cat: "", tag: "", verif: "", sort: "verified" },
  route: { view: "list", slug: null }
};

/* ---------------- util ---------------- */

function $(sel) { return document.querySelector(sel); }

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* URL aman untuk href/src: http(s) atau path relatif, bukan javascript: dsb. */
function safeUrl(value) {
  if (!value) return "";
  var s = String(value).trim();
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return "";
  if (s.indexOf("//") === 0) return "";
  return s;
}

function slugify(text) {
  var s = String(text || "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return s || "entri";
}

function asText(item) {
  if (item == null) return "";
  if (typeof item === "string") return item;
  if (typeof item === "object") {
    var head = item.title || item.name || item.step || item.label || "";
    var body = item.description || item.detail || item.text || "";
    if (head && body) return head + ": " + body;
    return head || body || JSON.stringify(item);
  }
  return String(item);
}

function asArray(value) {
  if (Array.isArray(value)) return value.map(asText).filter(Boolean);
  if (typeof value === "string" && value.trim()) return [value.trim()];
  return [];
}

function normalizeEntry(raw, isLocal) {
  var e = (raw && typeof raw === "object") ? raw : {};
  var title = String(e.title || "Tanpa judul").trim() || "Tanpa judul";
  var category = CATEGORIES[e.category] ? e.category : "referensi";
  return {
    slug: slugify(e.slug || title),
    title: title,
    category: category,
    source_url: String(e.source_url || ""),
    resolved_url: String(e.resolved_url || ""),
    http_status: (e.http_status == null ? null : e.http_status),
    description_id: String(e.description_id || e.description || ""),
    tags: asArray(e.tags),
    license: String(e.license || ""),
    verification: VERIFICATION[e.verification] ? e.verification : (isLocal ? "local" : "partial"),
    status: String(e.status || ""),
    local_path: String(e.local_path || ""),
    flow: asArray(e.flow),
    inputs: asArray(e.inputs),
    outputs: asArray(e.outputs),
    example_use: String(e.example_use || ""),
    pitfalls: asArray(e.pitfalls),
    skill_path: String(e.skill_path || ""),
    example_path: String(e.example_path || ""),
    demo: String(e.demo || ""),
    demo_screenshot: String(e.demo_screenshot || ""),
    materials: asArray(e.materials),
    research: String(e.research || ""),
    comparison: String(e.comparison || ""),
    fidelity: String(e.fidelity || ""),
    example_video: String(e.example_video || ""),
    _local: !!isLocal
  };
}

function allEntries() {
  return state.catalogEntries.concat(state.localEntries);
}

function findEntry(slug) {
  var list = allEntries();
  for (var i = 0; i < list.length; i++) {
    if (list[i].slug === slug) return list[i];
  }
  return null;
}

function formatDate(iso) {
  if (!iso) return "";
  var d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  try {
    return d.toLocaleString("id-ID", {
      day: "numeric", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  } catch (err) {
    return d.toISOString();
  }
}

var toastTimer = null;
function toast(message) {
  var el = $("#toast");
  el.textContent = message;
  el.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () { el.hidden = true; }, 4200);
}

function copyText(text, successMessage) {
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    toast(ok ? successMessage : "Gagal menyalin otomatis. Salin manual dari pratinjau di halaman ini.");
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      toast(successMessage);
    }, fallback);
  } else {
    fallback();
  }
}

function downloadBlob(blob, filename) {
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
}

/* ---------------- entri lokal ---------------- */

function loadLocalEntries() {
  try {
    var raw = window.localStorage.getItem(LOCAL_KEY);
    if (!raw) return [];
    var parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(function (e) { return normalizeEntry(e, true); });
  } catch (err) {
    return [];
  }
}

function saveLocalEntries() {
  try {
    var plain = state.localEntries.map(function (e) {
      var copy = {};
      Object.keys(e).forEach(function (k) { if (k !== "_local") copy[k] = e[k]; });
      return copy;
    });
    window.localStorage.setItem(LOCAL_KEY, JSON.stringify(plain));
    return true;
  } catch (err) {
    toast("localStorage tidak tersedia, entri lokal tidak bisa disimpan di peramban ini.");
    return false;
  }
}

function uniqueSlug(base) {
  var taken = {};
  allEntries().forEach(function (e) { taken[e.slug] = true; });
  if (!taken[base]) return base;
  var n = 2;
  while (taken[base + "-" + n]) n++;
  return base + "-" + n;
}

/* ---------------- muat katalog ---------------- */

function loadCatalog() {
  state.loaded = false;
  state.loadError = null;
  renderState();

  fetch(DATA_URL, { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " saat mengambil " + DATA_URL);
      return res.json();
    })
    .then(function (data) {
      var entries = Array.isArray(data) ? data : (data && data.entries);
      if (!Array.isArray(entries)) {
        throw new Error("Format " + DATA_URL + " tidak sesuai: field \"entries\" harus berupa array.");
      }
      state.generatedAt = (data && data.generated_at) || null;
      state.catalogEntries = entries.map(function (e) { return normalizeEntry(e, false); });
      state.loaded = true;
      renderAll();
      applyRoute();
    })
    .catch(function (err) {
      state.loaded = true;
      state.loadError = err;
      state.catalogEntries = [];
      renderAll();
      applyRoute();
    });
}

/* ---------------- render: statistik + filter ---------------- */

function renderStats() {
  var entries = allEntries();
  var verified = entries.filter(function (e) { return e.verification === "verified"; }).length;
  $("#statTotal").textContent = state.loaded ? String(entries.length) : "–";
  $("#statVerified").textContent = state.loaded
    ? verified + (entries.length ? " (" + Math.round(verified / entries.length * 100) + "%)" : "")
    : "–";
  $("#statLocal").textContent = String(state.localEntries.length);

  var counts = {};
  entries.forEach(function (e) { counts[e.category] = (counts[e.category] || 0) + 1; });
  $("#statCategories").innerHTML = CATEGORY_ORDER.map(function (cat) {
    return "<li><span class=\"dot\" style=\"background:" + CATEGORIES[cat].color + "\"></span>" +
      escapeHtml(CATEGORIES[cat].label) + " <strong>" + (counts[cat] || 0) + "</strong></li>";
  }).join("");

  $("#generatedAt").textContent = state.generatedAt
    ? "Katalog dibuat " + formatDate(state.generatedAt) + " · " + DATA_URL
    : "Katalog dimuat dari " + DATA_URL;
}

function renderCategoryChips() {
  var entries = allEntries();
  var counts = {};
  entries.forEach(function (e) { counts[e.category] = (counts[e.category] || 0) + 1; });

  var html = "<button type=\"button\" class=\"chip\" data-cat=\"\" aria-pressed=\"" +
    (state.filters.cat === "") + "\">Semua <span class=\"chip-count\">" + entries.length + "</span></button>";
  html += CATEGORY_ORDER.map(function (cat) {
    return "<button type=\"button\" class=\"chip\" data-cat=\"" + cat + "\" aria-pressed=\"" +
      (state.filters.cat === cat) + "\">" +
      "<span class=\"dot\" style=\"background:" + CATEGORIES[cat].color + "\"></span>" +
      escapeHtml(CATEGORIES[cat].label) +
      " <span class=\"chip-count\">" + (counts[cat] || 0) + "</span></button>";
  }).join("");
  $("#categoryChips").innerHTML = html;
}

function renderTagSelect() {
  var counts = {};
  allEntries().forEach(function (e) {
    e.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
  });
  var tags = Object.keys(counts).sort(function (a, b) {
    return counts[b] - counts[a] || a.localeCompare(b, "id");
  });
  var select = $("#tagSelect");
  var current = state.filters.tag;
  select.innerHTML = "<option value=\"\">Semua tag</option>" + tags.map(function (t) {
    return "<option value=\"" + escapeHtml(t) + "\">" + escapeHtml(t) + " (" + counts[t] + ")</option>";
  }).join("");
  select.value = tags.indexOf(current) >= 0 ? current : "";
  state.filters.tag = select.value;
}

/* ---------------- render: daftar kartu ---------------- */

function filteredEntries() {
  var f = state.filters;
  var q = f.q.trim().toLowerCase();
  var list = allEntries().filter(function (e) {
    if (f.cat && e.category !== f.cat) return false;
    if (f.tag && e.tags.indexOf(f.tag) < 0) return false;
    if (f.verif === "local") { if (!e._local) return false; }
    else if (f.verif && e.verification !== f.verif) return false;
    if (q) {
      var haystack = (e.title + " " + e.description_id + " " + e.tags.join(" ") + " " + e.slug).toLowerCase();
      var words = q.split(/\s+/);
      for (var i = 0; i < words.length; i++) {
        if (haystack.indexOf(words[i]) < 0) return false;
      }
    }
    return true;
  });

  var verifRank = { verified: 0, partial: 1, local: 2, unreachable: 3 };
  list.sort(function (a, b) {
    if (f.sort === "title") return a.title.localeCompare(b.title, "id");
    if (f.sort === "category") {
      var d = CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
      return d !== 0 ? d : a.title.localeCompare(b.title, "id");
    }
    var r = (verifRank[a.verification] || 9) - (verifRank[b.verification] || 9);
    return r !== 0 ? r : a.title.localeCompare(b.title, "id");
  });
  return list;
}

function verificationBadge(entry) {
  var v = VERIFICATION[entry.verification] || VERIFICATION.partial;
  return "<span class=\"badge " + v.cls + "\"><span class=\"v-dot\"></span>" + escapeHtml(v.label) + "</span>";
}

function cardHtml(entry) {
  var cat = CATEGORIES[entry.category];
  var cover = safeUrl(entry.demo_screenshot) || safeUrl(entry.example_path);
  var coverHtml = cover
    ? "<img src=\"" + escapeHtml(cover) + "\" alt=\"Contoh visual " + escapeHtml(entry.title) + "\" loading=\"lazy\">"
    : "<span class=\"card-cover-fallback\" aria-hidden=\"true\">" + escapeHtml(entry.title.charAt(0) || "S") + "</span>";
  var tags = entry.tags.slice(0, 5).map(function (t) {
    return "<span class=\"tag\">" + escapeHtml(t) + "</span>";
  }).join("");
  if (entry.tags.length > 5) tags += "<span class=\"tag\">+" + (entry.tags.length - 5) + "</span>";

  return "<a class=\"card\" data-category=\"" + entry.category + "\" href=\"#/entry/" +
      encodeURIComponent(entry.slug) + "\">" +
    "<span class=\"card-cover\">" + coverHtml + "</span>" +
    "<span class=\"card-body\">" +
      "<span class=\"card-meta\">" +
        "<span class=\"badge\">" + escapeHtml(cat.label) + "</span>" +
        verificationBadge(entry) +
        (entry._local ? "<span class=\"badge badge-local\">Lokal</span>" : "") +
        (entry.demo ? "<span class=\"badge badge-demo\">▶ Demo hidup</span>" : "") +
      "</span>" +
      "<h3 class=\"card-title\">" + escapeHtml(entry.title) + "</h3>" +
      "<span class=\"card-desc\">" + escapeHtml(entry.description_id || "Belum ada deskripsi.") + "</span>" +
      (tags ? "<span class=\"card-tags\">" + tags + "</span>" : "") +
    "</span>" +
    "<span class=\"card-foot\"><span class=\"slug\">" + escapeHtml(entry.slug) + "</span>" +
    "<span class=\"open-hint\">Buka detail →</span></span>" +
  "</a>";
}

function renderGrid() {
  var grid = $("#cardGrid");
  var empty = $("#emptyState");
  if (!state.loaded || state.loadError) {
    grid.innerHTML = "";
    empty.hidden = true;
    $("#resultCount").textContent = "";
    return;
  }
  var list = filteredEntries();
  grid.innerHTML = list.map(cardHtml).join("");
  empty.hidden = list.length > 0;
  $("#resultCount").textContent =
    "Menampilkan " + list.length + " dari " + allEntries().length + " entri" +
    (state.filters.q ? " untuk “" + state.filters.q + "”" : "") + ".";
}

function renderState() {
  var box = $("#stateBox");
  if (!state.loaded) {
    box.hidden = false;
    box.innerHTML = "<h2 class=\"loading-pulse\">Memuat katalog…</h2>" +
      "<p>Mengambil <code>" + escapeHtml(DATA_URL) + "</code>.</p>";
    return;
  }
  if (state.loadError) {
    var isFile = window.location.protocol === "file:";
    box.hidden = false;
    box.innerHTML =
      "<h2>Katalog belum bisa dimuat</h2>" +
      "<p>" + escapeHtml(state.loadError.message || String(state.loadError)) + "</p>" +
      (isFile
        ? "<p>Halaman ini dibuka lewat <code>file://</code>, sehingga peramban memblokir pengambilan <code>" +
          escapeHtml(DATA_URL) + "</code>. Jalankan server lokal dari folder repo:</p>"
        : "<p>Pastikan berkas <code>" + escapeHtml(DATA_URL) + "</code> sudah ada, lalu jalankan server lokal dari folder repo:</p>") +
      "<pre>cd crawler-skill-library\npython3 -m http.server 8000</pre>" +
      "<p>Lalu buka <code>http://localhost:8000</code>. Entri lokal yang sudah tersimpan tetap tampil di bawah.</p>" +
      "<button type=\"button\" class=\"btn\" id=\"retryLoadBtn\">Coba muat lagi</button>";
    var retry = $("#retryLoadBtn");
    if (retry) retry.addEventListener("click", loadCatalog);
    return;
  }
  box.hidden = true;
  box.innerHTML = "";
}

function renderAll() {
  renderStats();
  renderCategoryChips();
  renderTagSelect();
  renderState();
  /* Saat katalog gagal dimuat, entri lokal tetap ditampilkan. */
  if (state.loaded && state.loadError && state.localEntries.length) {
    var list = filteredEntries();
    $("#cardGrid").innerHTML = list.map(cardHtml).join("");
    $("#emptyState").hidden = true;
    $("#resultCount").textContent = "Menampilkan " + list.length + " entri lokal (katalog utama gagal dimuat).";
  } else {
    renderGrid();
  }
}

/* ---------------- render: detail ---------------- */

function promptFor(entry) {
  var skillRef = entry.skill_path || ("skills/" + entry.slug + "/SKILL.md");
  var lines = [
    "Gunakan skill \"" + entry.title + "\" (" + entry.slug + ") untuk tugas saya berikutnya.",
    "Baca dulu berkas " + skillRef + " secara utuh, lalu ikuti alur, input, dan jebakan yang tertulis di sana.",
    "Kategori: " + CATEGORIES[entry.category].label + ".",
    entry.example_use ? "Contoh pemakaian acuan: " + entry.example_use : "",
    "Kalau ada langkah yang tidak bisa dijalankan, sebutkan alasannya dan alternatifnya, jangan mengarang hasil."
  ].filter(Boolean);
  return lines.join("\n");
}

function listSection(title, items, cls) {
  if (!items.length) return "";
  return "<section class=\"detail-section\"><h2>" + escapeHtml(title) + "</h2>" +
    "<ul class=\"" + cls + "\">" +
    items.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") +
    "</ul></section>";
}

function detailHtml(entry) {
  var cat = CATEGORIES[entry.category];
  var source = safeUrl(entry.resolved_url || entry.source_url);
  var skill = safeUrl(entry.skill_path);
  var example = safeUrl(entry.example_path);
  var demo = safeUrl(entry.demo);
  var demoShot = safeUrl(entry.demo_screenshot);

  var meta = [];
  meta.push(["Slug", "<code>" + escapeHtml(entry.slug) + "</code>"]);
  meta.push(["Kategori", escapeHtml(cat.label)]);
  meta.push(["Lisensi", escapeHtml(entry.license || "Tidak diketahui")]);
  if (entry.status) meta.push(["Status", escapeHtml(entry.status)]);
  if (entry.fidelity) meta.push(["Fidelitas deep dive", escapeHtml(entry.fidelity)]);
  if (entry.http_status != null && entry.http_status !== "") {
    meta.push(["HTTP sumber", escapeHtml(String(entry.http_status))]);
  }
  if (source) {
    meta.push(["Sumber", "<a href=\"" + escapeHtml(source) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" +
      escapeHtml(entry.resolved_url || entry.source_url) + "</a>"]);
  }
  if (entry.local_path) meta.push(["Path lokal", "<code>" + escapeHtml(entry.local_path) + "</code>"]);
  if (skill) {
    meta.push(["Berkas skill", "<a href=\"" + escapeHtml(skill) + "\" target=\"_blank\" rel=\"noopener\">" +
      escapeHtml(entry.skill_path) + "</a>"]);
  }

  var flow = entry.flow.length
    ? "<section class=\"detail-section\"><h2>Alur kerja</h2><ol class=\"flow-list\">" +
      entry.flow.map(function (step) { return "<li>" + escapeHtml(step) + "</li>"; }).join("") +
      "</ol></section>"
    : "";

  var io = (entry.inputs.length || entry.outputs.length)
    ? "<section class=\"detail-section\"><h2>Input &amp; output</h2><div class=\"io-grid\">" +
      "<div class=\"io-box\"><h3>Input</h3>" +
        (entry.inputs.length
          ? "<ul>" + entry.inputs.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") + "</ul>"
          : "<p>Belum dicatat.</p>") +
      "</div>" +
      "<div class=\"io-box\"><h3>Output</h3>" +
        (entry.outputs.length
          ? "<ul>" + entry.outputs.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") + "</ul>"
          : "<p>Belum dicatat.</p>") +
      "</div></div></section>"
    : "";

  var demoSection = demo
    ? "<section class=\"detail-section demo-section\"><h2>Demo hidup — desain UI &amp; interaksinya</h2>" +
      "<p class=\"demo-note\">" + escapeHtml(entry.fidelity
        ? "Status fidelitas: " + entry.fidelity + ". Bahan dan deviasi tercatat di dossier riset."
        : "Demo ini belum melewati deep dive 1:1.") + "</p>" +
      "<div class=\"demo-frame-wrap\"><iframe class=\"demo-frame\" src=\"" + escapeHtml(demo) +
      "\" title=\"Demo hidup " + escapeHtml(entry.title) +
      "\" loading=\"lazy\" sandbox=\"allow-scripts\"></iframe></div>" +
      "<div class=\"demo-actions\"><a class=\"btn btn-primary\" href=\"" + escapeHtml(demo) +
      "\" target=\"_blank\" rel=\"noopener\">Buka demo layar penuh ↗</a>" +
      (demoShot
        ? "<a class=\"btn\" href=\"" + escapeHtml(demoShot) +
          "\" target=\"_blank\" rel=\"noopener\">Screenshot demo</a>"
        : "") +
      "</div></section>"
    : "";

  var figure = "<figure class=\"detail-figure\">" +
    (example
      ? "<img src=\"" + escapeHtml(example) + "\" alt=\"Contoh visual besar " + escapeHtml(entry.title) + "\">"
      : "<div class=\"figure-fallback\">Belum ada contoh visual untuk entri ini.</div>") +
    "<figcaption>" + escapeHtml(entry.example_path || "example.svg belum tersedia") + "</figcaption></figure>";

  return "<article class=\"detail\" data-category=\"" + entry.category + "\">" +
    "<a class=\"back-link\" href=\"" + listHash() + "\">← Kembali ke katalog</a>" +
    "<header class=\"detail-head\">" +
      "<div class=\"card-meta\">" +
        "<span class=\"badge\">" + escapeHtml(cat.label) + "</span>" +
        verificationBadge(entry) +
        (entry._local ? "<span class=\"badge badge-local\">Lokal</span>" : "") +
        entry.tags.map(function (t) { return "<span class=\"tag\">" + escapeHtml(t) + "</span>"; }).join("") +
      "</div>" +
      "<h1 class=\"detail-title\">" + escapeHtml(entry.title) + "</h1>" +
      "<p class=\"detail-desc\">" + escapeHtml(entry.description_id || "Belum ada deskripsi untuk entri ini.") + "</p>" +
      "<dl class=\"detail-meta-grid\">" +
        meta.map(function (pair) {
          return "<div><dt>" + escapeHtml(pair[0]) + "</dt><dd>" + pair[1] + "</dd></div>";
        }).join("") +
      "</dl>" +
      "<div class=\"detail-actions\">" +
        "<button type=\"button\" class=\"btn btn-primary\" data-action=\"copy-skill\">Copy Skill</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"download-skill\">Download SKILL.md</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"copy-prompt\">Copy Prompt Pakai</button>" +
        (demo
          ? "<a class=\"btn\" href=\"" + escapeHtml(demo) +
            "\" target=\"_blank\" rel=\"noopener\">▶ Demo hidup</a>"
          : "") +
        (source
          ? "<a class=\"btn\" href=\"" + escapeHtml(source) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Buka Sumber ↗</a>"
          : "") +
        (entry._local
          ? "<button type=\"button\" class=\"btn btn-danger\" data-action=\"delete-local\">Hapus entri lokal</button>"
          : "") +
      "</div>" +
    "</header>" +
    demoSection +
    "<div class=\"detail-layout\">" +
      "<div>" +
        (entry.materials.length
          ? "<section class=\"detail-section\"><h2>Bahan asli yang dipakai penulis</h2><ul>" +
            entry.materials.map(function (m) { return "<li>" + escapeHtml(m) + "</li>"; }).join("") +
            "</ul>" + (entry.research
              ? "<p><a href=\"" + escapeHtml(safeUrl(entry.research)) + "\" target=\"_blank\" rel=\"noopener\">Dossier riset lengkap ↗</a></p>"
              : "") + "</section>"
          : "") +
        (entry.example_video
          ? "<section class=\"detail-section\"><h2>Video contoh</h2><video controls preload=\"metadata\" style=\"width:100%\" src=\"" +
            escapeHtml(safeUrl(entry.example_video)) + "\"></video></section>"
          : "") +
        flow +
        io +
        (entry.example_use
          ? "<section class=\"detail-section\"><h2>Contoh penggunaan</h2>" +
            "<p class=\"example-use\">" + escapeHtml(entry.example_use) + "</p></section>"
          : "") +
        listSection("Jebakan & catatan", entry.pitfalls, "pitfall-list") +
        "<section class=\"detail-section\"><h2>Prompt siap tempel</h2>" +
          "<div class=\"prompt-preview\">" + escapeHtml(promptFor(entry)) + "</div></section>" +
      "</div>" +
      "<aside class=\"detail-aside\">" +
        (demoShot
          ? "<section class=\"detail-section\"><h2>Screenshot demo</h2>" +
            "<figure class=\"detail-figure\"><img src=\"" + escapeHtml(demoShot) +
            "\" alt=\"Screenshot demo " + escapeHtml(entry.title) +
            "\" loading=\"lazy\"><figcaption>" + escapeHtml(entry.demo_screenshot) +
            "</figcaption></figure></section>"
          : "") +
        (entry.comparison
          ? "<section class=\"detail-section\"><h2>Perbandingan sumber vs hasil</h2>" +
            "<figure class=\"detail-figure\"><img src=\"" + escapeHtml(safeUrl(entry.comparison)) +
            "\" alt=\"Perbandingan sumber dan hasil " + escapeHtml(entry.title) +
            "\" loading=\"lazy\"></figure></section>"
          : "") +
        "<section class=\"detail-section\"><h2>Contoh visual</h2>" + figure + "</section>" +
      "</aside>" +
    "</div>" +
  "</article>";
}

function renderDetail(entry) {
  $("#detailView").innerHTML = detailHtml(entry);
  document.title = entry.title + " · Crawler Skill Library — Maringai";
}

/* ---------------- routing hash ---------------- */

function listHash() {
  var f = state.filters;
  var params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.cat) params.set("cat", f.cat);
  if (f.tag) params.set("tag", f.tag);
  if (f.verif) params.set("verif", f.verif);
  if (f.sort && f.sort !== "verified") params.set("sort", f.sort);
  var qs = params.toString();
  return "#/" + (qs ? "?" + qs : "");
}

function syncFilterHash() {
  if (state.route.view !== "list") return;
  var hash = listHash();
  if (window.location.hash !== hash) {
    window.history.replaceState(null, "", hash);
  }
}

function parseRoute() {
  var hash = window.location.hash || "#/";
  var detailMatch = hash.match(/^#\/entry\/(.+)$/);
  if (detailMatch) {
    return { view: "detail", slug: decodeURIComponent(detailMatch[1]) };
  }
  var qIndex = hash.indexOf("?");
  if (qIndex >= 0) {
    var params = new URLSearchParams(hash.slice(qIndex + 1));
    state.filters.q = params.get("q") || "";
    state.filters.cat = CATEGORIES[params.get("cat")] ? params.get("cat") : "";
    state.filters.tag = params.get("tag") || "";
    var verif = params.get("verif") || "";
    state.filters.verif = ["verified", "partial", "unreachable", "local"].indexOf(verif) >= 0 ? verif : "";
    var sort = params.get("sort") || "verified";
    state.filters.sort = ["verified", "title", "category"].indexOf(sort) >= 0 ? sort : "verified";
  }
  return { view: "list", slug: null };
}

function applyRoute() {
  state.route = parseRoute();
  var listView = $("#listView");
  var detailView = $("#detailView");

  if (state.route.view === "detail") {
    var entry = findEntry(state.route.slug);
    if (!entry) {
      if (!state.loaded) return; /* tunggu katalog, applyRoute dipanggil lagi */
      detailView.innerHTML =
        "<div class=\"empty-state\"><p class=\"empty-mark\" aria-hidden=\"true\">∅</p>" +
        "<h2>Entri tidak ditemukan</h2>" +
        "<p>Slug <code>" + escapeHtml(state.route.slug) + "</code> tidak ada di katalog maupun entri lokal.</p>" +
        "<a class=\"btn\" href=\"#/\">Kembali ke katalog</a></div>";
      listView.hidden = true;
      detailView.hidden = false;
      document.title = "Tidak ditemukan · Crawler Skill Library — Maringai";
      window.scrollTo(0, 0);
      return;
    }
    renderDetail(entry);
    listView.hidden = true;
    detailView.hidden = false;
    window.scrollTo(0, 0);
    return;
  }

  /* tampilan daftar: sinkronkan kontrol filter dari state */
  $("#searchInput").value = state.filters.q;
  $("#verificationSelect").value = state.filters.verif;
  $("#sortSelect").value = state.filters.sort;
  renderCategoryChips();
  renderTagSelect();
  if (state.loaded) renderAll();
  detailView.hidden = true;
  detailView.innerHTML = "";
  listView.hidden = false;
  document.title = "Crawler Skill Library — Maringai";
}

/* ---------------- aksi detail ---------------- */

function fetchSkillText(entry) {
  if (!entry.skill_path) {
    return Promise.reject(new Error("Entri ini belum punya berkas SKILL.md (skill_path kosong)."));
  }
  return fetch(entry.skill_path, { cache: "no-cache" }).then(function (res) {
    if (!res.ok) throw new Error("HTTP " + res.status + " saat mengambil " + entry.skill_path);
    return res.text();
  });
}

function skillFetchErrorMessage(entry, err) {
  var hint = window.location.protocol === "file:"
    ? "Halaman dibuka lewat file:// sehingga fetch diblokir peramban. Jalankan python3 -m http.server dari folder repo, atau buka tautan berkas skill di metadata di atas."
    : "Pastikan berkasnya ada dan halaman dijalankan lewat server lokal (python3 -m http.server). Tautan berkas skill tetap tersedia di metadata di atas.";
  return "Gagal mengambil SKILL.md: " + (err.message || err) + ". " + hint;
}

function handleDetailAction(action, entry, button) {
  if (action === "copy-prompt") {
    copyText(promptFor(entry), "Prompt pakai tersalin. Tempel ke agenmu.");
    return;
  }
  if (action === "delete-local") {
    if (!window.confirm("Hapus entri lokal \"" + entry.title + "\"? Tindakan ini tidak bisa dibatalkan.")) return;
    state.localEntries = state.localEntries.filter(function (e) { return e.slug !== entry.slug; });
    saveLocalEntries();
    renderAll();
    window.location.hash = listHash();
    toast("Entri lokal dihapus.");
    return;
  }
  if (action === "copy-skill" || action === "download-skill") {
    var original = button.textContent;
    button.disabled = true;
    button.textContent = "Mengambil…";
    fetchSkillText(entry).then(function (text) {
      button.disabled = false;
      button.textContent = original;
      if (action === "copy-skill") {
        copyText(text, "Isi SKILL.md (" + entry.slug + ") tersalin ke clipboard.");
      } else {
        downloadBlob(new Blob([text], { type: "text/markdown;charset=utf-8" }), entry.slug + "-SKILL.md");
        toast("SKILL.md diunduh sebagai " + entry.slug + "-SKILL.md.");
      }
    }).catch(function (err) {
      button.disabled = false;
      button.textContent = original;
      toast(skillFetchErrorMessage(entry, err));
      if (action === "download-skill" && safeUrl(entry.skill_path)) {
        window.open(entry.skill_path, "_blank", "noopener");
      }
    });
  }
}

/* ---------------- formulir tambah entri ---------------- */

function openForm() {
  $("#formBackdrop").hidden = false;
  $("#formError").hidden = true;
  var first = $("#entryForm").querySelector("input[name=title]");
  if (first) first.focus();
}
function closeForm() {
  $("#formBackdrop").hidden = true;
}

function submitForm(event) {
  event.preventDefault();
  var form = event.target;
  var data = new FormData(form);
  var title = String(data.get("title") || "").trim();
  var url = String(data.get("source_url") || "").trim();
  var errorBox = $("#formError");

  function fail(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }
  if (!title) return fail("Judul wajib diisi.");
  if (!/^https?:\/\//i.test(url)) return fail("URL sumber wajib diawali http:// atau https://.");

  var entry = normalizeEntry({
    slug: uniqueSlug(slugify(title)),
    title: title,
    category: String(data.get("category") || "referensi"),
    source_url: url,
    resolved_url: url,
    description_id: String(data.get("description_id") || "").trim(),
    tags: String(data.get("tags") || "").split(",").map(function (t) { return t.trim(); }).filter(Boolean),
    license: String(data.get("license") || "").trim(),
    verification: "local",
    example_use: String(data.get("example_use") || "").trim(),
    skill_path: "skills/" + slugify(title) + "/SKILL.md",
    example_path: ""
  }, true);
  /* slug final harus konsisten dengan skill_path */
  entry.skill_path = "skills/" + entry.slug + "/SKILL.md";

  state.localEntries.push(entry);
  if (!saveLocalEntries()) {
    state.localEntries.pop();
    return fail("Gagal menyimpan ke localStorage peramban ini.");
  }
  form.reset();
  closeForm();
  renderAll();
  window.location.hash = "#/entry/" + encodeURIComponent(entry.slug);
  toast("Entri lokal \"" + entry.title + "\" tersimpan.");
}

/* ---------------- export / import ---------------- */

function exportLocal() {
  if (!state.localEntries.length) {
    toast("Belum ada entri lokal untuk diekspor. Tambahkan lewat tombol Tambah entri.");
    return;
  }
  var payload = {
    generated_at: new Date().toISOString(),
    entries: state.localEntries.map(function (e) {
      var copy = {};
      Object.keys(e).forEach(function (k) { if (k !== "_local") copy[k] = e[k]; });
      return copy;
    })
  };
  downloadBlob(
    new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }),
    "crawler-skill-library-entri-lokal.json"
  );
  toast(state.localEntries.length + " entri lokal diekspor sebagai JSON.");
}

function importFile(file) {
  file.text().then(function (text) {
    var data = JSON.parse(text);
    var entries = Array.isArray(data) ? data : (data && data.entries);
    if (!Array.isArray(entries)) {
      throw new Error("field \"entries\" harus berupa array");
    }
    var added = 0, skipped = 0;
    entries.forEach(function (raw) {
      if (!raw || !raw.title) { skipped++; return; }
      var entry = normalizeEntry(raw, true);
      var existing = findEntry(entry.slug);
      if (existing && existing._local && existing.title === entry.title) { skipped++; return; }
      if (existing) entry.slug = uniqueSlug(entry.slug);
      state.localEntries.push(entry);
      added++;
    });
    saveLocalEntries();
    renderAll();
    toast("Import selesai: " + added + " entri lokal ditambahkan" +
      (skipped ? ", " + skipped + " dilewati (duplikat/tidak valid)" : "") + ".");
  }).catch(function (err) {
    toast("Import gagal: " + (err.message || err) + ". Pastikan berkasnya JSON katalog yang valid.");
  });
}

/* ---------------- peristiwa ---------------- */

function resetFilters() {
  state.filters = { q: "", cat: "", tag: "", verif: "", sort: "verified" };
  $("#searchInput").value = "";
  $("#verificationSelect").value = "";
  $("#sortSelect").value = "verified";
  renderCategoryChips();
  renderTagSelect();
  renderAll();
  syncFilterHash();
}

function bindEvents() {
  var searchTimer = null;
  $("#searchInput").addEventListener("input", function (event) {
    window.clearTimeout(searchTimer);
    var value = event.target.value;
    searchTimer = window.setTimeout(function () {
      state.filters.q = value;
      renderAll();
      syncFilterHash();
    }, 120);
  });

  $("#categoryChips").addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    state.filters.cat = chip.getAttribute("data-cat") || "";
    renderCategoryChips();
    renderAll();
    syncFilterHash();
  });

  $("#tagSelect").addEventListener("change", function (event) {
    state.filters.tag = event.target.value;
    renderAll();
    syncFilterHash();
  });
  $("#verificationSelect").addEventListener("change", function (event) {
    state.filters.verif = event.target.value;
    renderAll();
    syncFilterHash();
  });
  $("#sortSelect").addEventListener("change", function (event) {
    state.filters.sort = event.target.value;
    renderAll();
    syncFilterHash();
  });

  $("#resetFilterBtn").addEventListener("click", resetFilters);
  $("#emptyResetBtn").addEventListener("click", resetFilters);

  $("#addEntryBtn").addEventListener("click", openForm);
  $("#formCloseBtn").addEventListener("click", closeForm);
  $("#formCancelBtn").addEventListener("click", closeForm);
  $("#entryForm").addEventListener("submit", submitForm);
  $("#formBackdrop").addEventListener("click", function (event) {
    if (event.target === event.currentTarget) closeForm();
  });

  $("#exportBtn").addEventListener("click", exportLocal);
  $("#importInput").addEventListener("change", function (event) {
    var file = event.target.files && event.target.files[0];
    if (file) importFile(file);
    event.target.value = "";
  });

  $("#detailView").addEventListener("click", function (event) {
    var button = event.target.closest("[data-action]");
    if (!button || state.route.view !== "detail") return;
    var entry = findEntry(state.route.slug);
    if (entry) handleDetailAction(button.getAttribute("data-action"), entry, button);
  });

  /* Cover/contoh visual yang gagal dimuat diganti inisial, bukan ikon rusak. */
  document.addEventListener("error", function (event) {
    var img = event.target;
    if (!img || img.tagName !== "IMG") return;
    if (img.closest(".card-cover")) {
      var title = (img.getAttribute("alt") || "S").replace(/^Contoh visual\s+/, "");
      var span = document.createElement("span");
      span.className = "card-cover-fallback";
      span.setAttribute("aria-hidden", "true");
      span.textContent = title.charAt(0) || "S";
      img.replaceWith(span);
    } else if (img.closest(".detail-figure")) {
      var div = document.createElement("div");
      div.className = "figure-fallback";
      div.textContent = "Contoh visual tidak bisa dimuat dari path ini.";
      img.replaceWith(div);
    }
  }, true);

  document.addEventListener("keydown", function (event) {
    var target = event.target;
    var typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" || target.isContentEditable);

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (state.route.view !== "list") window.location.hash = listHash();
      window.setTimeout(function () { $("#searchInput").focus(); $("#searchInput").select(); }, 30);
      return;
    }
    if (event.key === "/" && !typing) {
      event.preventDefault();
      if (state.route.view !== "list") window.location.hash = listHash();
      window.setTimeout(function () { $("#searchInput").focus(); }, 30);
      return;
    }
    if (event.key === "Escape") {
      if (!$("#formBackdrop").hidden) { closeForm(); return; }
      if (state.route.view === "detail") window.location.hash = listHash();
    }
  });

  window.addEventListener("hashchange", applyRoute);
}

/* ---------------- mulai ---------------- */

bindEvents();
applyRoute();       /* deep-link detail langsung dihormati begitu data tiba */
renderStats();
renderCategoryChips();
loadCatalog();
