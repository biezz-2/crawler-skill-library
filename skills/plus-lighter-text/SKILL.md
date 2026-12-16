---
name: plus-lighter-text
description: Teks di atas latar berwarna memakai mix-blend-mode: plus-lighter alih-alih opacity, sehingga terbaca seperti cahaya, bukan keruh. Dilengkapi perbandingan visual biru/gelap dan caveat pemakaiannya.
---

# Plus-Lighter Text

Teks di atas latar berwarna memakai mix-blend-mode: plus-lighter alih-alih opacity, sehingga terbaca seperti cahaya, bukan keruh. Dilengkapi perbandingan visual biru/gelap dan caveat pemakaiannya.

Ringkasan orisinal berbahasa Indonesia dari skill `plus-lighter-text` di koleksi
julianromli/ai-skills (HEAD ea6d477, dibaca ulang 2026-12-16), berdasar pos
Emil Kowalski di X dan video perbandingannya. Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/plus-lighter-text.md`. Demo: `demos/plus-lighter-text/index.html`.

## Alur kerja

1. Teks melunak/sekunder di latar berwarna/gradien/tekstur? Teks primer yang
   warnanya harus persis: warna normal, tanpa blend, tanpa opacity.
2. Latar gelap/nada tengah: ganti opacity dengan mix-blend-mode: plus-lighter
   (opacity mencampur jadi keruh; plus-lighter menambah min(1, latar+teks)
   per kanal, teks menyala dan berona latar).
3. Tuning kekuatan lewat abu teks: lebih gelap lebih lembut, putih maksimum.
   Mulai dari level opacity yang digantikan (video sumber: 0.5).
4. Latar terang: blend terpotong ke putih dan teks hilang — pakai warna
   solid dengan kontras tercek.
5. Fallback mesin lama: mix-blend-mode: color-dodge tepat sebelum
   plus-lighter; isolation: isolate untuk mengurung blend di permukaannya.
6. Cek kontras di titik tergelap dan terterang yang bisa dilewati teks,
   termasuk latar bergerak; batasi blend ke teks yang perlu (biaya compositing).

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
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone ea6d477] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: split-screen dua adegan video sumber dibangun ulang orisinal (teks Indonesia, gradien/tekstur CSS dari sampel warna frame) plus adegan caveat latar terang; gambar referensi sumber tidak disalin.
