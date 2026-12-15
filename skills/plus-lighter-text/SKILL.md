---
name: plus-lighter-text
description: Teks di atas latar berwarna memakai mix-blend-mode: plus-lighter alih-alih opacity, sehingga terbaca seperti cahaya, bukan keruh. Dilengkapi perbandingan visual biru/gelap dan caveat pemakaiannya.
---

# Plus-Lighter Text

Teks di atas latar berwarna memakai mix-blend-mode: plus-lighter alih-alih opacity, sehingga terbaca seperti cahaya, bukan keruh. Dilengkapi perbandingan visual biru/gelap dan caveat pemakaiannya.

Ringkasan orisinal berbahasa Indonesia dari skill `plus-lighter-text` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/plus-lighter-text.md`. Demo: `demos/plus-lighter-text/index.html`.

## Alur kerja

1. Identifikasi teks sekunder di atas latar berwarna
2. Ganti opacity dengan mix-blend-mode: plus-lighter
3. Pilih warna teks terang yang menyala di latar itu
4. Cek kontras di tiap warna latar
5. Perhatikan caveat: latar sangat terang

## Masukan

- Teks di atas latar berwarna

## Keluaran

- Teks sekunder yang terbaca menyala

## Contoh pakai

Caption di atas gradien ungu-oranye tetap terang dan terbaca, bukan abu keruh.

## Bahan / alat

- mix-blend-mode: plus-lighter
- reference/ perbandingan opacity vs plus-lighter (gambar, tidak disalin)

## Jebakan umum

- Memakai opacity di latar berwarna
- plus-lighter di latar putih tidak terlihat
- Lupa cek kontras setelah blend

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/plus-lighter-text
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menerapkan blend yang sama pada gradien sendiri; gambar referensi sumber tidak disalin.
