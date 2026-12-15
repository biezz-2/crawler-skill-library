/* Seksi entri komunitas dari backend CSL. Di GitHub Pages API tidak ada,
   seksi disembunyikan diam-diam. Semua teks kontributor via textContent. */
(function () {
  var host = document.getElementById("komunitas");
  if (!host) return;
  fetch("/api/community").then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (items) {
    if (!items.length) { host.hidden = false; return; }
    host.hidden = false;
    var grid = host.querySelector(".komunitas-grid");
    items.forEach(function (it) {
      var card = document.createElement("article");
      card.className = "komunitas-card";
      if (it.has_screenshot) {
        var img = document.createElement("img");
        img.src = "/api/community/" + it.id + "/screenshot";
        img.alt = it.title; img.loading = "lazy";
        card.appendChild(img);
      }
      var badge = document.createElement("span");
      badge.className = "komunitas-badge"; badge.textContent = "Komunitas · " + it.category;
      var h = document.createElement("h3"); h.textContent = it.title;
      var p = document.createElement("p"); p.textContent = it.description;
      var by = document.createElement("div");
      by.className = "komunitas-by"; by.textContent = "oleh " + it.contributor;
      var a = document.createElement("a");
      a.href = "/api/community/" + it.id + "/download";
      a.textContent = "Unduh " + it.skill_name;
      card.append(badge, h, p, by, a);
      grid.appendChild(card);
    });
  }).catch(function () { /* Pages statis: tanpa backend */ });
})();
