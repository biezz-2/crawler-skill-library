---
name: ui-ux-pro-max
description: Inteligensi desain UI/UX web dan mobile: 50+ gaya, 161 palet warna, 57 pasangan font, 161 tipe produk, 99 panduan UX, 25 tipe chart di 10 stack, dengan alur analisis kebutuhan lalu generate design system (master + override).
---

# UI/UX Pro Max

Inteligensi desain UI/UX web dan mobile: 50+ gaya, 161 palet warna, 57 pasangan font, 161 tipe produk, 99 panduan UX, 25 tipe chart di 10 stack, dengan alur analisis kebutuhan lalu generate design system (master + override).

Ringkasan orisinal berbahasa Indonesia dari skill `ui-ux-pro-max` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/ui-ux-pro-max.md`. Demo: `demos/ui-ux-pro-max/index.html`.

## Alur kerja

1. Analisis kebutuhan produk
2. Generate design system (wajib)
3. Persist master + override per halaman
4. Pencarian detail per domain bila perlu
5. Terapkan panduan stack yang dipilih

## Masukan

- Produk dan stack target

## Keluaran

- Design system master + override
- Panduan per kategori prioritas

## Contoh pakai

Aplikasi fintech: palet, pasangan font, dan aturan chart dipilih dari basis data desain, bukan selera.

## Bahan / alat

- SKILL.md 6.452 kata
- data + scripts berupa berkas penunjuk 31/34 byte ke path di luar repo [VERIFIED]
- 10 stack: React s.d. HTML/CSS

## Jebakan umum

- Folder data/scripts sumber hanya penunjuk rusak ke ../../../src (tidak ikut repo)
- Mengabaikan kategori aksesibilitas kritis
- Override tanpa master yang konsisten

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/ui-ux-pro-max
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Basis data desainnya tidak ada di repo (penunjuk rusak), jadi demo hanya memetakan kategori dan alurnya.
