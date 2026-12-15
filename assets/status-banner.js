/* Banner gangguan global: hanya di domain utama, hanya bila health API
   benar-benar gagal. Di mirror Pages API memang tidak ada, jadi diam. */
(function () {
  if (location.hostname !== "csl.biezz.my.id") return;
  function show(msg) {
    if (document.getElementById("csl-status-banner")) return;
    var bar = document.createElement("div");
    bar.id = "csl-status-banner";
    bar.setAttribute("role", "alert");
    bar.style.cssText = "position:sticky;top:0;z-index:80;background:#7f1d1d;color:#fff;" +
      "padding:10px 16px;font:600 .92rem/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;" +
      "display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;text-align:center";
    var text = document.createElement("span");
    text.textContent = "Layanan CSL sedang gangguan: " + msg +
      " Katalog mungkin tidak termuat penuh. ";
    var a = document.createElement("a");
    a.href = "status.html"; a.textContent = "Lihat status & error persisnya";
    a.style.cssText = "color:#fff;text-decoration:underline;text-underline-offset:3px;white-space:nowrap";
    var m = document.createElement("a");
    m.href = "https://biezz-2.github.io/crawler-skill-library/";
    m.textContent = "Baca di mirror GitHub Pages";
    m.style.cssText = a.style.cssText;
    var x = document.createElement("button");
    x.type = "button"; x.textContent = "Tutup"; x.setAttribute("aria-label", "Tutup banner gangguan");
    x.style.cssText = "background:transparent;border:1px solid rgba(255,255,255,.6);color:#fff;" +
      "border-radius:999px;padding:4px 12px;font:inherit;cursor:pointer;min-height:32px";
    x.addEventListener("click", function () { bar.remove(); });
    bar.append(text, a, m, x);
    document.body.prepend(bar);
  }
  function check() {
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 8000);
    fetch("/api/health", { cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        if (!r.ok) throw new Error("health API menjawab HTTP " + r.status + ".");
        return r.json();
      })
      .then(function (j) {
        if (!j || j.ok !== true) show("backend hidup tapi database tidak menjawab.");
      })
      .catch(function (err) {
        show(err && err.name === "AbortError"
          ? "backend tidak menjawab dalam 8 detik (mungkin sedang restart)."
          : String(err && err.message || err));
      })
      .then(function () { if (timer) clearTimeout(timer); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check);
  else check();
})();
