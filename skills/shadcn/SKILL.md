---
name: shadcn
description: Mengelola komponen dan proyek shadcn: menambah, mencari, memperbaiki, men-debug, menata, dan menyusun UI, dengan konteks proyek, dokumentasi komponen, registry, dan preset. Berlaku untuk proyek dengan components.json.
---

# shadcn

Mengelola komponen dan proyek shadcn: menambah, mencari, memperbaiki, men-debug, menata, dan menyusun UI, dengan konteks proyek, dokumentasi komponen, registry, dan preset. Berlaku untuk proyek dengan components.json.

Ringkasan orisinal berbahasa Indonesia dari skill `shadcn` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/shadcn.md`. Demo: `demos/shadcn/index.html`.

## Alur kerja

1. Baca konteks proyek dari components.json
2. Cari komponen/registry yang tepat
3. Tambah komponen lewat CLI
4. Susun UI dari komponen, ikuti aturan styling/form
5. Perbarui komponen dengan hati-hati

## Masukan

- Proyek dengan components.json

## Keluaran

- UI tersusun dari komponen shadcn
- Preset/registry terkonfigurasi

## Contoh pakai

Menambah dialog dan form login dari registry lalu menatanya dengan token tema proyek.

## Bahan / alat

- rules: styling, forms, composition, icons, base-vs-radix
- cli.md, customization.md, mcp.md

## Jebakan umum

- Menulis markup kustom padahal komponen ada
- Warna acak di luar token tema
- Mencampur basis Radix dan Base UI tanpa sadar

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/shadcn
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Tidak ada proyek shadcn yang dijalankan; prinsip komposisinya yang dipetakan. Entri shadcn-ui lama di katalog tetap terpisah.
