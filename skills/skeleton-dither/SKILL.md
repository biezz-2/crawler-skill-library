---
name: skeleton-dither
description: Loading skeleton dan reveal konten/gambar bergaya ASCII/dither: glyph ░▒▓█ berkilau yang ter-decode menjadi teks dan gambar asli, untuk kartu, profil, dashboard, dan hero. Berbasis ascii-reveal oleh Quan Hoang (MIT).
---

# Skeleton Dither

Loading skeleton dan reveal konten/gambar bergaya ASCII/dither: glyph ░▒▓█ berkilau yang ter-decode menjadi teks dan gambar asli, untuk kartu, profil, dashboard, dan hero. Berbasis ascii-reveal oleh Quan Hoang (MIT).

Ringkasan orisinal berbahasa Indonesia dari skill `skeleton-dither` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/skeleton-dither.md`. Demo: `demos/skeleton-dither/index.html`.

## Alur kerja

1. Tentukan area skeleton (kartu/profil/hero)
2. Isi glyph ░▒▓█ berkilau selama memuat
3. Decode progresif menjadi teks/gambar asli
4. Atur parameter tertala dari aslinya
5. Cek performa dan aksesibilitas (reduced-motion)

## Masukan

- Konten yang dimuat asinkron

## Keluaran

- Skeleton dither + reveal decode
- Wrapper React bila dipakai

## Contoh pakai

Kartu profil memuat: avatar dan nama muncul dari hujan glyph yang ter-decode.

## Bahan / alat

- skeleton-dither.js + demo/ di sumber
- Parameter tertala dari ascii-reveal
- shots pembanding orig vs hasil

## Jebakan umum

- Animasi glyph membebani CPU di banyak kartu
- Mengabaikan reduced-motion
- Skeleton tanpa batas waktu terasa menggantung

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/skeleton-dither
- Lisensi: Berbasis ascii-reveal oleh Quan Hoang (MIT) [VERIFIED frontmatter]; lisensi skill ini sendiri tidak dinyatakan — ringkasan orisinal.
- Deviasi demo perpustakaan: Efek decode demo ditulis ulang sendiri; berkas JS dan gambar demo sumber tidak disalin.
