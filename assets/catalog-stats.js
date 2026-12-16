"use strict";
/* Angka katalog di halaman statis (docs/mcp/komunitas) dibaca runtime dari
   data/catalog.json agar tidak basi saat katalog berubah. Nilai statis di
   HTML adalah fallback bila fetch gagal. */
(function () {
  var els = document.querySelectorAll("[data-stat]");
  if (!els.length || !window.fetch) return;
  fetch("data/catalog.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (data) {
      var list = Array.isArray(data) ? data : (data && data.entries) || [];
      if (!list.length) return;
      var stats = {
        total: list.length,
        demos: list.filter(function (e) { return e.demo; }).length,
        videos: list.filter(function (e) { return e.example_video; }).length,
        deviasi: list.filter(function (e) { return (e.fidelity || "").indexOf("deviasi") >= 0; }).length,
        partial: list.filter(function (e) { return (e.fidelity || "").indexOf("partial") >= 0; }).length,
        verified: list.filter(function (e) { return e.verification === "verified"; }).length,
        partialVerif: list.filter(function (e) { return e.verification !== "verified"; }).length
      };
      list.forEach(function (e) {
        var k = "cat-" + e.category;
        stats[k] = (stats[k] || 0) + 1;
      });
      els.forEach(function (el) {
        var v = stats[el.getAttribute("data-stat")];
        if (typeof v === "number") el.textContent = String(v);
      });
    })
    .catch(function () { /* fallback: angka statis di HTML */ });
})();
