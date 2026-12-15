---
name: deploy-to-vercel
description: Alur deploy aplikasi ke Vercel: periksa keadaan proyek (git remote, tautan .vercel, autentikasi CLI, tim), pilih metode yang tepat, termasuk fallback tanpa auth untuk sandbox.
---

# Deploy to Vercel

Alur deploy aplikasi ke Vercel: periksa keadaan proyek (git remote, tautan .vercel, autentikasi CLI, tim), pilih metode yang tepat, termasuk fallback tanpa auth untuk sandbox.

Ringkasan orisinal berbahasa Indonesia dari skill `deploy-to-vercel` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/deploy-to-vercel.md`. Demo: `demos/deploy-to-vercel/index.html`.

## Alur kerja

1. Periksa git remote dan tautan .vercel
2. Cek CLI terpasang dan terautentikasi, daftar tim
3. Pilih metode: push, deploy langsung, atau link dulu
4. Jalankan deploy dan ambil URL hasil
5. Tangani error jaringan/egress sandbox bila muncul

## Masukan

- Proyek web siap deploy
- Akun/tim Vercel bila jalur terautentikasi

## Keluaran

- URL deployment/preview
- Catatan metode yang dipakai

## Contoh pakai

"Deploy dan beri tautannya": agen memeriksa keadaan proyek lalu memilih jalur tercepat yang sah.

## Bahan / alat

- Vercel CLI
- resources/deploy.sh + deploy-codex.sh (tidak dijalankan)
- Archive.zip di sumber

## Jebakan umum

- Deploy ke tim yang salah
- Menganggap proyek sudah linked padahal belum
- Fallback tanpa auth dipakai padahal CLI tersedia

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/deploy-to-vercel
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin; metadata author: vercel (tanpa field license).
- Deviasi demo perpustakaan: Tidak ada deploy nyata yang dilakukan; demo adalah pohon keputusan jalurnya.
