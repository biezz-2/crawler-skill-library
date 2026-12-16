# Banding gelombang 4 — flat-isometric-motion

Tanggal: 2026-12-16. Sumber diambil ulang via raw.githubusercontent.com (branch `main`):
`SKILL.md` (19.002 byte), `example.html`, `iso-engine.js`, `panel.css`, `record.cjs`,
`reference/drawing.md`, `LICENSE`, `THIRD_PARTY.md`. Lisensi eksplisit: MIT © 2026
Faiz Intifada; Echo port dari `@web-kits/motion-blur` Raphael Salaja (MIT). Meski MIT,
demo perpustakaan tetap implementasi orisinal: tidak ada teks panjang/kode sumber yang
disalin ke repo publik; hanya parameter teknis faktual yang dipakai.

## Berkas bukti

- `sumber-example.png` (900×900) — `example.html` sumber dirender lokal apa adanya di
  /tmp (mesin iso + panel.css sumber, GSAP 3.12.5 diunduh ke /tmp saja, tidak masuk repo),
  Chromium headless, satu frame di tengah loop. Ini contoh minimal resmi skill:
  satu balok 28×28×20 melompat ujung-ke-ujung pad 150×70×8, loop 2,0 detik.
- `hasil.png` (1440×900) — demo baru `demos/flat-isometric-motion/index.html?t=0.55`
  (pose dibekukan lewat parameter `t` untuk tangkapan deterministik; tanpa parameter
  demo berputar hidup). Sama dengan `demos/flat-isometric-motion/screenshot.png`.

## Yang sama (parameter faktual resep sumber)

| Aspek | Sumber | Hasil |
|---|---|---|
| Halaman / panel | `#e6e5ea` / panel putih persegi sudut 24px, viewBox 380 | sama |
| Token cat | ink `#0a0a0a`, paper `#fff`, g1 `#e4e4e4`, g2 `#ccc`, g3 `#a5a5a5`, cast `#646464` | sama |
| Outline | 3px × k, k = px panel/380, `vector-effect: non-scaling-stroke` semua tag bentuk, join/cap round | sama |
| Detail / jahitan | 2px × k; dash 1,6px × k, `stroke-dasharray: 5 4` | sama |
| Proyeksi default | 2:1 dimetric ex=(0,894; 0,447), ey=(0,894; −0,447); P = origin + x·ex + y·ey − (0,z) | sama (+ toggle klasik 30° ex=(0,866; 0,5), ey=(0,766; −0,643)) |
| Culling muka | hanya `dot(normal, V) > 0` (atas, depan −y, kanan +x), dihitung ulang tiap frame | sama |
| Gerak balok | pose(t) murni, loop 2,0 dtk, x power2.inOut, arc balistik `4H·p(1−p)` | sama (H awal 42, slider 8–120; contoh sumber H=30, panduan travel jauh H=120) |
| Echo | shutter 90°, spacing 1,5, ambang 0,5px → 1 salinan tajam tanpa blend; count = min(16, max(2, ceil(streak/spacing))); u = i/(count−1) − 0,5; opasitas per-255 utuh; `plus-lighter` di host `isolation: isolate`; streak px layar | sama (preset 180° paket & burst 240°/4 juga disediakan) |
| Bayangan tanah | footprint tinta pekat offset (−9, +10), digambar pertama | sama |
| Bayangan cast bergerak | sampel shutter sama, alpha normal, 0,38/count^0,62; diam 0,38 | sama |
| Koin | dua ring 36 titik → hull siluet g2, ring menghadap paper, ring dalam 0,58r detail; mendarat sine.out | sama (objek pendukung tambahan, lihat deviasi) |
| Reduced-motion | Echo mati total + berhenti di satu pose diam | sama (+ tombol simulasi berlabel) |
| dt shutter | delta tampilan dijepit [1/240, 1/24] | sama |
| Perf | jeda di luar layar via IntersectionObserver | sama |

Pembacaan runtime terverifikasi headless pada t=0,55: streak balok 2,0px → 2 salinan,
streak koin 3,0px → 3 salinan, k sesuai lebar panel.

## Deviasi jujur

1. **Mesin ditulis sendiri.** `iso-engine.js` sumber tidak disalin; proyeksi, hull,
   cakram, dan mesin Echo diimplementasikan ulang dari model/angka faktualnya.
2. **Tanpa GSAP.** Sumber memakai GSAP 3 (tidak dibundel, lisensi standar no-charge)
   untuk timeline; demo memakai rAF sendiri dan easing power2.inOut/sine.out sebagai
   rumus. Perilaku pose sama, API berbeda.
3. **Adegan diperkaya, bukan contoh minimal persis.** Selain balok+pad contoh sumber,
   ditambah koin flip antar dua nampan (objek pendukung dari daftar objek skill:
   koin/nampan) dan sparkle dampak sprite 2D (aturan sumber: sprite rigid tidak
   pernah di-Echo) agar teknik flip, cakram, dan urutan cat ikut terbukti.
4. **Tone pad.** Contoh sumber: permukaan pad paper. Demo: pad g1 mengikuti aturan
   variansi tone `reference/drawing.md` (permukaan tumpuan satu tingkat lebih gelap
   dari hero). Bayangan nampan cast 0,32 agar bayangan hero 0,38 tetap tergelap —
   juga dari referensi yang sama.
5. **Skala komposisi.** Geometri dunia diskalakan 1,45× ke viewBox agar adegan
   mengisi panel; stroke tidak ikut membesar karena `--k` tetap px panel/380.
6. **Kontrol tambahan demo** (bukan bagian skill): slider shutter/spacing/H/kecepatan,
   scrub loop, toggle proyeksi, simulasi reduced-motion, pembacaan streak/salinan/rAF.
   Kecepatan loop ≠ 1× menyimpang dari loop 2,0 dtk baku dan hanya alat inspeksi.
7. **Tidak disertakan:** ekspor MP4 60fps (`record.cjs` + `__seek`), kliping slot
   z ≥ slotZ, Euler disk, grid padat/paintOrder-overlaps, shell organik — di luar
   cakupan satu demo; resepnya diringkas di research/SKILL dan sumber dirujuk.
8. Screenshot hasil adalah pose beku t=0,55; blur Echo pada 90° memang tipis
   (streak 2–3px) — itu perilaku resepnya, bukan cacat. Preset burst 240°/4
   memperlihatkan ghost diskret.
