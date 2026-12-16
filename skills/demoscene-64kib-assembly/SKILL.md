---
name: demoscene-64kib-assembly
description: Buat intro demoscene 64 KiB (65.536 byte) dengan disiplin size-coding - semua visual dan musik digenerate prosedural saat jalan, tabel sinus, executable compression, dan assembly tangan hemat byte (ARM/AArch64 pada item sumber). Berdasarkan item galeri Astra @0x00B1 dan teknik komunitas demoscene terdokumentasi; dossier research/demoscene-64kib-assembly.md.
---

# Demoscene 64 KiB Assembly

Kategori 64k intro: executable maksimal **65.536 byte** berisi seluruh
presentasi audiovisual. Satu frame 1080p mentah saja 6.220.800 byte
(±95× batas), jadi tidak ada yang disimpan sebagai hasil akhir — program
menyimpan *resep*: rumus tekstur, generator mesh, synth musik, dan
jadwal adegan, lalu memasaknya saat jalan. Item sumber mengklaim
seluruhnya ditulis dalam ARM assembly untuk chip M5.

Atribusi sumber: @0x00B1 (Allen Goodman), item galeri Astra
2026-12-11, video 38,4 dtk 1280×720. Klaim "one-shot" dan model
galeri belum terverifikasi; kode sumber intro tidak dibagikan.

## Kapan dipakai

Latihan disiplin ukuran ekstrem, intro/part demo, karya sizecoding,
atau mempelajari optimasi assembly per byte. Bukan format produk:
batas 64 KiB adalah aturan kompetisi demoparty, bukan kebutuhan teknis
modern — nilainya di disiplin kreatifnya.

## Input yang dibutuhkan

- Target platform pasti (mis. macOS ARM64/M5, Windows x86, Linux) —
  aturan ukuran dan unpacker beda per platform.
- Assembler + linker target (clang/llvm-mc untuk AArch64), alat ukur
  ukuran file final, dan anggaran byte tertulis sebelum mulai.
- Rencana adegan: urutan efek, durasi, transisi, musik — semua harus
  muat di anggaran sebelum kode ditulis.

## Anggaran dulu, kode kemudian

Pecah 65.536 byte sebelum baris pertama (kode efek, synth+skor,
generator, tabel, unpacker) dan ukur file final tiap iterasi — yang
dihitung kompetisi adalah byte file executable, bukan kode sumber.
Demo library membuktikannya harfiah: satu file HTML/JS 19.957 byte
mentah (8.626 gzip) berisi intro penuh 38,4 detik.

## Teknik inti (terdokumentasi komunitas)

1. **Generate, jangan simpan.** Tekstur, mesh, animasi, musik
   disintesis saat startup dari parameter kecil. Preseden: fr-08
   (.the .product, farbrausch, menang PC 64K The Party 2000, tepat
   65.536 byte) — semua tekstur digenerate, musik dimainkan synth
   perangkat lunak kb yang "tidak bisa memainkan sampel sama sekali".
   .kkrieger menyimpan langkah artis, intro mengulanginya saat startup.
2. **Tabel sinus.** Hitung 256–1024 nilai `sin()` sekali, lookup tiap
   piksel/frame. Plasma, tunnel, scroller bergelombang, dan kamera
   melayang semuanya jumlah gelombang sinus beda skala/kecepatan.
3. **Efek per piksel dari rumus.** Plasma (jumlah sinus x/y/diagonal/
   radial), tunnel (sudut+1/radius → koordinat tekstur), starfield
   (proyeksi 1/z), checkerboard dari XOR bit koordinat. Satu ekspresi
   bisa menggantikan satu tekstur utuh.
4. **Musik = synth + skor.** Osilator + envelope + pola nada terkompresi;
   sampel audio tidak muat di batas mana pun di bawah 64K.
5. **Executable compression.** File = data terpaket + unpacker kecil
   yang mengembang ke memori lalu jalan. Windows: kkrunchy (64K),
   Crinkler (4K/1K). Tulis kode agar mudah dikompresi: pola berulang,
   konstanta mirip, hindari data acak.
6. **Assembly hemat byte.** Pilih instruksi terpendek, muat konstanta
   dengan immediate hemat, gabung loop, pakai ulang register dan
   subrutin, hindari prolog/epilog yang tidak perlu. Di AArch64
   instruksi tetap 4 byte — hematnya dari jumlah instruksi dan data
   yang tidak perlu ada, bukan panjang encoding.

## Alur kerja

1. Tulis anggaran byte + daftar adegan/efek/musik.
2. Prototipe efek di bahasa cepat (canvas/shader) untuk membuktikan
   rumus dan palet; kunci parameter.
3. Port ke assembly target per efek, ukur ukuran tiap efek terpisah.
4. Synth musik: osilator, envelope, skor pola; sinkron adegan ke
   posisi skor (beat), bukan jam dinding.
5. Rangkai timeline, kompres executable, ukur file final ≤65.536.
6. Uji di mesin target bersih: startup (waktu generate), frame rate,
   akhir intro bersih tanpa crash.

## Parameter acuan

- Batas: 64 KiB = 65.536 byte; kategori tetangga 4K = 4.096 byte.
- Item sumber: 38,4 dtk, ARM assembly, chip M5 (klaim penulis).
- Demo library: intro satu file 19.957 byte (<65.536), canvas
  1280×720, timeline 38,4 dtk = 24 bar @150 BPM, tujuh adegan
  (boot, plasma+copper, tunnel XOR, rotozoomer, starfield+3D+
  scroller, vector balls, end card), musik synth WebAudio nol
  sampel, tabel sinus 1024 entri, nol aset tersimpan.

## QA / verifikasi

- `wc -c` file final ≤ 65.536 — satu-satunya angka yang menentukan.
- Jalan di mesin target tanpa file pendamping (self-contained).
- Frame rate stabil; waktu generate awal diterima (progress bar bila
  perlu, pola fr-08/.kkrieger).
- Musik dan adegan tetap sinkron sampai akhir.

## Jebakan umum

- Menghitung ukuran kode sumber, bukan executable final terkompresi.
- Data acak/tabel besar yang tidak terkompresi memakan anggaran.
- Mengklaim "assembly" padahal sebagian besar data/library — catat
  jujur komposisi file.
- Efek bagus di prototipe tapi rumus-nya mahal per piksel di CPU target.

## Lisensi bahan

Teknik size-coding adalah pengetahuan komunitas demoscene
terdokumentasi publik (Wikipedia, code198x, pouët); karya intro
tertentu milik grupnya masing-masing — pelajari tekniknya, jangan salin
kode/aset intro orang. Demo library orisinal. Dossier:
`research/demoscene-64kib-assembly.md`. Fidelitas: 1:1 dengan deviasi tercatat.
