---
name: sidebar-polish
description: Memoles dan menyelaraskan sidebar aplikasi dengan sistem token parametrik: 5 knob dasar, matematika spine cermin turunan, ritme header/top-bar bersama, baris saling menyentuh, dan gerak lipat seksi yang crisp.
---

# Sidebar Polish

Memoles dan menyelaraskan sidebar aplikasi dengan sistem token parametrik: 5 knob dasar, matematika spine cermin turunan, ritme header/top-bar bersama, baris saling menyentuh, dan gerak lipat seksi yang crisp.

Ringkasan orisinal berbahasa Indonesia dari skill `sidebar-polish` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/sidebar-polish.md`. Demo: `demos/sidebar-polish/index.html`.

## Alur kerja

1. Definisikan hanya lima angka mentah di root sidebar
2. Turunkan semua dimensi dari knob itu
3. Spine cermin: ikon dan label sejajar matematis
4. Baris gap 0px; spasi seksi yang memisahkan grup
5. Verifikasi checklist alignment

## Masukan

- Sidebar dashboard/navigasi

## Keluaran

- Sidebar selaras di semua kepadatan

## Contoh pakai

Mengubah --sb-row dari 32px ke 28px membuat seluruh sidebar rapat tanpa merusak alignment.

## Bahan / alat

- 5 knob: --sb-pad 8px, --sb-row 28/32/40px, lebar 240px
- Resep region + gerak interaksi
- Checklist verifikasi

## Jebakan umum

- Mencampur radius pill dan kotak tajam
- Gap antarbaris merusak tumpukan hover
- Header dan top-bar tidak segaris tengah

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/sidebar-polish
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menunjukkan shell sidebar-nya; matematika token lengkap ada di dossier.
