---
name: grainy-gradient
description: Latar/cover gradien lembut premium: blob warna ter-blur plus lapisan grain halus, pola garis putih tipis opsional, murni HTML/CSS/Canvas tanpa gambar. Palet dan tuning diuji terhadap referensi post asalnya.
---

# Grainy Gradient

Latar/cover gradien lembut premium: blob warna ter-blur plus lapisan grain halus, pola garis putih tipis opsional, murni HTML/CSS/Canvas tanpa gambar. Palet dan tuning diuji terhadap referensi post asalnya.

Ringkasan orisinal berbahasa Indonesia dari skill `grainy-gradient` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/grainy-gradient.md`. Demo: `demos/grainy-gradient/index.html`.

## Alur kerja

1. Pilih palet dari daftar teruji
2. Gambar blob warna, blur besar
3. Tambahkan grain halus di atasnya
4. Pola garis putih tipis bila perlu
5. Cek hasil sebelum kirim: lembut, tidak banding

## Masukan

- Palet warna
- Ukuran cover/latar

## Keluaran

- Latar gradien grainy tanpa berkas gambar

## Contoh pakai

Cover artikel dengan blob ungu-merah muda-oranye dan grain halus, dibuat murni canvas.

## Bahan / alat

- HTML/CSS/Canvas tanpa library
- Palet dari post asal
- examples/index.html di sumber

## Jebakan umum

- Grain terlalu kasar merusak kesan premium
- Blur kurang sehingga blob terlihat sebagai lingkaran
- Banding warna tanpa grain

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/grainy-gradient
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menggambar ulang teknik blob+grain di canvas sendiri; geser slider untuk kekuatan grain.
