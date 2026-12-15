"use strict";

/* ============================================================
   Crawler Skill Library — Maringai
   Vanilla JS, tanpa dependensi, tanpa CDN.
   Data: data/catalog.json (atau ?data=path/lain.json untuk uji).
   Entri lokal, favorit, riwayat lihat, tema: localStorage.
   Routing: #/ landing; #/katalog?q=..&cat=.. katalog studio; #/entry/<slug> detail.
   Hash lama #/?q=..&cat=.. dialihkan ke #/katalog?...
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
  "verified":    { label: "Terverifikasi",    cls: "badge-verified" },
  "partial":     { label: "Sebagian",         cls: "badge-partial" },
  "unreachable": { label: "Tidak terjangkau", cls: "badge-unreachable" },
  "local":       { label: "Belum diverifikasi", cls: "badge-local" }
};

var FIDELITY_FILTERS = [
  { value: "", label: "Semua" },
  { value: "deviasi", label: "1:1", title: "1:1 dengan deviasi tercatat" },
  { value: "partial", label: "Partial", title: "Partial terhalang" }
];

var LOCAL_KEY = "crawler-skill-library.local-entries.v1";
var FAV_KEY = "crawler-skill-library.favorites.v1";
var RECENT_KEY = "crawler-skill-library.recent.v1";
var THEME_KEY = "crawler-skill-library.theme.v1";
var VIEW_KEY = "crawler-skill-library.view.v1";
var DATA_URL = new URLSearchParams(window.location.search).get("data") || "data/catalog.json";
var PAGE_SIZE = 24;

function storageGet(key, fallback) {
  try {
    var raw = window.localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch (err) { return fallback; }
}
function storageSet(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (err) { return false; }
}

var state = {
  catalogEntries: [],
  localEntries: [],
  favorites: {},
  recent: [],
  generatedAt: null,
  loaded: false,
  loadError: null,
  filters: { q: "", cat: "", tag: "", verif: "", fid: "", fav: false, sort: "verified" },
  viewMode: storageGet(VIEW_KEY, "grid") === "list" ? "list" : "grid",
  renderLimit: PAGE_SIZE,
  listScrollY: 0,
  route: { view: "landing", slug: null }
};
(storageGet(FAV_KEY, []) || []).forEach(function (slug) { state.favorites[slug] = true; });
state.recent = (storageGet(RECENT_KEY, []) || []).filter(function (s) { return typeof s === "string"; }).slice(0, 10);

/* ---------------- util ---------------- */

function $(sel) { return document.querySelector(sel); }

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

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

function allEntries() { return state.catalogEntries.concat(state.localEntries); }

function findEntry(slug) {
  var list = allEntries();
  for (var i = 0; i < list.length; i++) if (list[i].slug === slug) return list[i];
  return null;
}

function formatDate(iso) {
  if (!iso) return "";
  var d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  try {
    return d.toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch (err) { return d.toISOString(); }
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
    navigator.clipboard.writeText(text).then(function () { toast(successMessage); }, fallback);
  } else { fallback(); }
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

/* Highlight kata kunci pencarian di teks yang sudah di-escape per segmen. */
function highlight(text, query) {
  var words = String(query || "").trim().toLowerCase().split(/\s+/).filter(function (w) { return w.length >= 2; });
  if (!words.length) return escapeHtml(text);
  var lower = String(text).toLowerCase();
  var ranges = [];
  words.forEach(function (w) {
    var idx = 0;
    while (true) {
      var found = lower.indexOf(w, idx);
      if (found < 0) break;
      ranges.push([found, found + w.length]);
      idx = found + w.length;
    }
  });
  if (!ranges.length) return escapeHtml(text);
  ranges.sort(function (a, b) { return a[0] - b[0]; });
  var merged = [];
  ranges.forEach(function (r) {
    var last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([r[0], r[1]]);
  });
  var out = "", pos = 0, src = String(text);
  merged.forEach(function (r) {
    out += escapeHtml(src.slice(pos, r[0])) + "<mark>" + escapeHtml(src.slice(r[0], r[1])) + "</mark>";
    pos = r[1];
  });
  return out + escapeHtml(src.slice(pos));
}

/* ---------------- tema, favorit, riwayat ---------------- */

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
function applyTheme(theme, persist) {
  document.documentElement.setAttribute("data-theme", theme);
  var btn = $("#themeToggle");
  btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  btn.setAttribute("aria-label", theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap");
  if (persist) {
    try { window.localStorage.setItem(THEME_KEY, theme); } catch (err) { /* abaikan */ }
  }
}
function toggleTheme() {
  var next = currentTheme() === "dark" ? "light" : "dark";
  applyTheme(next, true);
  toast(next === "dark" ? "Tema gelap aktif." : "Tema terang aktif.");
}

function isFavorite(slug) { return !!state.favorites[slug]; }
function toggleFavorite(slug) {
  var entry = findEntry(slug);
  if (state.favorites[slug]) {
    delete state.favorites[slug];
    toast("Dihapus dari favorit" + (entry ? ": " + entry.title : "") + ".");
  } else {
    state.favorites[slug] = true;
    toast("Ditambah ke favorit" + (entry ? ": " + entry.title : "") + ".");
  }
  storageSet(FAV_KEY, Object.keys(state.favorites));
  renderStats();
  renderFidelityChips();
  if (state.route.view === "list") renderGrid(false);
  else renderDetail(findEntry(state.route.slug), true);
}

function pushRecent(slug) {
  state.recent = [slug].concat(state.recent.filter(function (s) { return s !== slug; })).slice(0, 10);
  storageSet(RECENT_KEY, state.recent);
}
function renderRecent() {
  var section = $("#recentSection");
  var entries = state.recent.map(findEntry).filter(Boolean);
  if (!entries.length || !state.loaded) { section.hidden = true; return; }
  section.hidden = false;
  $("#recentRow").innerHTML = entries.map(function (e) {
    var cover = safeUrl(e.demo_screenshot) || safeUrl(e.example_path);
    return "<a class=\"recent-card\" href=\"#/entry/" + encodeURIComponent(e.slug) + "\">" +
      (cover ? "<img src=\"" + escapeHtml(cover) + "\" alt=\"\" loading=\"lazy\">" : "") +
      "<span><span class=\"recent-cat\">" + escapeHtml(CATEGORIES[e.category].label) + "</span>" +
      "<span class=\"recent-title\">" + escapeHtml(e.title) + "</span></span></a>";
  }).join("");
}

/* ---------------- entri lokal ---------------- */

function loadLocalEntries() {
  var parsed = storageGet(LOCAL_KEY, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.map(function (e) { return normalizeEntry(e, true); });
}
state.localEntries = loadLocalEntries();

function saveLocalEntries() {
  var plain = state.localEntries.map(function (e) {
    var copy = {};
    Object.keys(e).forEach(function (k) { if (k !== "_local") copy[k] = e[k]; });
    return copy;
  });
  if (!storageSet(LOCAL_KEY, plain)) {
    toast("localStorage tidak tersedia, entri lokal tidak bisa disimpan di peramban ini.");
    return false;
  }
  return true;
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
  renderSkeleton();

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

function renderSkeleton() {
  if (state.loaded) return;
  var html = "";
  for (var i = 0; i < 9; i++) {
    html += "<div class=\"skeleton-card\" aria-hidden=\"true\">" +
      "<div class=\"skeleton-block skeleton-cover\"></div>" +
      "<div class=\"skeleton-block skeleton-line\"></div>" +
      "<div class=\"skeleton-block skeleton-line short\"></div></div>";
  }
  $("#cardGrid").innerHTML = html;
  $("#resultCount").textContent = "Memuat katalog…";
}

/* ---------------- statistik + filter UI ---------------- */

function renderStats() {
  var entries = allEntries();
  var verified = entries.filter(function (e) { return e.verification === "verified"; }).length;
  $("#statTotal").textContent = state.loaded ? String(entries.length) : "–";
  $("#statVerified").textContent = state.loaded
    ? verified + (entries.length ? " (" + Math.round(verified / entries.length * 100) + "%)" : "")
    : "–";
  $("#statFavorites").textContent = String(Object.keys(state.favorites).length);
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

function fidelityKind(entry) {
  if (!entry.fidelity) return "";
  return entry.fidelity.toLowerCase().indexOf("partial") >= 0 ? "partial" : "deviasi";
}

function renderFidelityChips() {
  var entries = allEntries();
  var counts = { "": entries.length, deviasi: 0, partial: 0 };
  entries.forEach(function (e) {
    var k = fidelityKind(e);
    if (k) counts[k]++;
  });
  var favCount = entries.filter(function (e) { return isFavorite(e.slug); }).length;
  var html = FIDELITY_FILTERS.map(function (f) {
    return "<button type=\"button\" class=\"chip\" data-fid=\"" + f.value + "\"" +
      (f.title ? " title=\"" + escapeHtml(f.title) + "\"" : "") + " aria-pressed=\"" +
      (state.filters.fid === f.value) + "\">" + escapeHtml(f.label) +
      " <span class=\"chip-count\">" + counts[f.value] + "</span></button>";
  }).join("");
  html += "<button type=\"button\" class=\"chip\" data-fav=\"1\" aria-pressed=\"" +
    state.filters.fav + "\">★ Favorit <span class=\"chip-count\">" + favCount + "</span></button>";
  $("#fidelityChips").innerHTML = html;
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

/* ---------------- daftar kartu ---------------- */

function filteredEntries() {
  var f = state.filters;
  var q = f.q.trim().toLowerCase();
  var list = allEntries().filter(function (e) {
    if (f.cat && e.category !== f.cat) return false;
    if (f.tag && e.tags.indexOf(f.tag) < 0) return false;
    if (f.fid && fidelityKind(e) !== f.fid) return false;
    if (f.fav && !isFavorite(e.slug)) return false;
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
  var fidRank = { deviasi: 0, partial: 1, "": 2 };
  list.sort(function (a, b) {
    if (f.sort === "title") return a.title.localeCompare(b.title, "id");
    if (f.sort === "category") {
      var d = CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
      return d !== 0 ? d : a.title.localeCompare(b.title, "id");
    }
    if (f.sort === "fidelity") {
      var fd = fidRank[fidelityKind(a)] - fidRank[fidelityKind(b)];
      return fd !== 0 ? fd : a.title.localeCompare(b.title, "id");
    }
    if (f.sort === "favorites") {
      var fv = (isFavorite(b.slug) ? 1 : 0) - (isFavorite(a.slug) ? 1 : 0);
      return fv !== 0 ? fv : a.title.localeCompare(b.title, "id");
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

function fidelityBadge(entry) {
  var kind = fidelityKind(entry);
  if (!kind) return "";
  if (kind === "partial") return "<span class=\"badge badge-fidelity-blocked\">Partial terhalang</span>";
  return "<span class=\"badge badge-fidelity\">1:1 · deviasi tercatat</span>";
}

/* Meta kartu dirampingkan: kategori teks, fidelitas ringkas, status di kanan.
   Badge lengkap tetap dipakai di halaman detail. */
function cardVerificationHtml(entry) {
  var v = VERIFICATION[entry.verification] || VERIFICATION.partial;
  return "<span class=\"card-verif card-verif-" + entry.verification + "\">" +
    "<span class=\"v-dot\"></span>" + escapeHtml(v.label) + "</span>";
}

function cardFidelityHtml(entry) {
  var kind = fidelityKind(entry);
  if (!kind) return "";
  if (kind === "partial") {
    return "<span class=\"card-fidelity card-fidelity-blocked\" title=\"Partial terhalang\">Partial</span>";
  }
  return "<span class=\"card-fidelity\" title=\"1:1 dengan deviasi tercatat\">1:1</span>";
}

function favButtonHtml(entry) {
  var fav = isFavorite(entry.slug);
  return "<button type=\"button\" class=\"fav-btn\" data-fav-slug=\"" + escapeHtml(entry.slug) +
    "\" aria-pressed=\"" + fav + "\" aria-label=\"" +
    (fav ? "Hapus " : "Tambah ") + escapeHtml(entry.title) + (fav ? " dari favorit" : " ke favorit") +
    "\" title=\"" + (fav ? "Hapus dari favorit" : "Tambah ke favorit") + "\">" +
    (fav ? "★" : "☆") + "</button>";
}

function cardHtml(entry) {
  var cat = CATEGORIES[entry.category];
  var q = state.filters.q;
  var cover = safeUrl(entry.demo_screenshot) || safeUrl(entry.example_path);
  var coverHtml = cover
    ? "<img src=\"" + escapeHtml(cover) + "\" alt=\"Screenshot demo " + escapeHtml(entry.title) + "\" loading=\"lazy\">"
    : "<span class=\"card-cover-fallback\" aria-hidden=\"true\">" + escapeHtml(entry.title.charAt(0) || "S") + "</span>";
  var tags = entry.tags.slice(0, 3).map(function (t) {
    return "<span class=\"tag\" title=\"" + escapeHtml(t) + "\">" + highlight(t, q) + "</span>";
  }).join("");
  if (entry.tags.length > 3) tags += "<span class=\"tag\">+" + (entry.tags.length - 3) + "</span>";
  var demo = safeUrl(entry.demo);

  return "<article class=\"card\" data-category=\"" + entry.category + "\">" +
    favButtonHtml(entry) +
    "<a class=\"card-main\" href=\"#/entry/" + encodeURIComponent(entry.slug) +
      "\" aria-label=\"Buka detail " + escapeHtml(entry.title) + "\">" +
      "<span class=\"card-cover\">" + coverHtml + "</span>" +
      "<span class=\"card-body\">" +
        "<span class=\"card-meta\">" +
          "<span class=\"card-cat\"><span class=\"dot\" style=\"background:" + cat.color + "\"></span>" +
            escapeHtml(cat.label) + "</span>" +
          cardFidelityHtml(entry) +
          (entry._local ? "<span class=\"badge badge-local\">Lokal</span>" : "") +
          cardVerificationHtml(entry) +
        "</span>" +
        "<h3 class=\"card-title\" title=\"" + escapeHtml(entry.title) + "\">" + highlight(entry.title, q) + "</h3>" +
        "<span class=\"card-desc\">" + highlight(entry.description_id || "Belum ada deskripsi.", q) + "</span>" +
        (tags ? "<span class=\"card-tags\">" + tags + "</span>" : "") +
      "</span>" +
    "</a>" +
    (demo
      ? "<a class=\"card-demo-btn\" href=\"" + escapeHtml(demo) + "\" target=\"_blank\" rel=\"noopener\" aria-label=\"Buka demo hidup " +
        escapeHtml(entry.title) + " di tab baru\">▶ Demo</a>"
      : "") +
    "<span class=\"card-foot\"><span class=\"slug\">" + escapeHtml(entry.slug) + "</span>" +
    "<span class=\"open-hint\">Detail →</span></span>" +
  "</article>";
}

function activeFilterSummary() {
  var f = state.filters, parts = [];
  if (f.q) parts.push("kata kunci “" + f.q + "”");
  if (f.cat) parts.push("kategori " + CATEGORIES[f.cat].label);
  if (f.tag) parts.push("tag " + f.tag);
  if (f.verif) parts.push("verifikasi " + (VERIFICATION[f.verif] ? VERIFICATION[f.verif].label : f.verif));
  if (f.fid) parts.push(f.fid === "partial" ? "partial terhalang" : "1:1 deviasi tercatat");
  if (f.fav) parts.push("favorit saja");
  return parts;
}

function renderGrid(resetLimit) {
  var grid = $("#cardGrid");
  var empty = $("#emptyState");
  grid.classList.toggle("list-view", state.viewMode === "list");
  if (!state.loaded) { renderSkeleton(); return; }
  if (state.loadError && !state.localEntries.length) {
    grid.innerHTML = "";
    empty.hidden = true;
    $("#loadMoreBtn").hidden = true;
    $("#resultCount").textContent = "";
    return;
  }
  if (resetLimit !== false) state.renderLimit = PAGE_SIZE;
  var list = filteredEntries();
  var shown = list.slice(0, state.renderLimit);
  grid.innerHTML = shown.map(cardHtml).join("");
  empty.hidden = list.length > 0;
  if (!list.length) {
    if (state.filters.fav && !Object.keys(state.favorites).length) {
      $("#emptyTitle").textContent = "Belum ada favorit";
      $("#emptyText").textContent = "Tekan bintang ☆ di pojok kartu mana pun untuk menyimpannya di sini. Favorit tersimpan di peramban ini.";
    } else {
      $("#emptyTitle").textContent = "Tidak ada entri yang cocok";
      $("#emptyText").textContent = "Filter aktif: " + (activeFilterSummary().join(", ") || "tidak ada") +
        ". Coba longgarkan kata kunci atau atur ulang filter.";
    }
  }
  var parts = activeFilterSummary();
  $("#resultCount").innerHTML = "Menampilkan <strong>" + shown.length + "</strong> dari <strong>" +
    list.length + "</strong> entri cocok (" + allEntries().length + " total)" +
    (parts.length ? " · filter: " + escapeHtml(parts.join(", ")) : "") + ".";
  var more = $("#loadMoreBtn");
  more.hidden = shown.length >= list.length;
  if (!more.hidden) {
    more.textContent = "Tampilkan lebih banyak (" + (list.length - shown.length) + " lagi)";
  }
}

function renderState() {
  var box = $("#stateBox");
  if (!state.loaded || !state.loadError) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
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
}

function renderAll() {
  if (window.renderLanding) window.renderLanding();
  renderStats();
  renderCategoryChips();
  renderFidelityChips();
  renderTagSelect();
  renderState();
  renderRecent();
  renderGrid(false);
}

/* ---------------- detail ---------------- */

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

function relatedEntries(entry) {
  return allEntries().filter(function (e) {
    return e.slug !== entry.slug && e.category === entry.category;
  }).sort(function (a, b) {
    var shared = function (e) {
      return e.tags.filter(function (t) { return entry.tags.indexOf(t) >= 0; }).length;
    };
    return shared(b) - shared(a) || a.title.localeCompare(b.title, "id");
  }).slice(0, 4);
}


/* Embed sumber asli di dasar detail: iframe sandbox untuk situs yang
   mengizinkan framing, embed resmi X, kartu kaya untuk GitHub/gated/
   histori lokal. Tidak membypass gerbang apa pun. */
function sourceEmbedHtml(entry) {
  var source = safeUrl(entry.resolved_url || entry.source_url);
  var shot = "docs/screenshots/audit-1-1/" + entry.slug + "-sumber.png";
  var fallbackShot = safeUrl(entry.demo_screenshot) || safeUrl(entry.example_path) || "";
  var img = "<img src=\"" + escapeHtml(shot) + "\" alt=\"Tampilan sumber asli " +
    escapeHtml(entry.title) + "\" loading=\"lazy\" onerror=\"this.onerror=null;this.src='" +
    escapeHtml(fallbackShot) + "'\">";
  var head = "<section class=\"source-embed\" aria-label=\"Sumber asli\">" +
    "<div class=\"source-embed-head\"><div><p class=\"source-embed-eyebrow\">Di paling bawah · atribusi penulis asli</p>" +
    "<h2>Sumber asli</h2></div>" +
    (source ? "<a class=\"btn btn-primary\" href=\"" + escapeHtml(source) +
      "\" target=\"_blank\" rel=\"noopener noreferrer\">Buka sumber asli ↗</a>" : "") +
    "</div>";
  if (!source) {
    return head + "<div class=\"source-card\">" + img +
      "<div><h3>Artefak histori Maringai</h3><p>Entri ini berasal dari karya/artefak lokal Maringai, " +
      "bukan situs publik, jadi tidak ada embed eksternal. Tampilan di samping adalah screenshot demo/artefaknya; " +
      "bahan dan lisensi tercatat di dossier riset.</p></div></div></section>";
  }
  var host = "";
  try { host = new URL(source).hostname.replace(/^www\./, ""); } catch (e) {}
  var xId = (source.match(/x\.com\/[^/]+\/status\/(\d+)/) || [])[1];
  if (xId) {
    return head + "<div class=\"source-frame-wrap source-frame-x\">" +
      "<iframe src=\"https://platform.twitter.com/embed/Tweet.html?id=" + xId +
      "&theme=light\" title=\"Embed resmi X: " + escapeHtml(entry.title) +
      "\" loading=\"lazy\" sandbox=\"allow-scripts allow-same-origin allow-popups\" " +
      "referrerpolicy=\"no-referrer\"></iframe></div>" +
      "<p class=\"source-note\">Embed resmi X dari penulis aslinya. Bila kosong karena jaringan/privasi, " +
      "pakai tombol Buka sumber asli.</p></section>";
  }
  var gated = ["github.com","design.recordmee.com","3d.site.recordmee.com",
    "skill.lounchpad.com","maxxkit.maxxkit.workers.dev","demonugckit.netlify.app",
    "simonecanc.com","fernstyle.pages.dev","linusscales.com"];
  if (gated.indexOf(host) >= 0) {
    return head + "<div class=\"source-card\">" + img +
      "<div><h3>" + escapeHtml(host) + "</h3><p>" + escapeHtml(entry.description_id || "") + "</p>" +
      "<p class=\"source-note\">Situs ini menolak framing (X-Frame-Options/CSP) atau berada di balik " +
      "gerbang, jadi ditampilkan sebagai kartu tautan dengan screenshot sumber dari audit. " +
      "Lisensi: " + escapeHtml(entry.license || "tidak diketahui") + ".</p>" +
      "<a class=\"btn\" href=\"" + escapeHtml(source) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" +
      "Kunjungi " + escapeHtml(host) + " ↗</a></div></div></section>";
  }
  return head + "<div class=\"source-frame-wrap\">" +
    "<iframe src=\"" + escapeHtml(source) + "\" title=\"Sumber asli: " +
    escapeHtml(entry.title) + "\" loading=\"lazy\" sandbox=\"allow-scripts allow-popups\" " +
    "referrerpolicy=\"no-referrer\"></iframe></div>" +
    "<p class=\"source-note\">Embed langsung " + escapeHtml(host) +
    " dalam iframe sandbox lazy-load. Bila situs menolak framing sehingga bingkai kosong, " +
    "pakai tombol Buka sumber asli.</p></section>";
}

function detailHtml(entry) {
  var cat = CATEGORIES[entry.category];
  var source = safeUrl(entry.resolved_url || entry.source_url);
  var skill = safeUrl(entry.skill_path);
  var example = safeUrl(entry.example_path);
  var demo = safeUrl(entry.demo);
  var demoShot = safeUrl(entry.demo_screenshot);
  var entries = allEntries();
  var idx = entries.indexOf(entry);
  var prev = idx > 0 ? entries[idx - 1] : null;
  var next = idx >= 0 && idx < entries.length - 1 ? entries[idx + 1] : null;
  var fav = isFavorite(entry.slug);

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
  if (entry.research) {
    meta.push(["Dossier riset", "<a href=\"" + escapeHtml(safeUrl(entry.research)) +
      "\" target=\"_blank\" rel=\"noopener\">" + escapeHtml(entry.research) + "</a>"]);
  }

  var flow = entry.flow.length
    ? "<section class=\"detail-section\"><h2>Alur kerja</h2><ol class=\"flow-list\">" +
      entry.flow.map(function (step) { return "<li>" + escapeHtml(step) + "</li>"; }).join("") +
      "</ol></section>"
    : "<section class=\"detail-section\"><h2>Alur kerja</h2><p>Belum dicatat untuk entri ini.</p></section>";

  var io = (entry.inputs.length || entry.outputs.length)
    ? "<section class=\"detail-section\"><h2>Input &amp; output</h2><div class=\"io-grid\">" +
      "<div class=\"io-box\"><h3>Input</h3>" +
        (entry.inputs.length
          ? "<ul>" + entry.inputs.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") + "</ul>"
          : "<p>Belum dicatat.</p>") +
      "</div><div class=\"io-box\"><h3>Output</h3>" +
        (entry.outputs.length
          ? "<ul>" + entry.outputs.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") + "</ul>"
          : "<p>Belum dicatat.</p>") +
      "</div></div></section>"
    : "";

  var stickyCol =
    (demo
      ? "<section class=\"demo-section\"><h2>Demo hidup</h2>" +
        "<p class=\"demo-note\">" + escapeHtml(entry.fidelity
          ? "Status fidelitas: " + entry.fidelity + ". Bahan dan deviasi tercatat di dossier riset."
          : "Demo ini belum melewati deep dive 1:1.") + "</p>" +
        "<div class=\"demo-frame-wrap\"><iframe class=\"demo-frame\" src=\"" + escapeHtml(demo) +
        "\" title=\"Demo hidup " + escapeHtml(entry.title) +
        "\" loading=\"lazy\" sandbox=\"allow-scripts\"></iframe></div>" +
        "<div class=\"demo-actions\"><a class=\"btn btn-primary\" href=\"" + escapeHtml(demo) +
        "\" target=\"_blank\" rel=\"noopener\">Buka demo layar penuh ↗</a>" +
        (demoShot
          ? "<a class=\"btn\" href=\"" + escapeHtml(demoShot) + "\" target=\"_blank\" rel=\"noopener\">Screenshot demo</a>"
          : "") +
        "</div></section>"
      : "") +
    (entry.example_video
      ? "<section class=\"detail-section\"><h2>Video contoh</h2>" +
        "<video class=\"example-video\" controls preload=\"metadata\" src=\"" +
        escapeHtml(safeUrl(entry.example_video)) + "\"></video></section>"
      : "") +
    (!demo && demoShot
      ? "<section class=\"detail-section\"><h2>Screenshot demo</h2>" +
        "<figure class=\"detail-figure\"><img src=\"" + escapeHtml(demoShot) +
        "\" alt=\"Screenshot demo " + escapeHtml(entry.title) + "\" loading=\"lazy\">" +
        "<figcaption>" + escapeHtml(entry.demo_screenshot) + "</figcaption></figure></section>"
      : "") +
    (entry.comparison
      ? "<section class=\"detail-section\"><h2>Perbandingan sumber vs hasil</h2>" +
        "<figure class=\"detail-figure\"><img src=\"" + escapeHtml(safeUrl(entry.comparison)) +
        "\" alt=\"Perbandingan sumber dan hasil " + escapeHtml(entry.title) +
        "\" loading=\"lazy\"></figure></section>"
      : "") +
    "<section class=\"detail-section\"><h2>Contoh visual</h2>" +
      "<figure class=\"detail-figure\">" +
      (example
        ? "<img src=\"" + escapeHtml(example) + "\" alt=\"Contoh visual besar " + escapeHtml(entry.title) + "\" loading=\"lazy\">"
        : "<div class=\"figure-fallback\">Belum ada contoh visual untuk entri ini.</div>") +
      "<figcaption>" + escapeHtml(entry.example_path || "example.svg belum tersedia") + "</figcaption></figure></section>";

  var ringkasan =
    (entry.example_use
      ? "<section class=\"detail-section\"><h2>Contoh penggunaan</h2>" +
        "<p class=\"example-use\">" + escapeHtml(entry.example_use) + "</p></section>"
      : "") +
    io +
    listSection("Jebakan & catatan", entry.pitfalls, "pitfall-list");

  var bahan = entry.materials.length
    ? "<section class=\"detail-section\"><h2>Bahan asli yang dipakai penulis</h2><ul>" +
      entry.materials.map(function (m) { return "<li>" + escapeHtml(m) + "</li>"; }).join("") +
      "</ul>" + (entry.research
        ? "<p><a href=\"" + escapeHtml(safeUrl(entry.research)) +
          "\" target=\"_blank\" rel=\"noopener\">Dossier riset lengkap ↗</a></p>"
        : "") + "</section>"
    : "<section class=\"detail-section\"><h2>Bahan asli</h2><p>Belum dicatat untuk entri ini.</p></section>";

  var skillTab =
    "<section class=\"detail-section\"><h2>Prompt siap tempel</h2>" +
      "<div class=\"prompt-preview\">" + escapeHtml(promptFor(entry)) + "</div>" +
      "<div class=\"demo-actions\">" +
        "<button type=\"button\" class=\"btn btn-primary\" data-action=\"copy-prompt\">Copy Prompt Pakai</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"copy-skill\">Copy Skill</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"download-skill\">Download SKILL.md</button>" +
      "</div></section>" +
    "<section class=\"detail-section\"><h2>Metadata</h2><dl class=\"detail-meta-grid\">" +
      meta.map(function (pair) {
        return "<div><dt>" + escapeHtml(pair[0]) + "</dt><dd>" + pair[1] + "</dd></div>";
      }).join("") +
    "</dl></section>";

  var tabs = [
    { id: "ringkasan", label: "Ringkasan", html: ringkasan },
    { id: "flow", label: "Flow", html: flow },
    { id: "bahan", label: "Bahan", html: bahan },
    { id: "skill", label: "Skill & metadata", html: skillTab }
  ];

  var related = relatedEntries(entry);
  var relatedHtml = related.length
    ? "<section class=\"related\" aria-label=\"Entri terkait\"><h2>Terkait · " +
      escapeHtml(cat.label) + "</h2><div class=\"related-grid\">" +
      related.map(cardHtml).join("") + "</div></section>"
    : "";

  return "<article class=\"detail\" data-category=\"" + entry.category + "\">" +
    "<nav class=\"breadcrumb\" aria-label=\"Breadcrumb\">" +
      "<a href=\"" + listHash() + "\">Katalog</a><span class=\"crumb-sep\" aria-hidden=\"true\">/</span>" +
      "<a href=\"#/katalog?cat=" + entry.category + "\">" + escapeHtml(cat.label) + "</a>" +
      "<span class=\"crumb-sep\" aria-hidden=\"true\">/</span>" +
      "<span aria-current=\"page\">" + escapeHtml(entry.title) + "</span></nav>" +
    "<header class=\"detail-head\">" +
      "<div class=\"card-meta\">" +
        "<span class=\"badge\">" + escapeHtml(cat.label) + "</span>" +
        verificationBadge(entry) + fidelityBadge(entry) +
        (entry._local ? "<span class=\"badge badge-local\">Lokal</span>" : "") +
        entry.tags.map(function (t) { return "<span class=\"tag\">" + escapeHtml(t) + "</span>"; }).join("") +
      "</div>" +
      "<h1 class=\"detail-title\">" + escapeHtml(entry.title) + "</h1>" +
      "<p class=\"detail-desc\">" + escapeHtml(entry.description_id || "Belum ada deskripsi untuk entri ini.") + "</p>" +
      "<div class=\"detail-actions\">" +
        "<button type=\"button\" class=\"btn btn-primary\" data-action=\"copy-skill\">Copy Skill</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"download-skill\">Download SKILL.md</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"copy-prompt\">Copy Prompt Pakai</button>" +
        "<button type=\"button\" class=\"btn\" data-action=\"toggle-fav\" aria-pressed=\"" + fav + "\">" +
          (fav ? "★ Favorit" : "☆ Favoritkan") + "</button>" +
        (demo ? "<a class=\"btn\" href=\"" + escapeHtml(demo) + "\" target=\"_blank\" rel=\"noopener\">▶ Demo hidup</a>" : "") +
        (source ? "<a class=\"btn\" href=\"" + escapeHtml(source) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Buka Sumber ↗</a>" : "") +
        (entry._local ? "<button type=\"button\" class=\"btn btn-danger\" data-action=\"delete-local\">Hapus entri lokal</button>" : "") +
      "</div>" +
    "</header>" +
    "<div class=\"detail-layout\">" +
      "<div class=\"detail-sticky\">" + stickyCol + "</div>" +
      "<div>" +
        "<div class=\"tabs\" role=\"tablist\" aria-label=\"Bagian detail\">" +
          tabs.map(function (t, i) {
            return "<button type=\"button\" class=\"tab-btn\" role=\"tab\" id=\"tab-" + t.id +
              "\" aria-controls=\"panel-" + t.id + "\" aria-selected=\"" + (i === 0) +
              "\" data-tab=\"" + t.id + "\">" + escapeHtml(t.label) + "</button>";
          }).join("") +
        "</div>" +
        tabs.map(function (t, i) {
          return "<div class=\"tab-panel\" role=\"tabpanel\" id=\"panel-" + t.id +
            "\" aria-labelledby=\"tab-" + t.id + "\"" + (i === 0 ? "" : " hidden") + ">" +
            t.html + "</div>";
        }).join("") +
      "</div>" +
    "</div>" +
    ((prev || next)
      ? "<nav class=\"prev-next\" aria-label=\"Entri sebelum dan sesudah\">" +
        (prev
          ? "<a href=\"#/entry/" + encodeURIComponent(prev.slug) + "\"><span class=\"pn-label\">← Sebelumnya</span>" +
            "<span class=\"pn-title\">" + escapeHtml(prev.title) + "</span></a>"
          : "<span></span>") +
        (next
          ? "<a class=\"pn-next\" href=\"#/entry/" + encodeURIComponent(next.slug) + "\"><span class=\"pn-label\">Sesudahnya →</span>" +
            "<span class=\"pn-title\">" + escapeHtml(next.title) + "</span></a>"
          : "<span></span>") +
        "</nav>"
      : "") +
    relatedHtml +
    sourceEmbedHtml(entry) +
  "</article>";
}

function renderDetail(entry, keepScroll) {
  if (!entry) return;
  var y = window.scrollY;
  $("#detailView").innerHTML = detailHtml(entry);
  document.title = entry.title + " · Crawler Skill Library — Maringai";
  if (keepScroll) window.scrollTo(0, y);
}

/* ---------------- routing hash ---------------- */

function listHash() {
  var f = state.filters;
  var params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.cat) params.set("cat", f.cat);
  if (f.tag) params.set("tag", f.tag);
  if (f.verif) params.set("verif", f.verif);
  if (f.fid) params.set("fid", f.fid);
  if (f.fav) params.set("fav", "1");
  if (f.sort && f.sort !== "verified") params.set("sort", f.sort);
  if (state.viewMode === "list") params.set("view", "list");
  var qs = params.toString();
  return "#/katalog" + (qs ? "?" + qs : "");
}

function syncFilterHash() {
  if (state.route.view !== "list") return;
  var hash = listHash();
  if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
}

function parseRoute() {
  var hash = window.location.hash || "#/";
  var detailMatch = hash.match(/^#\/entry\/(.+)$/);
  if (detailMatch) return { view: "detail", slug: decodeURIComponent(detailMatch[1]) };
  if (hash === "" || hash === "#" || hash === "#/" || hash === "#/landing") {
    return { view: "landing", slug: null };
  }
  var isCatalog = hash.indexOf("#/katalog") === 0;
  var isLegacy = hash.indexOf("#/?") === 0;
  if (!isCatalog && !isLegacy) return { view: "landing", slug: null };
  var qIndex = hash.indexOf("?");
  var params = new URLSearchParams(qIndex >= 0 ? hash.slice(qIndex + 1) : "");
  state.filters.q = params.get("q") || "";
  state.filters.cat = CATEGORIES[params.get("cat")] ? params.get("cat") : "";
  state.filters.tag = params.get("tag") || "";
  var verif = params.get("verif") || "";
  state.filters.verif = ["verified", "partial", "unreachable", "local"].indexOf(verif) >= 0 ? verif : "";
  var fid = params.get("fid") || "";
  state.filters.fid = ["deviasi", "partial"].indexOf(fid) >= 0 ? fid : "";
  state.filters.fav = params.get("fav") === "1";
  var sort = params.get("sort") || "verified";
  state.filters.sort = ["verified", "title", "category", "fidelity", "favorites"].indexOf(sort) >= 0 ? sort : "verified";
  if (params.get("view") === "list" || params.get("view") === "grid") {
    state.viewMode = params.get("view");
  }
  if (isLegacy) {
    /* Hash filter lama tetap berfungsi: alihkan ke rute katalog baru. */
    window.history.replaceState(null, "", listHash());
  }
  return { view: "list", slug: null };
}

function syncControls() {
  $("#searchInput").value = state.filters.q;
  $("#verificationSelect").value = state.filters.verif;
  $("#sortSelect").value = state.filters.sort;
  $("#viewGridBtn").setAttribute("aria-pressed", state.viewMode === "grid" ? "true" : "false");
  $("#viewListBtn").setAttribute("aria-pressed", state.viewMode === "list" ? "true" : "false");
  renderCategoryChips();
  renderFidelityChips();
  renderTagSelect();
}

function applyRoute() {
  var previous = state.route;
  state.route = parseRoute();
  var landingView = $("#landingView");
  var masthead = $("#catalogMasthead");
  var main = $("#katalog");
  var colophon = $("#catalogColophon");
  var listView = $("#listView");
  var detailView = $("#detailView");
  var view = state.route.view;

  document.body.classList.toggle("detail-mode", view === "detail");
  document.body.classList.toggle("landing-mode", view === "landing");
  document.body.classList.toggle("catalog-mode", view === "list");

  landingView.hidden = view !== "landing";
  masthead.hidden = view === "landing";
  main.hidden = view === "landing";
  colophon.hidden = view === "landing";

  if (view === "landing") {
    if (window.renderLanding) window.renderLanding();
    listView.hidden = true;
    detailView.hidden = true;
    detailView.innerHTML = "";
    document.title = "Crawler Skill Library — Maringai";
    if (previous.view !== "landing") window.scrollTo(0, 0);
    return;
  }

  if (view === "detail") {
    var entry = findEntry(state.route.slug);
    if (!entry) {
      if (!state.loaded) return;
      detailView.innerHTML =
        "<div class=\"empty-state\"><p class=\"empty-mark\" aria-hidden=\"true\">∅</p>" +
        "<h2>Entri tidak ditemukan</h2>" +
        "<p>Slug <code>" + escapeHtml(state.route.slug) + "</code> tidak ada di katalog maupun entri lokal.</p>" +
        "<a class=\"btn\" href=\"#/katalog\">Kembali ke katalog</a></div>";
      listView.hidden = true;
      detailView.hidden = false;
      document.title = "Tidak ditemukan · Crawler Skill Library — Maringai";
      window.scrollTo(0, 0);
      return;
    }
    if (previous.view === "list") state.listScrollY = window.scrollY;
    pushRecent(entry.slug);
    renderDetail(entry, false);
    listView.hidden = true;
    detailView.hidden = false;
    window.scrollTo(0, 0);
    return;
  }

  syncControls();
  if (state.loaded) renderAll();
  detailView.hidden = true;
  detailView.innerHTML = "";
  listView.hidden = false;
  document.title = "Katalog · Crawler Skill Library — Maringai";
  if (previous.view === "detail" && state.listScrollY > 0) {
    var y = state.listScrollY;
    window.requestAnimationFrame(function () { window.scrollTo(0, y); });
  } else if (previous.view === "landing") {
    window.scrollTo(0, 0);
  }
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
    ? "Halaman dibuka lewat file:// sehingga fetch diblokir peramban. Jalankan python3 -m http.server dari folder repo, atau buka tautan berkas skill di tab Skill & metadata."
    : "Pastikan berkasnya ada dan halaman dijalankan lewat server lokal (python3 -m http.server). Tautan berkas skill tetap tersedia di tab Skill & metadata.";
  return "Gagal mengambil SKILL.md: " + (err.message || err) + ". " + hint;
}

function handleDetailAction(action, entry, button) {
  if (action === "copy-prompt") {
    copyText(promptFor(entry), "Prompt pakai tersalin. Tempel ke agenmu.");
    return;
  }
  if (action === "toggle-fav") { toggleFavorite(entry.slug); return; }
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

var lastFocused = null;
function openForm() {
  lastFocused = document.activeElement;
  $("#formBackdrop").hidden = false;
  $("#formError").hidden = true;
  var first = $("#entryForm").querySelector("input[name=title]");
  if (first) first.focus();
}
function closeForm() {
  $("#formBackdrop").hidden = true;
  if (lastFocused && lastFocused.focus) lastFocused.focus();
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
    skill_path: "",
    example_path: ""
  }, true);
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
    if (!Array.isArray(entries)) throw new Error("field \"entries\" harus berupa array");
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

/* ---------------- command palette ---------------- */

var palette = { items: [], active: 0, open: false };

function paletteActions() {
  return [
    { kind: "action", id: "add", glyph: "+", title: "Tambah entri", sub: "Simpan hasil crawler baru ke katalog lokal" },
    { kind: "action", id: "fav", glyph: "★", title: "Lihat favorit", sub: "Filter katalog ke entri berbintang" },
    { kind: "action", id: "theme", glyph: "☾", title: "Ganti tema terang/gelap", sub: "Pilihan tersimpan di peramban ini" },
    { kind: "action", id: "export", glyph: "↓", title: "Export JSON entri lokal", sub: "Unduh entri lokal sebagai berkas JSON" },
    { kind: "action", id: "reset", glyph: "↺", title: "Atur ulang semua filter", sub: "Kembali ke katalog penuh" }
  ];
}

function paletteResults(query) {
  var q = query.trim().toLowerCase();
  var groups = [];
  var entries = allEntries();
  var matched = entries.filter(function (e) {
    if (!q) return isFavorite(e.slug) || state.recent.indexOf(e.slug) >= 0;
    var hay = (e.title + " " + e.description_id + " " + e.tags.join(" ") + " " + e.slug + " " +
      CATEGORIES[e.category].label).toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  });
  matched.sort(function (a, b) {
    var score = function (e) {
      var s = 0;
      if (q && e.title.toLowerCase().indexOf(q) === 0) s -= 4;
      else if (q && e.title.toLowerCase().indexOf(q) >= 0) s -= 2;
      if (isFavorite(e.slug)) s -= 1;
      return s;
    };
    return score(a) - score(b) || a.title.localeCompare(b.title, "id");
  });
  if (matched.length) {
    groups.push({
      label: q ? "Entri" : "Favorit & baru dilihat",
      items: matched.slice(0, 9).map(function (e) {
        return { kind: "entry", slug: e.slug, entry: e,
          title: e.title,
          sub: CATEGORIES[e.category].label + " · " + e.slug +
            (e.fidelity ? " · " + e.fidelity : "") };
      })
    });
  }
  var cats = CATEGORY_ORDER.filter(function (cat) {
    return !q || CATEGORIES[cat].label.toLowerCase().indexOf(q) >= 0 || cat.indexOf(q) >= 0;
  }).map(function (cat) {
    var n = entries.filter(function (e) { return e.category === cat; }).length;
    return { kind: "category", cat: cat, glyph: "●",
      title: "Kategori: " + CATEGORIES[cat].label, sub: n + " entri" };
  });
  if (cats.length && q) groups.push({ label: "Kategori", items: cats });
  var actions = paletteActions().filter(function (a) {
    return !q || (a.title + " " + a.sub).toLowerCase().indexOf(q) >= 0;
  });
  if (actions.length) groups.push({ label: "Aksi", items: actions });
  return groups;
}

function renderPalette() {
  var query = $("#paletteInput").value;
  var groups = paletteResults(query);
  palette.items = [];
  var html = "";
  groups.forEach(function (group) {
    html += "<div class=\"palette-group-label\">" + escapeHtml(group.label) + "</div>";
    group.items.forEach(function (item) {
      var index = palette.items.length;
      palette.items.push(item);
      var cover = item.entry ? (safeUrl(item.entry.demo_screenshot) || safeUrl(item.entry.example_path)) : "";
      html += "<button type=\"button\" class=\"palette-item\" role=\"option\" id=\"palette-item-" + index +
        "\" data-index=\"" + index + "\" aria-selected=\"" + (index === palette.active) + "\">" +
        (cover
          ? "<img src=\"" + escapeHtml(cover) + "\" alt=\"\" loading=\"lazy\">"
          : "<span class=\"pi-glyph\" aria-hidden=\"true\">" + escapeHtml(item.glyph || "◆") + "</span>") +
        "<span class=\"pi-main\"><span class=\"pi-title\">" + highlight(item.title, query) + "</span>" +
        "<span class=\"pi-sub\">" + escapeHtml(item.sub) + "</span></span>" +
        (item.entry && isFavorite(item.entry.slug) ? "<span aria-hidden=\"true\">★</span>" : "") +
        "</button>";
    });
  });
  if (!palette.items.length) {
    html = "<p class=\"palette-empty\">Tidak ada hasil untuk “" + escapeHtml(query) +
      "”. Coba kata lain, atau tekan Esc lalu pakai filter katalog.</p>";
  }
  if (palette.active >= palette.items.length) palette.active = Math.max(0, palette.items.length - 1);
  $("#paletteResults").innerHTML = html;
  updatePaletteActive(false);
}

function updatePaletteActive(scroll) {
  var items = $("#paletteResults").querySelectorAll(".palette-item");
  items.forEach(function (el, i) {
    el.setAttribute("aria-selected", i === palette.active ? "true" : "false");
    if (i === palette.active && scroll) el.scrollIntoView({ block: "nearest" });
  });
  $("#paletteInput").setAttribute("aria-activedescendant",
    palette.items.length ? "palette-item-" + palette.active : "");
}

function openPalette() {
  lastFocused = document.activeElement;
  palette.open = true;
  palette.active = 0;
  $("#paletteBackdrop").hidden = false;
  var input = $("#paletteInput");
  input.value = "";
  renderPalette();
  input.focus();
}
function closePalette() {
  palette.open = false;
  $("#paletteBackdrop").hidden = true;
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function runPaletteItem(item) {
  if (!item) return;
  closePalette();
  if (item.kind === "entry") {
    window.location.hash = "#/entry/" + encodeURIComponent(item.slug);
  } else if (item.kind === "category") {
    state.filters.cat = item.cat;
    window.location.hash = listHash();
    if (state.route.view === "list") { syncControls(); renderAll(); syncFilterHash(); }
  } else if (item.id === "add") {
    openForm();
  } else if (item.id === "fav") {
    state.filters.fav = true;
    window.location.hash = listHash();
    if (state.route.view === "list") { syncControls(); renderAll(); syncFilterHash(); }
  } else if (item.id === "theme") {
    toggleTheme();
  } else if (item.id === "export") {
    exportLocal();
  } else if (item.id === "reset") {
    resetFilters();
    if (state.route.view !== "list") window.location.hash = "#/katalog";
  }
}

/* ---------------- peristiwa ---------------- */

function resetFilters() {
  state.filters = { q: "", cat: "", tag: "", verif: "", fid: "", fav: false, sort: "verified" };
  syncControls();
  renderAll();
  syncFilterHash();
}

function setViewMode(mode) {
  state.viewMode = mode;
  storageSet(VIEW_KEY, mode);
  syncControls();
  renderGrid(false);
  syncFilterHash();
}

function bindEvents() {
  var searchTimer = null;
  $("#searchInput").addEventListener("input", function (event) {
    window.clearTimeout(searchTimer);
    var value = event.target.value;
    searchTimer = window.setTimeout(function () {
      state.filters.q = value;
      renderGrid(true);
      syncFilterHash();
    }, 90);
  });

  $("#categoryChips").addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    state.filters.cat = chip.getAttribute("data-cat") || "";
    renderCategoryChips();
    renderGrid(true);
    syncFilterHash();
  });

  $("#fidelityChips").addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    if (chip.hasAttribute("data-fav")) state.filters.fav = !state.filters.fav;
    else state.filters.fid = chip.getAttribute("data-fid") || "";
    renderFidelityChips();
    renderGrid(true);
    syncFilterHash();
  });

  $("#tagSelect").addEventListener("change", function (event) {
    state.filters.tag = event.target.value;
    renderGrid(true);
    syncFilterHash();
  });
  $("#verificationSelect").addEventListener("change", function (event) {
    state.filters.verif = event.target.value;
    renderGrid(true);
    syncFilterHash();
  });
  $("#sortSelect").addEventListener("change", function (event) {
    state.filters.sort = event.target.value;
    renderGrid(true);
    syncFilterHash();
  });

  $("#viewGridBtn").addEventListener("click", function () { setViewMode("grid"); });
  $("#viewListBtn").addEventListener("click", function () { setViewMode("list"); });
  $("#resetFilterBtn").addEventListener("click", resetFilters);
  $("#emptyResetBtn").addEventListener("click", resetFilters);
  $("#clearRecentBtn").addEventListener("click", function () {
    state.recent = [];
    storageSet(RECENT_KEY, []);
    renderRecent();
    toast("Riwayat baru dilihat dibersihkan.");
  });

  $("#loadMoreBtn").addEventListener("click", function () {
    state.renderLimit += PAGE_SIZE;
    renderGrid(false);
  });
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (records) {
      if (!records[0].isIntersecting) return;
      if (state.route.view !== "list" || !state.loaded) return;
      var total = filteredEntries().length;
      if (state.renderLimit < total) {
        state.renderLimit += PAGE_SIZE;
        renderGrid(false);
      }
    }, { rootMargin: "600px" });
    observer.observe($("#scrollSentinel"));
  }

  /* Favorit di kartu mana pun (grid, terkait). */
  document.addEventListener("click", function (event) {
    var favBtn = event.target.closest("[data-fav-slug]");
    if (favBtn) {
      event.preventDefault();
      toggleFavorite(favBtn.getAttribute("data-fav-slug"));
    }
  });

  $("#themeToggle").addEventListener("click", toggleTheme);
  var navBtn = $("#navMenuBtn"), navPanel = $("#topbarMenu");
  if (navBtn && navPanel) {
    var setNav = function (open) {
      navPanel.classList.toggle("is-open", open);
      navBtn.setAttribute("aria-expanded", String(open));
      navBtn.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    };
    navBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setNav(!navPanel.classList.contains("is-open"));
    });
    navPanel.addEventListener("click", function () { setNav(false); });
    document.addEventListener("click", function (e) {
      if (!navPanel.contains(e.target)) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }
  $("#paletteTrigger").addEventListener("click", openPalette);
  $("#paletteBackdrop").addEventListener("click", function (event) {
    if (event.target === event.currentTarget) closePalette();
  });
  $("#paletteInput").addEventListener("input", function () {
    palette.active = 0;
    renderPalette();
  });
  $("#paletteResults").addEventListener("click", function (event) {
    var item = event.target.closest(".palette-item");
    if (item) runPaletteItem(palette.items[Number(item.getAttribute("data-index"))]);
  });
  $("#paletteResults").addEventListener("mousemove", function (event) {
    var item = event.target.closest(".palette-item");
    if (!item) return;
    var index = Number(item.getAttribute("data-index"));
    if (index !== palette.active) {
      palette.active = index;
      updatePaletteActive(false);
    }
  });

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

  /* Menu Kelola: tutup saat item dipilih, klik di luar, atau Esc. */
  var manageMenu = $("#manageMenu");
  if (manageMenu) {
    manageMenu.addEventListener("click", function (event) {
      if (event.target.closest(".manage-item")) manageMenu.open = false;
    });
    document.addEventListener("click", function (event) {
      if (manageMenu.open && !event.target.closest("#manageMenu")) manageMenu.open = false;
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && manageMenu.open) manageMenu.open = false;
    });
  }

  /* Tinggi toolbar sticky dipublikasikan ke CSS agar scroll-padding
     selalu pas: kartu/anchor tidak pernah tertutup toolbar. */
  var toolbar = $("#catalogToolbar");
  if (toolbar && "ResizeObserver" in window) {
    var syncToolbarHeight = function () {
      document.documentElement.style.setProperty(
        "--toolbar-h", Math.ceil(toolbar.getBoundingClientRect().height) + "px");
    };
    new ResizeObserver(syncToolbarHeight).observe(toolbar);
    syncToolbarHeight();
  }

  $("#detailView").addEventListener("click", function (event) {
    var tab = event.target.closest(".tab-btn");
    if (tab) {
      var id = tab.getAttribute("data-tab");
      $("#detailView").querySelectorAll(".tab-btn").forEach(function (b) {
        b.setAttribute("aria-selected", b === tab ? "true" : "false");
      });
      $("#detailView").querySelectorAll(".tab-panel").forEach(function (p) {
        p.hidden = p.id !== "panel-" + id;
      });
      return;
    }
    var button = event.target.closest("[data-action]");
    if (!button || state.route.view !== "detail") return;
    var entry = findEntry(state.route.slug);
    if (entry) handleDetailAction(button.getAttribute("data-action"), entry, button);
  });

  /* Cover yang gagal dimuat diganti inisial, bukan ikon rusak. */
  document.addEventListener("error", function (event) {
    var img = event.target;
    if (!img || img.tagName !== "IMG") return;
    if (img.closest(".card-cover")) {
      var title = (img.getAttribute("alt") || "S").replace(/^Screenshot demo\s+/, "");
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
    } else if (img.closest(".recent-card") || img.closest(".palette-item")) {
      img.remove();
    }
  }, true);

  var backTop = $("#backToTop");
  window.addEventListener("scroll", function () {
    backTop.hidden = window.scrollY < 700;
  }, { passive: true });
  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", function (event) {
    var target = event.target;
    var typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" || target.isContentEditable);

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (palette.open) closePalette();
      else openPalette();
      return;
    }
    if (palette.open) {
      if (event.key === "Escape") { event.preventDefault(); closePalette(); }
      else if (event.key === "ArrowDown") {
        event.preventDefault();
        palette.active = Math.min(palette.active + 1, palette.items.length - 1);
        updatePaletteActive(true);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        palette.active = Math.max(palette.active - 1, 0);
        updatePaletteActive(true);
      } else if (event.key === "Enter") {
        event.preventDefault();
        runPaletteItem(palette.items[palette.active]);
      }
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

/* API untuk landing page (assets/landing.js) */
window.CSL = {
  entries: allEntries,
  findEntry: findEntry,
  promptFor: promptFor,
  copyText: copyText,
  escapeHtml: escapeHtml,
  safeUrl: safeUrl,
  categories: CATEGORIES,
  categoryOrder: CATEGORY_ORDER,
  fidelityKind: fidelityKind,
  loaded: function () { return state.loaded; },
  loadError: function () { return state.loadError; }
};

/* ---------------- mulai ---------------- */

applyTheme(currentTheme(), false);
bindEvents();
applyRoute();
renderStats();
renderCategoryChips();
renderFidelityChips();
loadCatalog();
