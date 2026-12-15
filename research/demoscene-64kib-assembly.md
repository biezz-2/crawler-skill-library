# Deep Dive — Demoscene 64 KiB Assembly ARM (@0x00B1)

Status fidelitas: **1:1 dengan deviasi tercatat** — disiplin dan teknik
size-coding 64k intro direkreasi sebagai intro prosedural canvas +
meter anggaran; bukan ARM assembly dan bukan file 64 KiB. Kode sumber
intro penulis tidak tersedia.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] Galeri Astra `data.json` (https://gpt6-3-library.vercel.app/data.json):
  item id `2131492760255369600`, @0x00B1 (Allen Goodman), 2026-12-11
  22:54, kategori motion/demoscene, judul "64 KiB ARM-assembly demo",
  deskripsi galeri: penulis bilang agen menulis demo 64 KiB one-shot
  seluruhnya dalam ARM assembly untuk M5 dan menulis assembly lebih
  baik dari penulisnya. Durasi 38,4 dtk, 1280×720, tag Shaders, prompt
  kosong (`ps: none`), views 591.364 / likes 8.749 (angka situs, belum
  terverifikasi ke X).
- [VERIFIED dari hasil pencarian 2026-12-15] Wikipedia "Demoscene":
  kategori intro lazim 64k (65.536 byte) dan 4K (4.096 byte); 64K intro
  memakai executable compression dan procedural generation (sintesis
  suara, mesh, tekstur, animasi prosedural).
- [VERIFIED dari hasil pencarian] code198x.com "Size Coding": fr-08
  .the .product (farbrausch) menang PC 64K The Party Des 2000, versi
  party tepat 65.536 byte; semua tekstur digenerate; musik synth kb
  tanpa sampel; .kkrieger menyimpan langkah artis; Elevated: landscape
  dari height function 16 lapis noise, satu shot kamera 8 byte;
  checkerboard dari XOR bit koordinat; packer pucrunch/Exomizer (C64),
  kkrunchy (64K Windows), Crinkler (4K/1K Windows).
- [VERIFIED dari hasil pencarian] mrscandrett.github.io "The
  Demoscene": 64k intro = 65.536 byte; frame 1080p mentah 6.220.800
  byte ≈95× batas; plasma/scroller/tunnel dari jumlah gelombang sinus;
  mesin lama memakai tabel sinus precomputed.
- [GUESS — tidak terverifikasi] Model "GPT-6.3 Astra", klaim one-shot,
  "assembly lebih baik dari penulisnya", isi visual intro asli (video
  tidak ditonton), apakah file benar ≤65.536 byte dan platform persis
  M5 yang dimaksud.

## Bahan persis

- Batas kategori: 64 KiB = 65.536 byte executable self-contained.
- Metode komunitas: generate-don't-store (tekstur/mesh/musik/animasi
  prosedural), tabel sinus, synth+skor, executable compression,
  assembly tangan hemat byte.
- Tidak ada prompt/kode penulis yang dibagikan; teknik diambil dari
  dokumentasi komunitas publik di atas, bukan dari intro @0x00B1.

## Parameter terukur (demo)

- Canvas 320×200 diskalakan pixelated; tabel sinus 1024 entri; palet
  256 warna dari tiga sinus fase-geser.
- Plasma: v = sin(x)+sin(y)+sin(x+y)+sin(radial) beda skala/waktu.
  Tunnel: sudut+900/radius → checker XOR, shading 1−r/260, pusat
  bergerak sinus. Starfield 220 bintang proyeksi 1/z + scroller teks
  bergelombang sinus. FPS ditampilkan dari hitungan frame nyata.
- Meter anggaran contoh: kode 38% / synth 24% / generator 18% /
  tabel+data 12% / unpacker 8% (proporsi ilustratif demo, dinyatakan
  begitu di skill — bukan data intro penulis).
- Warna: latar `#07090f`, aksen `#39ff88`, amber `#ffb02e`, cyan
  `#35d3ff`.

## Lisensi

Teknik size-coding pengetahuan komunitas terdokumentasi publik; intro
tertentu (fr-08, .kkrieger, Elevated) milik grupnya — disebut sebagai
preseden dengan atribusi, kode/asetnya tidak disalin. Video item milik
@0x00B1, tidak disalin. Demo orisinal.

## Yang tidak terverifikasi

- Isi, ukuran file, dan kode intro asli; klaim one-shot dan mutu
  assembly; model galeri.
- Proporsi anggaran byte intro mana pun secara umum — meter demo
  ilustratif.

## Deviasi dari 1:1 + alasan

1. Canvas JavaScript menggantikan ARM assembly (tidak ada kode sumber,
   target M5 tidak tersedia di sini); prinsip proseduralnya sama.
2. File demo tidak dibatasi 65.536 byte; meter menunjukkan anggaran,
   bukan ukuran demo.
3. Efek klasik komunitas (plasma/tunnel/scroller) menggantikan isi
   intro penulis yang tidak diketahui.
4. Tanpa musik synth di demo (fokus visual + anggaran); teknik musik
   didossier di skill.

## Status fidelitas

**1:1 dengan deviasi tercatat** — sesuai bahan yang dibuka: batas
64 KiB dan teknik size-coding terdokumentasi; klaim item sendiri tetap
belum terverifikasi dan dinyatakan begitu.
