---
name: morphing-avatar-menu
description: Komponen avatar-ke-menu morphing di React + Motion: avatar lingkaran membesar jadi kartu menu akun dengan dual layoutId ("card" dan "avatar"), satu spring bersama, fade-in konten tertunda 180ms, exit konten-dulu 120ms.
---

# Morphing Avatar Menu

Komponen avatar-ke-menu morphing di React + Motion: avatar lingkaran membesar jadi kartu menu akun dengan dual layoutId ("card" dan "avatar"), satu spring bersama, fade-in konten tertunda 180ms, exit konten-dulu 120ms.

Ringkasan orisinal berbahasa Indonesia dari skill `morphing-avatar-menu` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/morphing-avatar-menu.md`. Demo: `demos/morphing-avatar-menu/index.html`.

## Alur kerja

1. Dua elemen bersama: card + avatar, satu spring
2. Spring ekspresif: duration 0.5, bounce 0.25 (enterprise: 0.35, bounce 0)
3. Konten fade-in delay 180ms, durasi 200ms easeOut
4. Exit: konten hilang 120ms easeIn sebelum kartu menyusut
5. Cek aksesibilitas dan polish

## Masukan

- React + Motion
- Data menu akun

## Keluaran

- Menu morphing yang terasa satu objek

## Contoh pakai

Klik avatar di header: lingkaran membesar jadi kartu akun, teks muncul setelah lebar hampir penuh.

## Bahan / alat

- React + Motion layoutId
- Timing persis: 180ms masuk, 120ms keluar
- Skeleton referensi di sumber

## Jebakan umum

- Spring card dan avatar tidak identik terasa lepas
- Teks muncul saat kotak masih sempit terlihat terjepit
- Bounce besar di UI enterprise yang padat

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/morphing-avatar-menu
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menerapkan koreografi timing yang sama dengan transisi CSS sendiri; klik avatar untuk mencoba.
