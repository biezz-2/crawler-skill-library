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
- Deviasi demo perpustakaan: Mesin iso sumber tidak disalin; balok demo digambar ulang dengan proyeksi isometrik 2:1 dan animasi CSS sendiri.
