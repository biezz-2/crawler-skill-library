---
name: faiz-editorial-film-edit
description: Mengedit video talking-head jadi film editorial arsip lembut: B-roll arsip B&W terang, kolase kertas sobek, split presenter, teks kinetik di belakang presenter, grain dan bloom ringan, caption bertiming kata, SFX transisi, dirender GPU dengan raea.
---

# Faiz Editorial Film Edit

Mengedit video talking-head jadi film editorial arsip lembut: B-roll arsip B&W terang, kolase kertas sobek, split presenter, teks kinetik di belakang presenter, grain dan bloom ringan, caption bertiming kata, SFX transisi, dirender GPU dengan raea.

Ringkasan orisinal berbahasa Indonesia dari skill `faiz-editorial-film-edit` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/faiz-editorial-film-edit.md`. Demo: `demos/faiz-editorial-film-edit/index.html`.

## Alur kerja

1. Pengguna pertama: setup dulu
2. Wawancara proyek tiap edit baru
3. Pelajari gaya dari referensi
4. Bangun edit (termasuk format 9:16, 4:5, 5:4)
5. Periksa ekspor itu sendiri, lalu deliver

## Masukan

- Video presenter mentah
- Mesin raea + GPU
- Aset arsip/kolase berhak pakai

## Keluaran

- Film editorial ter-render
- Caption bertiming kata
- Varian format

## Contoh pakai

Video presenter 3 menit diubah jadi film arsip dengan teks di belakang pembicara dan caption per kata.

## Bahan / alat

- engine/ (caption, SFX, mask, transcribe)
- Model wajah YuNet (MIT)
- Referensi gaya + checklist revisi
- 39 MB aset referensi di sumber (tidak disalin)

## Jebakan umum

- Memakai foto/video referensi sumber tanpa hak
- Tidak memeriksa ekspor akhir frame demi frame
- Caption tidak sinkron kata

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/faiz-editorial-film-edit
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin; model YuNet di engine/models berlisensi MIT (LICENSE.yunet.txt) [VERIFIED].
- Deviasi demo perpustakaan: Mesin raea dan aset referensi (video/foto/SFX ±39 MB) tidak disalin/dijalankan; demo adalah papan cerita empat lapis gayanya.
