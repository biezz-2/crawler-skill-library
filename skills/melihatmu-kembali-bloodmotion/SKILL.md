---
name: melihatmu-kembali-bloodmotion
description: Template motion graphic BloodMotion 60fps 11-scene (2 siklus) bergaya kinetic scrapbook, macOS Photos Map Liquid Glass, kolase 13 foto 5 tema, 3-ring binder BLUR, dan outro editorial masked word-reveal.
---

# Melihatmu Kembali — BloodMotion Kinetic Scrapbook (v10 60fps)

Template video motion graphic **960×720, 60fps, 36.10 detik (2.166 frame)** berbasis **BloodMotion 0.5.0** + **GSAP 3.12.5** yang dirancang dengan transisi kontinu tanpa jeda (*0 frozen frames*), spline kamera $C^1$-kontinu, serta kontras tipografi adaptif di setiap pergantian tema warna.

## Ringkasan Arsitektur 11 Scene (2 Siklus)

1. **S1 & S6 — Kinetic Scrapbook Intro**: Tipografi pembuka berlapis dengan gerak masuk kontinu dan transisi mulus ke kanvas peta.
2. **S2 & S7 — macOS Photos Map (Apple Liquid Glass UI)**: Peta foto interaktif bergaya Liquid Glass tanpa rotasi off-center, digerakkan oleh engine **Cubic Hermite / Catmull-Rom spline** (`evalSpline` / `addSplineMotion`) yang memangkas *peak jerk* hingga 13.5× (S7) dan 8.3× (S2).
3. **S3 & S8 — Kolase 5 Tema (13 Foto + Teks 1.5×)**: Setiap kolase memuat **13 foto** (7 foto inti + 6 foto periferal `p-x1`..`p-x6` dengan *parallax drift*) yang dijamin bebas tabrakan dengan teks. Tipografi diperbesar 1.5× (`30px` samping, `45px` bawah S3, `40px` bawah S8, bobot `500`) dengan kontras terjaga di semua 5 tema warna (termasuk *brown gingham* dan *blush*).
4. **S4 & S9 — 3-Ring Binder (`BLUR` 3 Gaya)**: Panel binder diperpanjang (`740px`, wrapper `1540px`, viewBox SVG bintang/awan `740`) sehingga bebas celah abu-abu di tepi bawah selama scroll vertikal cepat.
5. **S5 & S10 — Kinetic Typography**: Tipografi kinetik dengan *spline easing* kontinu menuju siklus berikutnya atau outro.
6. **S11 — Editorial Outro**: Staggered masked word-reveal terpusat dengan garis *hairline* tipis, bobot teks tegas (`600`, `#2b2323`/`#1b1616`), tanpa animasi `letterSpacing` agar bebas patah subpiksel.

## Cara Menggunakan & Merender

1. Pastikan folder proyek berisi `index.html`, `gsap.min.js`, `assets/p1.jpg`..`p7.jpg`, serta `audio.mp3` (opsional untuk pratinjau diam, wajib untuk render akhir ber-audio).
2. Validasi file HTML menggunakan BloodMotion CLI:
   ```bash
   bloodmotion check index.html
   ```
3. Render ke video MP4 60fps:
   ```bash
   bloodmotion render index.html -o output_60fps.mp4 --fps 60 --width 960 --height 720
   ```
4. Untuk mengganti foto, cukup timpa `assets/p1.jpg` hingga `assets/p7.jpg` dengan foto Anda (rasio 4:3 atau 3:2 disarankan) lalu ubah teks langsung di elemen `.col-text-right`, `.col-text-bottom`, dan blok outro pada `index.html`.

## Pitfalls & Best Practices

- **Jangan gunakan `letterSpacing` untuk animasi outro**: Perubahan *tracking* per frame pada teks kecil menyebabkan *subpixel glyph snapping* yang terasa patah-patah; gunakan `translateY` + *clip/overflow mask* terpusat.
- **Jangan rangkai `sine.inOut` pendek untuk gerak kamera**: Gunakan kurva spline $C^1$-kontinu (`addSplineMotion`) agar kecepatan tidak pernah jatuh ke nol di tengah lintasan.
- **Pertahankan tinggi panel binder ≥ 740px**: Mengurangi tinggi `.blur-panel` atau `.binder-scroll-wrap` akan memunculkan celah latar meja binder di bagian bawah saat pan vertikal maksimum.
