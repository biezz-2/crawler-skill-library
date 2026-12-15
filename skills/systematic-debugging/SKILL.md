---
name: systematic-debugging
description: Debugging terstruktur untuk bug, kegagalan tes, atau perilaku tak terduga, sebelum mengusulkan perbaikan: investigasi akar masalah, analisis pola, hipotesis dan pengujian, lalu implementasi, dengan red flag dan rasionalisasi umum yang harus dilawan.
---

# Systematic Debugging

Debugging terstruktur untuk bug, kegagalan tes, atau perilaku tak terduga, sebelum mengusulkan perbaikan: investigasi akar masalah, analisis pola, hipotesis dan pengujian, lalu implementasi, dengan red flag dan rasionalisasi umum yang harus dilawan.

Ringkasan orisinal berbahasa Indonesia dari skill `systematic-debugging` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/systematic-debugging.md`. Demo: `demos/systematic-debugging/index.html`.

## Alur kerja

1. Reproduksi dan investigasi akar masalah
2. Analisis pola: yang bekerja vs yang rusak
3. Rumuskan satu hipotesis, uji minimal
4. Implementasi perbaikan akar
5. Tes regresi dan verifikasi

## Masukan

- Bug/kegagalan yang bisa direproduksi

## Keluaran

- Perbaikan akar masalah terverifikasi

## Contoh pakai

Tes flaky ditelusuri ke polling berbasis waktu, diganti condition-based waiting.

## Bahan / alat

- Teknik pendukung: root-cause tracing, defense-in-depth
- condition-based-waiting, find-polluter (tidak dijalankan)
- Uji tekanan proses

## Jebakan umum

- Mengusulkan perbaikan sebelum akar ketemu
- Mengubah banyak hal sekaligus
- Rasionalisasi "sudah jelas penyebabnya"

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/systematic-debugging
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menampilkan empat fasenya; skrip pendukung sumber tidak dijalankan.
