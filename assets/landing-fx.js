"use strict";
/* Landing FX: typography stretch per huruf mengikuti cursor, carousel kipas
   drag dengan momentum + snap spring, scroll reveal, parallax hero,
   magnetic button, count-up statistik, cursor glow, transisi rute.
   Semua gerak transform/opacity/font-variation; rAF hanya saat perlu. */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var cleanups = [];
  var rafIds = [];

  function on(el, ev, fn, opts) {
    el.addEventListener(ev, fn, opts);
    cleanups.push(function () { el.removeEventListener(ev, fn, opts); });
  }
  function raf(fn) { var id = requestAnimationFrame(fn); rafIds.push(id); return id; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function destroy() {
    cleanups.forEach(function (fn) { fn(); });
    cleanups = [];
    rafIds.forEach(function (id) { cancelAnimationFrame(id); });
    rafIds = [];
    if (window.Hero3D) window.Hero3D.destroy();
  }

  /* ---------- Typography stretch per huruf ---------- */
  function splitChars(el) {
    if (el.dataset.fxSplit) return Array.prototype.slice.call(el.querySelectorAll(".fx-ch"));
    el.dataset.fxSplit = "1";
    var chars = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (word) {
            if (!word) return;
            if (/^\s+$/.test(word)) {
              var sp = document.createElement("span");
              sp.className = "fx-ch"; sp.textContent = "\u00a0";
              frag.appendChild(sp); chars.push(sp); return;
            }
            var wrap = document.createElement("span");
            wrap.className = "fx-word";
            word.split("").forEach(function (ch) {
              var s = document.createElement("span");
              s.className = "fx-ch"; s.textContent = ch;
              wrap.appendChild(s); chars.push(s);
            });
            frag.appendChild(wrap);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== "BR") walk(child);
      });
    })(el);
    return chars;
  }

  function paintGradientOffsets(el) {
    var em = el.querySelector("em");
    if (!em) return;
    var w = em.offsetWidth;
    em.querySelectorAll(".fx-word").forEach(function (word) {
      word.style.setProperty("--fx-bgw", w + "px");
      word.style.setProperty("--fx-bgo", word.offsetLeft - em.offsetLeft);
    });
  }

  function stretchify(el, strength) {
    var chars = splitChars(el);
    if (!chars.length) return;
    paintGradientOffsets(el);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { paintGradientOffsets(el); });
    }
    if (reduced || !finePointer) return;
    var state = chars.map(function () { return { wd: 100, wg: 780, twd: 100, twg: 780 }; });
    var running = false, inside = false, mx = -9999, my = -9999;

    function frame() {
      var moving = false;
      chars.forEach(function (c, i) {
        var s = state[i];
        s.wd = lerp(s.wd, s.twd, 0.16);
        s.wg = lerp(s.wg, s.twg, 0.16);
        if (Math.abs(s.wd - s.twd) > 0.05 || Math.abs(s.wg - s.twg) > 0.5) moving = true;
        c.style.setProperty("--fx-wd", s.wd.toFixed(2));
        c.style.setProperty("--fx-wg", Math.round(s.wg));
      });
      paintGradientOffsets(el);
      if (moving || inside) raf(frame);
      else running = false;
    }
    function kick() { if (!running) { running = true; raf(frame); } }
    function targets() {
      var radius = Math.max(120, el.offsetWidth * 0.22);
      chars.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var dx = (r.left + r.width / 2) - mx;
        var dy = (r.top + r.height / 2) - my;
        var d = Math.sqrt(dx * dx + dy * dy * 2.2);
        var t = inside ? clamp(1 - d / radius, 0, 1) : 0;
        t = t * t * (3 - 2 * t);
        state[i].twd = 100 + 25 * strength * t;
        state[i].twg = 780 + 120 * t;
      });
    }
    on(el, "pointermove", function (e) { mx = e.clientX; my = e.clientY; inside = true; targets(); kick(); });
    on(el, "pointerleave", function () { inside = false; targets(); kick(); });
    on(window, "resize", function () { paintGradientOffsets(el); });
  }

  /* ---------- Carousel kipas drag ---------- */
  function carousel(root) {
    var view = root.querySelector(".lp-carousel");
    if (!view) return;
    var cards = Array.prototype.slice.call(view.querySelectorAll(".lp-car-card"));
    var dots = Array.prototype.slice.call(root.querySelectorAll(".lp-car-dot"));
    var count = root.querySelector(".lp-car-count");
    var n = cards.length;
    if (!n) return;
    var pos = Math.floor(n / 2), target = pos, vel = 0;
    var dragging = false, moved = 0, startX = 0, startPos = pos, lastX = 0;
    var samples = [], animating = false, visible = true;

    function spacing() {
      var w = cards[0].offsetWidth;
      return Math.max(120, w * 0.62);
    }
    function rubber(p) {
      if (p < 0) return p * 0.32;
      if (p > n - 1) return (n - 1) + (p - (n - 1)) * 0.32;
      return p;
    }
    function render() {
      var sp = spacing();
      cards.forEach(function (card, i) {
        var d = i - pos;
        var ad = Math.abs(d);
        var x = d * sp;
        var rot = clamp(d * 5.5, -26, 26);
        var y = Math.min(ad, 4) * 16;
        var scale = 1 - Math.min(ad * 0.065, 0.3);
        card.style.transform =
          "translateX(" + x.toFixed(1) + "px) translateY(" + y.toFixed(1) +
          "px) rotate(" + rot.toFixed(2) + "deg) scale(" + scale.toFixed(3) + ")";
        card.style.opacity = String(clamp(1 - Math.max(0, ad - 3.2) * 0.34, 0, 1));
        card.style.zIndex = String(100 - Math.round(ad * 10));
        card.setAttribute("aria-hidden", ad > 4.5 ? "true" : "false");
        card.tabIndex = ad < 0.5 ? 0 : -1;
      });
      var active = clamp(Math.round(pos), 0, n - 1);
      dots.forEach(function (dot, i) { dot.classList.toggle("is-active", i === active); });
      if (count) count.textContent = (active + 1) + " / " + n;
      view.dataset.pos = pos.toFixed(3);
      view.dataset.active = String(active);
    }
    function settle() {
      if (animating) return;
      animating = true;
      var last = performance.now();
      (function frame(now) {
        var dt = Math.min(40, now - last); last = now;
        if (!dragging) {
          if (Math.abs(vel) > 0.0004) {
            pos += vel * dt;
            vel *= Math.pow(0.94, dt / 16.7);
            if (pos < 0 || pos > n - 1) vel *= 0.72;
            target = clamp(Math.round(pos + vel * 160), 0, n - 1);
          } else {
            var spring = (target - pos) * 0.085 * (dt / 16.7);
            pos += spring;
            if (Math.abs(target - pos) < 0.0015) pos = target;
          }
        }
        render();
        if (dragging || Math.abs(vel) > 0.0004 || Math.abs(target - pos) > 0.0015) raf(frame);
        else animating = false;
      })(last);
    }
    function go(i) { target = clamp(i, 0, n - 1); vel = 0; settle(); }

    on(view, "pointerdown", function (e) {
      dragging = true; moved = 0; vel = 0;
      startX = lastX = e.clientX; startPos = pos;
      samples = [{ x: e.clientX, t: performance.now() }];
      view.classList.add("is-dragging");
      view.setPointerCapture(e.pointerId);
      settle();
    });
    on(view, "pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      pos = rubber(startPos - dx / spacing());
      lastX = e.clientX;
      var now = performance.now();
      samples.push({ x: e.clientX, t: now });
      samples = samples.filter(function (s) { return now - s.t < 110; });
      render();
    });
    function release(e) {
      if (!dragging) return;
      dragging = false;
      view.classList.remove("is-dragging");
      var now = performance.now();
      samples = samples.filter(function (s) { return now - s.t < 110; });
      if (samples.length > 1 && moved > 6) {
        var first = samples[0], lastS = samples[samples.length - 1];
        var dt = Math.max(1, lastS.t - first.t);
        vel = -((lastS.x - first.x) / dt) / spacing();
        vel = clamp(vel, -0.028, 0.028);
      } else vel = 0;
      target = clamp(Math.round(pos + vel * 160), 0, n - 1);
      settle();
      if (moved <= 6 && e && e.target) {
        var hit = document.elementFromPoint(e.clientX, e.clientY);
        var card = hit && hit.closest ? hit.closest(".lp-car-card") : null;
        if (card) {
          var idx = cards.indexOf(card);
          if (Math.abs(idx - Math.round(pos)) < 0.5) {
            window.location.hash = card.getAttribute("href");
          } else go(idx);
        }
      }
    }
    on(view, "pointerup", release);
    on(view, "pointercancel", function () { release(null); });
    on(view, "keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(Math.round(pos) + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(Math.round(pos) - 1); }
    });
    cards.forEach(function (card) {
      on(card, "click", function (e) { e.preventDefault(); });
    });
    dots.forEach(function (dot, i) { on(dot, "click", function () { go(i); }); });
    var prev = root.querySelector("[data-car-prev]");
    var next = root.querySelector("[data-car-next]");
    if (prev) on(prev, "click", function () { go(Math.round(pos) - 1); });
    if (next) on(next, "click", function () { go(Math.round(pos) + 1); });
    on(window, "resize", render);

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) render();
      }, { threshold: 0.05 });
      io.observe(view);
      cleanups.push(function () { io.disconnect(); });
    }
    render();
    view.dataset.ready = "1";
  }

  /* ---------- Reveal + count-up ---------- */
  function reveal(root) {
    var items = root.querySelectorAll(".lp-section, .lp-cat-card, .lp-gallery-card, .lp-path-card, .lp-faq-item");
    if (reduced || !("IntersectionObserver" in window)) return;
    items.forEach(function (el, i) {
      el.classList.add("fx-reveal");
      el.style.setProperty("--fx-delay", (i % 5) * 70 + "ms");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
    cleanups.push(function () { io.disconnect(); });
  }
  function countUp(root) {
    root.querySelectorAll("[data-count]").forEach(function (el) {
      var end = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduced) { el.textContent = String(end); return; }
      var t0 = null;
      (function frame(now) {
        if (!t0) t0 = now;
        var t = clamp((now - t0) / 1300, 0, 1);
        var e = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(end * e));
        if (t < 1) raf(frame);
      })(performance.now());
    });
  }

  /* ---------- Parallax hero + glow + magnetic ---------- */
  function heroFx(root) {
    var hero = root.querySelector(".lp-hero");
    if (!hero || reduced) return;
    var glow = hero.querySelector(".lp-hero-glow");
    var stats = hero.querySelector(".lp-hero-stats");
    var ticking = false;
    on(window, "scroll", function () {
      if (ticking) return;
      ticking = true;
      raf(function () {
        ticking = false;
        var y = window.scrollY;
        if (y < hero.offsetHeight + 200) {
          hero.style.setProperty("--fx-scroll", String(y));
          if (stats) stats.style.transform = "translateY(" + (y * 0.06).toFixed(1) + "px)";
          if (window.Hero3D) window.Hero3D.setScroll(y);
        }
      });
    }, { passive: true });
    if (glow && finePointer) {
      on(hero, "pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        glow.style.transform = "translate(" + (e.clientX - r.left) + "px," +
          (e.clientY - r.top) + "px) translate(-50%,-50%)";
        if (window.Hero3D) {
          window.Hero3D.setPointer(
            ((e.clientX - r.left) / r.width) * 2 - 1,
            ((e.clientY - r.top) / r.height) * 2 - 1);
        }
      });
    }
    if (!finePointer) return;
    root.querySelectorAll(".btn-pill-dark, .lp-path-cta").forEach(function (btn) {
      on(btn, "pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.transform = "translate(" + (dx * 7).toFixed(1) + "px," + (dy * 5 - 1).toFixed(1) + "px)";
      });
      on(btn, "pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------- Transisi rute ---------- */
  var routeBound = false;
  function routeFx() {
    if (routeBound) return;
    routeBound = true;
    var lastView = document.body.className;
    var mo = new MutationObserver(function () {
      if (document.body.className === lastView) return;
      lastView = document.body.className;
      ["landingView", "katalog", "catalogMasthead"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !el.hidden) {
          el.classList.remove("fx-enter");
          void el.offsetWidth;
          el.classList.add("fx-enter");
        }
      });
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

  function init(root) {
    destroy();
    if (!root) return;
    var h1 = root.querySelector(".lp-hero h1");
    if (h1) stretchify(h1, 1);
    root.querySelectorAll(".lp-section h2").forEach(function (h) { stretchify(h, 0.75); });
    var wm = root.querySelector(".lp-wordmark");
    if (wm) stretchify(wm, 0.45);
    carousel(root);
    reveal(root);
    countUp(root);
    heroFx(root);
    routeFx();
    var mount = root.querySelector(".lp-hero-3d");
    if (mount && window.Hero3D) window.Hero3D.mount(mount);
  }

  window.LandingFX = { init: init, destroy: destroy };
})();
