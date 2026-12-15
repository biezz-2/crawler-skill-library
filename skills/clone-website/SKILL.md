---
name: clone-website
description: Reverse-engineer dan mengkloning situs per seksi: ekstrak aset, CSS, dan konten, tulis spec per komponen, lalu dispatch builder paralel di worktree. Prinsipnya kelengkapan mengalahkan kecepatan dan build harus selalu ter-compile.
---

# Clone Website

Reverse-engineer dan mengkloning situs per seksi: ekstrak aset, CSS, dan konten, tulis spec per komponen, lalu dispatch builder paralel di worktree. Prinsipnya kelengkapan mengalahkan kecepatan dan build harus selalu ter-compile.

Ringkasan orisinal berbahasa Indonesia dari skill `clone-website` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/clone-website.md`. Demo: `demos/clone-website/index.html`.

## Alur kerja

1. Pre-flight: tentukan cakupan dan URL target
2. Recon: screenshot, ekstraksi global, sapuan interaksi, topologi
3. Bangun fondasi: token, font, aset
4. Ekstrak tiap komponen jadi spec, dispatch builder paralel
5. QA: bandingkan semua state vs sumber

## Masukan

- Satu atau lebih URL target
- Izin memakai aset/konten target untuk studi

## Keluaran

- Situs kloning yang ter-compile
- Spec per komponen
- Catatan deviasi fidelitas

## Contoh pakai

Mengkloning landing page untuk studi layout: tiap seksi diekstrak, dispesifikasi, dibangun paralel, lalu dibandingkan frame-nya.

## Bahan / alat

- Ekstraksi CSS/aset per seksi
- Spec komponen sebagai sumber kebenaran
- Worktree paralel per builder

## Jebakan umum

- Menebak nilai CSS alih-alih mengekstrak
- Hanya menangkap state default, melewatkan hover/scroll
- Mengkloning aset berlisensi untuk dipublikasikan

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/clone-website
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo tidak mengkloning situs nyata; ia memvisualkan pipeline recon→spec→builder→QA. Hak atas aset target tetap milik pemiliknya.
