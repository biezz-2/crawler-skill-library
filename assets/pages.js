/* Tema + salin + tab untuk docs.html dan mcp.html */
(function () {
  var KEY = "crawler-skill-library.theme.v1";
  function apply(t) {
    document.documentElement.setAttribute("data-theme", t);
    var b = document.getElementById("themeToggle");
    if (b) b.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
  }
  try {
    var saved = localStorage.getItem(KEY);
    apply(saved === "dark" || saved === "light" ? saved
      : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  } catch (e) { apply("light"); }
  document.addEventListener("DOMContentLoaded", function () {
    apply(document.documentElement.getAttribute("data-theme") || "light");
    var btn = document.getElementById("themeToggle");
    if (btn) btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
    });
    document.querySelectorAll(".copy-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var pre = b.parentElement.querySelector("pre");
        if (!pre) return;
        var done = function () { b.textContent = "Tersalin ✓"; setTimeout(function () { b.textContent = "Salin"; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pre.innerText).then(done, done);
        else done();
      });
    });
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var tabs = group.querySelectorAll("[role=tab]");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) { t.setAttribute("aria-selected", t === tab ? "true" : "false"); });
          group.querySelectorAll(".tab-panel").forEach(function (p) {
            p.hidden = p.id !== tab.getAttribute("aria-controls");
          });
        });
      });
    });
  });
})();
