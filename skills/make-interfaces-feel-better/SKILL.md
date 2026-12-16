---
name: make-interfaces-feel-better
description: Prinsip design engineering agar antarmuka terasa polished: radius konsentris, alignment optik, bayangan di atas border, animasi terinterupsi, stagger enter, exit halus, ikon kontekstual, font smoothing, angka tabular, dan 16 prinsip total dengan checklist review.
---

# Make Interfaces Feel Better

Prinsip design engineering agar antarmuka terasa polished: radius konsentris, alignment optik, bayangan di atas border, animasi terinterupsi, stagger enter, exit halus, ikon kontekstual, font smoothing, angka tabular, dan 16 prinsip total dengan checklist review.

Ringkasan orisinal berbahasa Indonesia dari skill `make-interfaces-feel-better` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/make-interfaces-feel-better.md`. Demo: `demos/make-interfaces-feel-better/index.html`.

## Alur kerja

1. Audit permukaan: radius, bayangan, outline gambar
2. Periksa tipografi: smoothing, tabular, wrapping
3. Atur animasi: stagger, exit, interupsi
4. Cek hit area dan skala tekan
5. Laporkan review dengan format temuan

## Masukan

- Komponen/halaman yang terasa "off"

## Keluaran

- Perbaikan detail terukur
- Laporan review per prinsip

## Contoh pakai

Kartu dashboard terasa kasar: radius dibuat konsentris, border diganti bayangan, angka dibuat tabular.

## Bahan / alat

- animations.md, performance.md, surfaces.md, typography.md
- Checklist review 16 prinsip

## Jebakan umum

- transition: all untuk segalanya
- will-change berlebihan
- Animasi halaman saat load pertama

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/make-interfaces-feel-better
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: 16/16 prinsip terwujud dalam 8 spesimen interaktif Kasar/Polished (dibangun ulang 2026-12-16); font smoothing macOS dan `initial={false}` React ditampilkan sebagai nilai/kode, bukan diverifikasi runtime. Detail di dossier.
