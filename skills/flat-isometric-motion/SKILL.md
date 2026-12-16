---
name: flat-isometric-motion
description: Ilustrasi SVG flat-isometric playful yang beranimasi langsung di halaman: pose 3D diproyeksikan ulang ke path 2D tiap frame, Echo motion blur berskala kecepatan, dukungan reduced-motion, anggaran 60 rAF, ekspor MP4 60fps opsional. Terinspirasi @desdivj.
---

# Flat Isometric Motion

Ilustrasi SVG flat-isometric playful yang beranimasi langsung di halaman: pose 3D diproyeksikan ulang ke path 2D tiap frame, Echo motion blur berskala kecepatan, dukungan reduced-motion, anggaran 60 rAF, ekspor MP4 60fps opsional. Terinspirasi @desdivj.

Ringkasan orisinal berbahasa Indonesia dari skill `flat-isometric-motion` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/flat-isometric-motion.md`. Demo: `demos/flat-isometric-motion/index.html`.

## Alur kerja

1. Setup halaman + mesin iso
2. Gambar objek: outline tebal, isi flat, urutan cat benar
3. Gerakkan pose 3D, proyeksikan ulang tiap frame
4. Echo blur mengikuti kecepatan (shutter model)
5. QA: stroke, proyeksi, reduced-motion; ekspor MP4 bila perlu

## Masukan

- Objek yang digambar
- Halaman web tujuan embed
- GSAP 3 bila timeline kompleks

## Keluaran

- SVG inline + JS/CSS loop
- MP4 60fps opsional

## Contoh pakai

Balok isometrik melompat di hero landing page dengan blur gerak yang mengikuti kecepatannya.

## Bahan / alat

- iso-engine.js + panel.css + example.html di sumber
- reference/drawing.md
- record.cjs untuk ekspor video

## Jebakan umum

- Menggerakkan layer HTML alih-alih memproyeksikan ulang pose
- Blur tetap saat objek diam (ambang 0,5px)
- Mengabaikan reduced-motion

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/flat-isometric-motion
- Lisensi: MIT © 2026 Faiz Intifada (LICENSE) [VERIFIED]; Echo dari @web-kits/motion-blur Raphael Salaja (MIT, THIRD_PARTY.md); GSAP lisensi standar no-charge, tidak dibundel.
- Deviasi demo perpustakaan: mesin iso sumber tidak disalin; demo gelombang 4 implementasi orisinal satu berkas (tanpa GSAP) yang mewujudkan parameter di bawah, plus koin flip antar nampan sebagai objek pendukung. Bukti banding: `docs/screenshots/motion-gelombang4/flat-isometric-motion/BANDING.md`.

## Parameter kunci (faktual dari sumber)

- Panel putih persegi sudut 24px di halaman `#e6e5ea`, viewBox 380; token ink `#0a0a0a`, paper `#fff`, g1 `#e4e4e4`, g2 `#ccc`, g3 `#a5a5a5`, cast `#646464`.
- Outline 3px × k (k = px panel/380), detail 2px × k, jahitan 1,6px × k dash `5 4`; semua stroke `vector-effect: non-scaling-stroke`, join/cap round, di semua tag bentuk.
- Proyeksi default 2:1 dimetric ex=(0,894; 0,447), ey=(0,894; −0,447); klasik 30° ex=(0,866; 0,5), ey=(0,766; −0,643). Muka digambar hanya bila `dot(normal, V) > 0`.
- Loop 2,0 detik, pose(t) murni; arc balistik `z = lerp + 4H·p(1−p)` (travel jauh mulai H=120); koin mendarat sine.out, transfer setengah putaran linear.
- Echo: shutter 90°, spacing 1,5; burst 240°/spacing 4; streak ≤ 0,5px layar = satu salinan tajam tanpa blend; count = min(16, max(2, ceil(streak/spacing))); opasitas per-255 utuh; `plus-lighter` dalam host `isolation: isolate`. Jangan ganti dengan CSS/SVG `blur()`.
- Bayangan tanah: footprint tinta offset (−9, +10) digambar pertama; bayangan cast bergerak alpha normal 0,38/count^0,62.
- Reduced-motion: matikan Echo total dan berhenti di satu pose diam (shutter 0 saja tidak cukup).
