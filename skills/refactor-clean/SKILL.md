---
name: refactor-clean
description: Mengidentifikasi dan menghapus dead code dengan aman, verifikasi tes di setiap langkah: ekspor, berkas, dependensi, helper, wrapper, re-export, dan kode duplikat dibersihkan tanpa risiko regresi.
---

# Refactor Clean

Mengidentifikasi dan menghapus dead code dengan aman, verifikasi tes di setiap langkah: ekspor, berkas, dependensi, helper, wrapper, re-export, dan kode duplikat dibersihkan tanpa risiko regresi.

Ringkasan orisinal berbahasa Indonesia dari skill `refactor-clean` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/refactor-clean.md`. Demo: `demos/refactor-clean/index.html`.

## Alur kerja

1. Tetapkan baseline tes hijau
2. Deteksi dead code dan dependensi tak terpakai
3. Kategorikan temuan: aman vs hati-hati
4. Loop penghapusan aman dengan tes tiap langkah
5. Konsolidasi duplikat dan laporkan

## Masukan

- Codebase dengan suite tes

## Keluaran

- Codebase lebih ramping
- Laporan penghapusan terverifikasi

## Contoh pakai

Menghapus 14 ekspor tak terpakai dan 3 dependensi mati, tes hijau di tiap langkah.

## Bahan / alat

- Workflow deteksi-kategori-loop
- Aturan penghapusan aman
- agents/openai.yaml

## Jebakan umum

- Menghapus tanpa baseline tes
- Menghapus kode yang dipakai dinamis
- Satu commit raksasa tanpa verifikasi bertahap

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/refactor-clean
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Tidak ada codebase yang dibersihkan; loop amannya yang divisualkan.
