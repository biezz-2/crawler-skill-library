---
name: convex-best-practices
description: Panduan membangun aplikasi Convex siap produksi: organisasi fungsi, pola query, validasi argumen/return, TypeScript, penanganan error, optimistic concurrency control, dan filosofi Zen of Convex.
---

# Convex Best Practices

Panduan membangun aplikasi Convex siap produksi: organisasi fungsi, pola query, validasi argumen/return, TypeScript, penanganan error, optimistic concurrency control, dan filosofi Zen of Convex.

Ringkasan orisinal berbahasa Indonesia dari skill `convex-best-practices` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/convex-best-practices.md`. Demo: `demos/convex-best-practices/index.html`.

## Alur kerja

1. Baca Zen of Convex sebagai kompas desain
2. Organisasi fungsi per domain
3. Validasi argumen dan nilai return
4. Tulis query berbasis indeks
5. Pisahkan fungsi internal dari publik

## Masukan

- Proyek Convex
- Skema data dan kebutuhan query

## Keluaran

- Fungsi tervalidasi siap produksi
- Pola CRUD lengkap sebagai contoh

## Contoh pakai

CRUD tugas dengan validasi skema dan query berindeks per pemilik.

## Bahan / alat

- Zen of Convex
- Contoh pola CRUD lengkap
- Referensi dokumentasi Convex

## Jebakan umum

- Fungsi publik tanpa validasi return
- Query tanpa indeks pada tabel besar
- Mengabaikan konflik tulis konkuren

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/convex-best-practices
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Tidak ada backend Convex yang dijalankan; demo memetakan lima keputusan arsitekturnya.
