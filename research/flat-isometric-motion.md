# Dossier: flat-isometric-motion

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/flat-isometric-motion — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/flat-isometric-motion/SKILL.md`
  (3045 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Flat isometric SVG motion; Setup; Process (walk every run); Object; Motion; Project vs transform; Paint; Shutter (Echo); Ship in a page; QA (block shipping if any fail); Optional: export to video; Pitfalls that change the output; Credits and licenses.
- Berkas di folder sumber (8): `LICENSE`, `SKILL.md`, `THIRD_PARTY.md`, `example.html`, `iso-engine.js`, `panel.css`, `record.cjs`, `reference/drawing.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| iso-engine.js + panel.css + example.html di sumber | bahan/alat skill | inventaris clone [VERIFIED] |
| reference/drawing.md | bahan/alat skill | inventaris clone [VERIFIED] |
| record.cjs untuk ekspor video | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Ilustrasi SVG flat-isometric playful yang beranimasi langsung di halaman: pose 3D diproyeksikan ulang ke path 2D tiap frame, Echo motion blur berskala kecepatan, dukungan reduced-motion, anggaran 60 rAF, ekspor MP4 60fps opsional. Terinspirasi @desdivj. [VERIFIED frontmatter + README sumber]

Alur inti: Setup halaman + mesin iso → Gambar objek: outline tebal, isi flat, urutan cat benar → Gerakkan pose 3D, proyeksikan ulang tiap frame → Echo blur mengikuti kecepatan (shutter model) → QA: stroke, proyeksi, reduced-motion; ekspor MP4 bila perlu.

## Lisensi + atribusi

MIT © 2026 Faiz Intifada (LICENSE) [VERIFIED]; Echo dari @web-kits/motion-blur Raphael Salaja (MIT, THIRD_PARTY.md); GSAP lisensi standar no-charge, tidak dibundel.

Atribusi: skill `flat-isometric-motion` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/flat-isometric-motion/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Pose 3D diproyeksikan ulang tiap frame" — SVG isometrik · Echo motion blur · 60 rAF. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/flat-isometric-motion/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Mesin iso sumber tidak disalin; balok demo digambar ulang dengan proyeksi isometrik 2:1 dan animasi CSS sendiri.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.

## Gelombang 4 (2026-12-16): demo dibangun ulang

Sumber diambil ulang via raw.githubusercontent.com branch `main` (SKILL.md 19.002
byte + example.html, iso-engine.js, panel.css, record.cjs, reference/drawing.md,
LICENSE, THIRD_PARTY.md) dan dibaca penuh. Lisensi terkonfirmasi eksplisit MIT
© 2026 Faiz Intifada; Echo port `@web-kits/motion-blur` Raphael Salaja (MIT).
Teks/kode sumber tetap tidak disalin ke repo publik; demo implementasi orisinal.

Vonis demo lama: templat generik cokelat/krem (stage gelap, kartu panel, metrik) —
menyebut Echo/proyeksi di teks, tetapi adegannya bukan panel putih flat-isometric
sumber dan parameter shutter-nya tidak terwujud sebagai mesin. Diganti total.

Temuan sumber yang kini terwujud di demo (parameter faktual):

- Panel persegi putih sudut 24px di halaman `#e6e5ea`, viewBox 380, token
  ink/paper/g1/g2/g3/cast; outline 3px × k (k = px panel/380),
  `vector-effect: non-scaling-stroke` pada semua tag bentuk; detail 2px × k,
  jahitan dash 1,6px × k `5 4`.
- Proyeksi 2:1 dimetric ex=(0,894; 0,447), ey=(0,894; −0,447) (toggle klasik 30°
  ex=(0,866; 0,5), ey=(0,766; −0,643)); muka hanya bila `dot(normal, V) > 0`,
  pose 3D diproyeksikan ulang ke path tiap frame, bukan transform.
- Loop 2,0 detik, pose(t) murni dibungkus modulo (termasuk sampel shutter < 0);
  balok 28×28×20 di pad 150×70×8, x power2.inOut, arc balistik `4H·p(1−p)`
  (H awal demo 42, slider sampai 120 sesuai panduan travel jauh sumber).
- Echo: shutter 90°/spacing 1,5 (preset paket 180° dan burst 240°/4), ambang
  streak 0,5px layar → satu salinan tajam tanpa blend; count
  min(16, max(2, ceil(streak/spacing))), opasitas per-255 utuh, `plus-lighter`
  di host `isolation: isolate`, dt dijepit [1/240, 1/24]. CSS `blur()` tidak dipakai.
- Koin pendukung: dua ring 36 titik → hull siluet g2, muka paper, ring dalam
  0,58r; flip dua putaran sine.out mendarat di nampan; bayangan tanah tinta
  offset (−9, +10) digambar pertama; bayangan cast bergerak alpha normal
  0,38/count^0,62 (nampan 0,32); sparkle dampak sprite 2D tanpa Echo.
- Reduced-motion: Echo mati total + satu pose diam (sistem + tombol simulasi
  berlabel); jeda di luar layar via IntersectionObserver; pembacaan langsung
  streak/salinan/k/rAF. Terverifikasi headless t=0,55: streak balok 2,0px →
  2 salinan, koin 3,0px → 3 salinan.

Deviasi gelombang 4 (detail di
`docs/screenshots/motion-gelombang4/flat-isometric-motion/BANDING.md`):
mesin iso ditulis sendiri (bukan salinan iso-engine.js); tanpa GSAP (rAF + rumus
easing sendiri); adegan diperkaya koin/nampan/sparkle di luar contoh minimal;
pad g1 mengikuti variansi tone drawing.md (contoh sumber paper); skala komposisi
1,45×; kontrol inspeksi tambahan (kecepatan ≠ 1× bukan baku skill); ekspor MP4,
kliping slot, Euler disk, grid padat, dan shell organik tidak disertakan.

Bukti: `docs/screenshots/motion-gelombang4/flat-isometric-motion/` berisi
`sumber-example.png` (example.html sumber dirender lokal di /tmp, GSAP hanya di
/tmp), `hasil.png` 1440×900 pose t=0,55, dan `BANDING.md`.
`demos/flat-isometric-motion/screenshot.png` diperbarui ke tangkapan yang sama.
Status fidelitas tetap **1:1 dengan deviasi tercatat**.
