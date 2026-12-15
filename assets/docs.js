/* Dokumentasi CSL: tema, drawer, sidebar collapsible, TOC scrollspy,
   breadcrumb + prev/next dinamis, copy code, search palette Ctrl+K. */
(function () {
  "use strict";
  var THEME_KEY = "crawler-skill-library.theme.v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Tema (kunci sama dengan situs utama) ---------- */
  var themeBtn = $("#themeToggle");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    if (themeBtn) themeBtn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
  }
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  /* ---------- Drawer mobile ---------- */
  var drawerBtn = $("#drawerBtn"), backdrop = $("#drawerBackdrop");
  function setDrawer(open) {
    document.body.classList.toggle("drawer-open", open);
    if (drawerBtn) {
      drawerBtn.setAttribute("aria-expanded", String(open));
      drawerBtn.setAttribute("aria-label", open ? "Tutup menu dokumentasi" : "Buka menu dokumentasi");
    }
  }
  if (drawerBtn) drawerBtn.addEventListener("click", function () {
    setDrawer(!document.body.classList.contains("drawer-open"));
  });
  if (backdrop) backdrop.addEventListener("click", function () { setDrawer(false); });
  $$("#sideNav a").forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });

  /* ---------- Sidebar grup collapsible ---------- */
  $$(".side-group").forEach(function (group) {
    var btn = $(".side-group-btn", group);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var closed = group.classList.toggle("closed");
      btn.setAttribute("aria-expanded", String(!closed));
    });
  });

  /* ---------- Anchor # pada heading ---------- */
  $$(".doc-section > h2, .doc-section h3[id]").forEach(function (h) {
    var id = h.id || (h.parentElement && h.parentElement.id);
    if (!id) return;
    var a = document.createElement("a");
    a.className = "heading-anchor";
    a.href = "#" + id;
    a.textContent = "#";
    a.setAttribute("aria-label", "Tautan ke bagian ini");
    h.appendChild(a);
  });

  /* ---------- Model bagian + TOC + scrollspy ---------- */
  var sections = $$(".doc-section").map(function (el) {
    return {
      el: el,
      id: el.id,
      group: el.getAttribute("data-group") || "",
      title: el.getAttribute("data-title") || el.id,
      heads: $$("h3[id]", el).map(function (h) {
        return { id: h.id, text: h.textContent.replace(/#$/, "").trim(), el: h };
      })
    };
  });
  var tocList = $("#tocList");
  var crumb = $("#breadcrumbCurrent");
  var prevCard = $("#prevCard"), nextCard = $("#nextCard");
  var prevTitle = $("#prevTitle"), nextTitle = $("#nextTitle");
  var sideLinks = $$("#sideNav a[data-section]");
  var activeSection = null, activeHeadId = null;

  function buildToc(section) {
    if (!tocList) return;
    tocList.innerHTML = "";
    var items = [{ id: section.id, text: section.title, lvl: 2 }].concat(
      section.heads.map(function (h) { return { id: h.id, text: h.text, lvl: 3 }; }));
    items.forEach(function (item) {
      var a = document.createElement("a");
      a.href = "#" + item.id;
      a.textContent = item.text;
      a.setAttribute("data-toc", item.id);
      if (item.lvl === 3) a.className = "lvl3";
      tocList.appendChild(a);
    });
  }
  function setPrevNext(idx) {
    var prev = sections[idx - 1], next = sections[idx + 1];
    if (prev) {
      prevCard.classList.remove("is-empty");
      prevCard.href = "#" + prev.id;
      prevTitle.textContent = prev.title;
    } else prevCard.classList.add("is-empty");
    if (next) {
      nextCard.classList.remove("is-empty");
      nextCard.href = "#" + next.id;
      nextTitle.textContent = next.title;
    } else nextCard.classList.add("is-empty");
  }
  function activate(section, headId) {
    if (section !== activeSection) {
      activeSection = section;
      buildToc(section);
      setPrevNext(sections.indexOf(section));
      if (crumb) crumb.textContent = section.title;
      sideLinks.forEach(function (a) {
        var on = a.getAttribute("data-section") === section.id;
        a.classList.toggle("active", on);
        if (on) {
          a.setAttribute("aria-current", "true");
          var group = a.closest(".side-group");
          if (group && group.classList.contains("closed")) {
            group.classList.remove("closed");
            var btn = $(".side-group-btn", group);
            if (btn) btn.setAttribute("aria-expanded", "true");
          }
        } else a.removeAttribute("aria-current");
      });
    }
    if (headId !== activeHeadId) {
      activeHeadId = headId;
      $$("#tocList a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("data-toc") === headId);
      });
    }
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var probe = window.scrollY + 140;
      var current = sections[0], headId = sections[0].id;
      sections.forEach(function (s) {
        if (s.el.offsetTop <= probe) { current = s; headId = s.id; }
        s.heads.forEach(function (h) {
          if (h.el.getBoundingClientRect().top + window.scrollY <= probe) {
            current = s; headId = h.id;
          }
        });
      });
      /* Di dasar halaman, bagian terakhir yang aktif. */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
        headId = current.heads.length ? current.heads[current.heads.length - 1].id : current.id;
      }
      activate(current, headId);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Reveal halus (hormati reduced-motion via CSS) ---------- */
  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    $$(".doc-section, .router .card, .stats").forEach(function (el) {
      el.classList.add("reveal"); io.observe(el);
    });
  }

  /* ---------- Copy code block ---------- */
  $$(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".codeblock");
      var pre = block && $("pre", block);
      if (!pre) return;
      var label = $("span", btn);
      var done = function () {
        btn.classList.add("copied");
        if (label) label.textContent = "Tersalin";
        setTimeout(function () {
          btn.classList.remove("copied");
          if (label) label.textContent = "Salin";
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.innerText).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = pre.innerText;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        ta.remove();
        done();
      }
    });
  });

  /* ---------- Search palette Ctrl+K ---------- */
  var ICON_DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/></svg>';
  var ICON_HASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 3 7 21M17 3l-2 18M4 8h17M3 16h17"/></svg>';
  var ICON_GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  var index = [];
  sections.forEach(function (s) {
    index.push({
      group: s.group, title: s.title, href: "#" + s.id, icon: ICON_DOC,
      sub: "Dokumentasi · " + s.group,
      text: (s.title + " " + s.group + " " + s.el.textContent).toLowerCase()
    });
    s.heads.forEach(function (h) {
      index.push({
        group: s.group, title: h.text, href: "#" + h.id, icon: ICON_HASH,
        sub: s.title,
        text: (h.text + " " + s.title + " " + s.group).toLowerCase()
      });
    });
  });
  [
    { title: "Buka katalog 127 skill", href: "./#/katalog", sub: "Aksi" },
    { title: "Upload skill komunitas", href: "upload.html", sub: "Aksi" },
    { title: "Halaman MCP & status server", href: "mcp.html", sub: "Aksi" },
    { title: "Status layanan", href: "status.html", sub: "Aksi" },
    { title: "Repo GitHub biezz-2", href: "https://github.com/biezz-2/crawler-skill-library", sub: "Aksi" }
  ].forEach(function (a) {
    index.push({ group: "Aksi", title: a.title, href: a.href, icon: ICON_GO,
      sub: a.sub, text: a.title.toLowerCase() });
  });

  var palBackdrop = $("#paletteBackdrop"), palInput = $("#paletteInput"),
      palResults = $("#paletteResults"), palTrigger = $("#searchTrigger");
  var palItems = [], palActive = 0, lastFocus = null;

  function esc(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function highlight(title, q) {
    if (!q) return esc(title);
    var i = title.toLowerCase().indexOf(q);
    if (i < 0) return esc(title);
    return esc(title.slice(0, i)) + "<mark>" + esc(title.slice(i, i + q.length)) +
      "</mark>" + esc(title.slice(i + q.length));
  }
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return index.slice(0, 9);
    var tokens = q.split(/\s+/);
    return index.map(function (item) {
      var score = 0;
      tokens.forEach(function (t) {
        if (item.title.toLowerCase().indexOf(t) === 0) score += 6;
        else if (item.title.toLowerCase().indexOf(t) >= 0) score += 4;
        else if (item.text.indexOf(t) >= 0) score += 1;
        else score -= 100;
      });
      return { item: item, score: score };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 12).map(function (r) { return r.item; });
  }
  function renderPalette() {
    var q = palInput.value.trim().toLowerCase();
    palItems = search(palInput.value);
    if (palActive >= palItems.length) palActive = Math.max(0, palItems.length - 1);
    if (!palItems.length) {
      palResults.innerHTML = '<div class="palette-empty">Tidak ada hasil untuk <b>' +
        esc(palInput.value.trim()) + '</b>.<br>Coba kata lain, misalnya “mcp”, “upload”, atau “lisensi”.</div>';
      palInput.setAttribute("aria-activedescendant", "");
      return;
    }
    var html = "", lastGroup = null;
    palItems.forEach(function (item, i) {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html += '<div class="palette-group-label">' + esc(item.group) + "</div>";
      }
      html += '<button type="button" class="palette-item' + (i === palActive ? " active" : "") +
        '" id="pal-item-' + i + '" role="option" aria-selected="' + (i === palActive) +
        '" data-index="' + i + '"><span class="pi-icon">' + item.icon + "</span>" +
        '<span class="pi-main"><span class="pi-title">' + highlight(item.title, q) +
        '</span><span class="pi-sub">' + esc(item.sub) + "</span></span>" +
        '<span class="pi-enter" aria-hidden="true">↵</span></button>';
    });
    palResults.innerHTML = html;
    palInput.setAttribute("aria-activedescendant", "pal-item-" + palActive);
    var activeEl = $("#pal-item-" + palActive, palResults);
    if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
  }
  function openPalette() {
    lastFocus = document.activeElement;
    palBackdrop.hidden = false;
    requestAnimationFrame(function () { palBackdrop.classList.add("open"); });
    palInput.value = "";
    palActive = 0;
    renderPalette();
    palInput.focus();
  }
  function closePalette() {
    palBackdrop.classList.remove("open");
    palBackdrop.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function goPalette(item) {
    if (!item) return;
    closePalette();
    if (item.href.charAt(0) === "#") {
      var target = document.getElementById(item.href.slice(1));
      history.pushState(null, "", item.href);
      if (target) target.scrollIntoView({ behavior:
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      onScroll();
    } else {
      window.location.href = item.href;
    }
  }
  if (palTrigger) palTrigger.addEventListener("click", openPalette);
  if (palBackdrop) {
    palBackdrop.addEventListener("click", function (e) {
      if (e.target === palBackdrop) closePalette();
    });
    palInput.addEventListener("input", function () { palActive = 0; renderPalette(); });
    palResults.addEventListener("click", function (e) {
      var btn = e.target.closest(".palette-item");
      if (btn) goPalette(palItems[Number(btn.getAttribute("data-index"))]);
    });
    palResults.addEventListener("mousemove", function (e) {
      var btn = e.target.closest(".palette-item");
      if (!btn) return;
      var i = Number(btn.getAttribute("data-index"));
      if (i !== palActive) { palActive = i; renderPalette(); }
    });
  }
  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palBackdrop.hidden) openPalette(); else closePalette();
      return;
    }
    if (!palBackdrop.hidden) {
      if (e.key === "Escape") { e.preventDefault(); closePalette(); }
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        palActive = Math.min(palActive + 1, palItems.length - 1); renderPalette();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        palActive = Math.max(palActive - 1, 0); renderPalette();
      } else if (e.key === "Enter") {
        e.preventDefault(); goPalette(palItems[palActive]);
      }
      return;
    }
    if (e.key === "Escape") setDrawer(false);
    if (e.key === "/" && !typing) { e.preventDefault(); openPalette(); }
  });
})();
