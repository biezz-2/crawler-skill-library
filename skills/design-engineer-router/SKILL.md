---
name: design-engineer-router
description: Router yang berjalan di awal setiap tugas desain/UI/motion/copy: memilih skill emil-* (paket design engineering Emil Kowalski) yang relevan dan menjalankan pemeriksaannya tanpa diminta; skill Jakub Krehel jadi opini kedua. Paket emil-* sendiri tidak termasuk repo.
---

# Design Engineer Router

Router yang berjalan di awal setiap tugas desain/UI/motion/copy: memilih skill emil-* (paket design engineering Emil Kowalski) yang relevan dan menjalankan pemeriksaannya tanpa diminta; skill Jakub Krehel jadi opini kedua. Paket emil-* sendiri tidak termasuk repo.

Ringkasan orisinal berbahasa Indonesia dari skill `design-engineer-router` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/design-engineer-router.md`. Demo: `demos/design-engineer-router/index.html`.

## Alur kerja

1. Deteksi tugas desain/UI/motion/copy
2. Petakan ke skill emil-* yang relevan
3. Jalankan pass proaktif yang selalu wajib
4. Ambil opini kedua dari skill Jakub Krehel
5. Teruskan router saat mendelegasikan

## Masukan

- Tugas UI apa pun
- Paket emil-* terpasang (di luar repo)

## Keluaran

- Skill terpilih + hasil pemeriksaannya

## Contoh pakai

Meminta tombol baru: router otomatis menjalankan pemeriksaan motion dan permukaan sebelum kode ditulis.

## Bahan / alat

- Peta skill emil-*
- Opini kedua Jakub Krehel

## Jebakan umum

- Paket emil-* belum terpasang sehingga router kosong
- Melewatkan pass proaktif karena tidak diminta

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/design-engineer-router
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Paket emil-* tidak termasuk repo sumber (dinyatakan README), jadi inti yang dirutekan tidak bisa diverifikasi di sini.
