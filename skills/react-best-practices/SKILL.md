---
name: react-best-practices
description: Panduan optimasi performa React dan Next.js dari Vercel Engineering: 8 kategori aturan terprioritas dari eliminasi waterfall dan bundle size (kritis) sampai pola JavaScript tingkat lanjut, dalam 70 berkas rules/.
---

# React Best Practices

Panduan optimasi performa React dan Next.js dari Vercel Engineering: 8 kategori aturan terprioritas dari eliminasi waterfall dan bundle size (kritis) sampai pola JavaScript tingkat lanjut, dalam 70 berkas rules/.

Ringkasan orisinal berbahasa Indonesia dari skill `react-best-practices` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/react-best-practices.md`. Demo: `demos/react-best-practices/index.html`.

## Alur kerja

1. Audit waterfall pengambilan data
2. Pangkas bundle: impor langsung, dinamis, preload
3. Optimasi server: cache dan dedup request
4. Rapikan fetching klien dan re-render
5. Ukur ulang sebelum mengklaim lebih cepat

## Masukan

- Codebase React/Next.js

## Keluaran

- Perbaikan performa terprioritas
- Aturan per kategori sebagai acuan

## Contoh pakai

Halaman dashboard lambat: waterfall tiga request diubah paralel, bundle dipangkas dengan impor dinamis.

## Bahan / alat

- Puluhan rules/ terprioritas (async, bundle, server, client, rerender, rendering, js, advanced)
- AGENTS.md kompilasi
- metadata author vercel v1.0.0

## Jebakan umum

- Memoisasi membabi buta tanpa ukur
- Barrel import menarik seluruh library
- Mengoptimalkan yang tidak kritis lebih dulu

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/react-best-practices
- Lisensi: MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.
- Deviasi demo perpustakaan: demo menampilkan 8/8 kategori dan indeks lengkap 70 rule; satu saklar simulator mewakili satu rule contoh per kategori dan angka simulator adalah model ilustratif, bukan benchmark; teks aturan lengkap tidak disalin.
