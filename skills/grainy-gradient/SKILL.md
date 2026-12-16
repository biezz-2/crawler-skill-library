---
name: grainy-gradient
description: Latar/cover gradien lembut premium: blob warna ter-blur plus lapisan grain halus, pola garis putih tipis opsional, murni HTML/CSS/Canvas tanpa gambar. Palet dan tuning diuji terhadap referensi post asalnya.
---

# Grainy Gradient

Latar/cover gradien lembut premium: blob warna ter-blur plus lapisan grain halus, pola garis putih tipis opsional, murni HTML/CSS/Canvas tanpa gambar. Palet dan tuning diuji terhadap referensi post asalnya.

Ringkasan orisinal berbahasa Indonesia dari skill `grainy-gradient` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15; SKILL.md +
examples/index.html dibaca ulang 2026-12-16). Teks/kode sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/grainy-gradient.md`. Demo: `demos/grainy-gradient/index.html`
(dinding 3×2 kartu persegi seperti contoh sumber, kontrol pemeriksaan di
bawahnya).

## Alur kerja

1. Pilih palet dari daftar teruji (enam palet, hanya hue bertetangga)
2. Dasar linear-gradient atas→bawah: terang+sejuk di atas, gelap+hangat di bawah
3. Gambar 4 blob radial-gradient besar di sudut/tepi, blur besar, tepi memudar penuh
4. Tambahkan grain halus di atasnya (tile noise abu-abu, overlay)
5. Pola garis putih tipis bila perlu (sinar, gelombang, kontur, titik, lensa)
6. Cek hasil sebelum kirim: lembut, tidak banding

## Parameter tuning teruji

- Grain: tile 128×128, nilai abu-abu 128±70 (jangan 0–255 penuh),
  `mix-blend-mode: overlay`, opasitas 0,4, skala `devicePixelRatio`
  agar 1 piksel noise = 1 piksel fisik.
- Blob: 85–100% ukuran kartu, fade alpha bertahap ke transparan,
  blur ±18px; warna sejuk di sudut atas, aksen terang di tepi tengah,
  warna hangat tergelap di bawah tepi bawah.
- Dasar: beberapa stop (mis. 0/30/55/78/100%), lantai gelap 15–20% terbawah.
- Pola: stroke putih 0,8px, opasitas ±0,3, mask radial
  `ellipse 50% 46%, transparent 30%, #000 100%` agar tengah bersih.
- Teks cover: putih, tengah, Inter 400, ±8% lebar kartu, maks 2 baris;
  kartu radius 20px, border dalam 0,5px.
- Gerak opsional: drift blob 20–28 dtk; hover spring stiffness 70,
  damping ratio 0,86 (blob ke arah kursor, pola berlawanan, cahaya
  lembut di kursor); mati total pada `prefers-reduced-motion`.

## Masukan

- Palet warna
- Ukuran cover/latar

## Keluaran

- Latar gradien grainy tanpa berkas gambar

## Contoh pakai

Dinding 3×2 cover persegi: ungu-merah muda→oranye-emas, biru-abu→cokelat
pekat, biru kabut→biru laut pekat, biru kabut→hijau tinta,
lavender→ungu tengah malam, abu langit→merah karat.

## Bahan / alat

- HTML/CSS/Canvas tanpa library
- Palet dari post asal
- examples/index.html di sumber

## Jebakan umum

- Grain terlalu kasar (rentang 0–255 penuh) merusak kesan premium
- Blur/fade kurang sehingga blob terlihat sebagai lingkaran
- Hue tidak bertetangga atau lebih dari 3 keluarga hue per kartu
- Warna hangat naik terlalu tinggi bila blob hanya ditaruh di sudut
- Banding warna tanpa grain; teks tak terbaca di area terang

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/grainy-gradient
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks/kode sumber tidak disalin.
- Deviasi demo perpustakaan: implementasi orisinal dengan parameter visual
  contoh sumber; grain PRNG ber-seed agar screenshot reproduksibel;
  urutan pola mengikuti examples/index.html (gelombang kartu 3, kontur
  kartu 4) yang berbeda dari urutan teks SKILL.md; mobile 2 kolom.
  Detail + bukti: `research/grainy-gradient.md`.
