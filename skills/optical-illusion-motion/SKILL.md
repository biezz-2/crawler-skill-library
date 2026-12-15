---
name: optical-illusion-motion
description: Ilusi optik gerak prosedural — peripheral drift, cincin urutan 4 nada (prinsip Kitaoka & Ashida), motion aftereffect; gambar diam yang tampak bergerak, titik fiksasi, kontrol pembuktian (balik urutan, simetris, kontras), peringatan fotosensitivitas. Kandidat galeri Astra @Elizaveta_ai; dossier research/optical-illusion-motion.md.
---

# Optical Illusion Motion

Motion design yang geraknya terjadi di sistem visual penonton,
bukan di file. Tiga mekanisme klasik, digambar prosedural sendiri —
bukan menyalin karya penulis ilusi mana pun.

## Kapan dipakai

Pembuka video/poster interaktif, demo persepsi, halaman edukasi,
loop sosial yang "bergerak" padahal diam. Hindari untuk UI
fungsional dan audiens fotosensitif tanpa peringatan.

## Tiga mekanisme

1. **Peripheral drift** (Fraser & Wilcox 1979; Faubert & Herbert
   1999): unit berulang dengan ramp terang timpang (lonjakan tajam,
   pudar perlahan). Diam di pusat tatapan, merayap di perifer.
2. **Cincin 4 nada** (Kitaoka & Ashida 2003): urutan hitam → abu/
   biru gelap → putih → abu/kuning terang diulang per segmen.
   Arah putaran semu mengikuti urutan nada; warna kendaraan,
   terang yang mengemudi.
3. **Motion aftereffect** (ilusi air terjun): adaptasi gerak nyata
   15–30 dtk, lalu pola diam tampak bergerak berlawanan.

Penjelasan utama drift: tingkat terang diproses dengan jeda
milidetik berbeda; kedip/mikrosakade mengubah jeda jadi sinyal
gerak palsu (Otero-Millan dkk. 2012; Backus & Oruç 2005).

## Alur kerja

1. Pilih mekanisme dulu, bukan gambar keren.
2. Unit kecil berulang, kontras tinggi, urutan terang timpang —
   ramp simetris membunuh drift (sediakan sebagai kontrol bukti).
3. Titik fiksasi + instruksi tatap eksplisit; efek hidup di perifer.
4. Kontrol pembuktian: balik urutan (arah berbalik), turunkan
   kontras (efek melemah), bekukan adaptasi.
5. Uji pada ukuran tampil sebenarnya; terlalu kecil/besar melemah.
6. Peringatan fotosensitivitas + tombol berhenti selalu ada.
7. Hormati prefers-reduced-motion untuk bagian yang benar-benar
   beranimasi.

## Parameter acuan demo entri ini

- Drift: 6 cincin × 3 gelang, 28 segmen, ramp sawtooth 7 langkah,
  cincin tetangga arah berlawanan, slider kontras 15–100%.
- 4 nada: 12 cakram × 3 gelang, 16 segmen, nada #111/#2e4a8a/
  #fff/#f2e39a, arah bergantian per gelang.
- Aftereffect: 6 gelang × 24 sektor berputar 15 dtk, lalu uji diam.

## Output

- Satu halaman/canvas interaktif + penjelasan mekanisme.
- Varian statis (poster) tetap bekerja untuk drift/4 nada.

## QA / verifikasi

- Tatap titik fiksasi 10 dtk: perifer bergerak, pusat diam.
- Balik urutan membalik arah; simetris menghentikan drift.
- Sebagian orang tidak melihat efek — catat sebagai variasi normal,
  bukan kegagalan; jangan "memperbaiki" dengan animasi nyata.
- Peringatan fotosensitivitas tampil sebelum pola.

## Jebakan umum

- Menyalin karya ilusi penulis (mis. rotating snakes asli Kitaoka)
  alih-alih menggambar susunan sendiri dari prinsipnya.
- Mengklaim gambar diam "beranimasi" tanpa kontrol pembuktian.
- Kontras rendah/pola terlalu besar → efek hilang, lalu ditambal glow.
- Tanpa titik fiksasi, penonton menatap pola dan menyimpulkan rusak.

## Lisensi & atribusi

Kandidat: @Elizaveta_ai di galeri Astra, metadata saja (deskripsi
terpotong, tanpa prompt) — karyanya tidak disalin. Teknik dari
literatur publik di dossier. Fidelitas: partial terhalang.
