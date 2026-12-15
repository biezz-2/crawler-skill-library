---
name: collapsible-sidebar
description: Sidebar yang menciut jadi rel ikon: label memudar keluar sebelum display:none dan memudar masuk saat ditampilkan, memakai CSS transition-behavior allow-discrete + @starting-style, tanpa library animasi JS.
---

# Collapsible Sidebar

Sidebar yang menciut jadi rel ikon: label memudar keluar sebelum display:none dan memudar masuk saat ditampilkan, memakai CSS transition-behavior allow-discrete + @starting-style, tanpa library animasi JS.

Ringkasan orisinal berbahasa Indonesia dari skill `collapsible-sidebar` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/collapsible-sidebar.md`. Demo: `demos/collapsible-sidebar/index.html`.

## Alur kerja

1. Tentukan lebar penuh dan lebar rel ikon
2. Transisikan opacity label lebih dulu
3. Pakai allow-discrete agar display ikut bertransisi
4. @starting-style untuk fade-in saat label kembali
5. Cek aksesibilitas: fokus, aria-expanded, reduced-motion

## Masukan

- Markup sidebar dengan ikon + label
- Token lebar dan durasi

## Keluaran

- Sidebar ciut/buka yang halus
- Resep Tailwind v4 bila dipakai

## Contoh pakai

Dashboard dengan sidebar 216px menciut ke rel 62px; label hilang tanpa lompatan layout.

## Bahan / alat

- transition-behavior: allow-discrete
- @starting-style
- examples/index.html di sumber

## Jebakan umum

- display:none seketika membuat label berkedip
- Lupa @starting-style sehingga fade-in tidak jalan
- Browser lama tanpa allow-discrete butuh fallback

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/collapsible-sidebar
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menerapkan teknik yang sama persis dalam CSS sendiri; contoh sumber tidak disalin.
