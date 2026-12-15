---
name: design-system-from-codebase
description: Membangun situs design system publik dari codebase aplikasi yang ada (mode build) atau memperbaruinya setelah aplikasi berubah (mode maintain): audit kode, ekstrak token dan komponen, kirim tiap perubahan lewat satu PR tereview.
---

# Design System from Codebase

Membangun situs design system publik dari codebase aplikasi yang ada (mode build) atau memperbaruinya setelah aplikasi berubah (mode maintain): audit kode, ekstrak token dan komponen, kirim tiap perubahan lewat satu PR tereview.

Ringkasan orisinal berbahasa Indonesia dari skill `design-system-from-codebase` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/design-system-from-codebase.md`. Demo: `demos/design-system-from-codebase/index.html`.

## Alur kerja

1. Pilih mode build atau maintain
2. Intake: tanya hanya yang kurang
3. Audit codebase secara read-only
4. Scaffold situs dengan token asli aplikasi
5. Review, lalu kirim satu PR

## Masukan

- Codebase aplikasi
- Keputusan publikasi design system

## Keluaran

- Situs design system
- PR tereview per perubahan
- Laporan sinkronisasi

## Contoh pakai

Token warna dan komponen tombol di aplikasi diekstrak jadi halaman design system publik yang selalu sinkron.

## Bahan / alat

- Ekstraksi token/komponen
- Aturan keras + mode maintain
- Format laporan

## Jebakan umum

- Mengarang token alih-alih mengekstrak dari kode
- Mengubah aplikasi saat audit seharusnya read-only
- Banyak PR kecil tanpa review menyeluruh

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/design-system-from-codebase
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Tidak ada codebase yang diaudit; demo memetakan alur build/maintain-nya.
