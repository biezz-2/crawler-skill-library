# Deep Dive — Blender Lost Architecture (Crystal Palace @Dimillian)

Status fidelitas: **partial terhalang** — item galeri hanya metadata;
video sumber tidak ditonton dan tidak dibandingkan frame-nya, prompt
penulis tidak ada. Yang dibangun: workflow rekonstruksi dari sumber
sejarah publik + demo prosedural orisinal, bukan rekreasi scene penulis.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] https://gpt6-3-library.vercel.app/data.json — meta
  updated 2026-12-13, count 528. Item @Dimillian (Thomas Ricouard),
  2026-12-11 21:16, kategori motion/blender_render, judul "Welcome to
  GPT-6.3 Astra!", deskripsi: "reconstruction of the destroyed Crystal
  Palace in London… one of the most impressive Blender scenes I ever
  saw a model build", prompt kosong (ps=none), tools Blender, durasi
  60,0 dtk, 3840×1608, views 855.090, likes 7.020 (angka data situs).
- [VERIFIED] research/astra-gallery.md — kandidat gelombang dua #4.
- [VERIFIED via hasil pencarian] Britannica, Crystal Palace:
  https://mendel-dev.dev-ext.britannica.com/print/article/145293 —
  Paxton, Great Exhibition 1851, badan 1.848×408 kaki, transept
  108 kaki, dibangun ulang Sydenham 1852–54, terbakar 1936.
- [VERIFIED via hasil pencarian] Wikipedia, The Crystal Palace:
  https://en.wikipedia.org/wiki/The_Crystal_Palace — besi cor + kaca,
  293.000 pane Chance Brothers, selesai 39 minggu, modul 24×24 kaki
  dari pane 10×49 inci, atap ridge-and-furrow, transept melengkung
  menaungi elm; dimensi akhir disebut 1.848×456 kaki (beda dari
  Britannica 408 — dicatat, tidak dirata-rata).
- [VERIFIED via hasil pencarian] Blender Artists, arrays/mirrors
  pilar bangunan: https://blenderartists.org/t/using-arrays-and-mirrors-to-make-pillars-for-a-building/1195227
  dan Evermotion making-of (camera matching referensi, linked
  duplicate Alt+D, array): https://evermotion.org/tutorials/show/8645/making-of-art-deco-bedroom
  — dasar workflow, diringkas kata sendiri.
- [GUESS — tidak terverifikasi] Model "GPT-6.3 Astra", siapa yang
  membangun scene, berapa lama, dan isi video 60 dtk itu.

## Bahan persis

- Metadata item di atas; tidak ada prompt, tidak ada file .blend,
  tidak ada frame yang diambil.
- Fakta bangunan: Paxton; Hyde Park 1851; modul bay 24 kaki dari
  pane 49 inci → segitiga atap alas 4 kaki → gable 8 kaki → 3 unit
  = 24 kaki; 77 bay; transept 3 bay melengkung di atas elm;
  Sydenham 1854–1936 terbakar 30 Nov 1936.

## Parameter demo (terukur dari demo sendiri)

- Canvas 920×520 prosedural, offline, tanpa CDN/aset.
- 77 bay digambar per kolom; 3 tier bertingkat; transept lengkung
  + 9 rusuk + elm; ridge-and-furrow zigzag per setengah bay.
- Mode: referensi sejarah (sepia #e8dcc0/#5a4632), wireframe
  (biru #10222e/#6fd3e7), render (kaca rgba(190,228,238,.55),
  besi #274b47). Slider tahap 0–100% = 0–77 bay, transept muncul
  ≥30 bay; tombol putar pembangunan; seret = parallax ±46 px.

## Lisensi

Video/scene @Dimillian milik penulis, tidak disalin. Bangunan
1851 dan fakta sejarahnya publik; demo gambar orisinal. Britannica/
Wikipedia diringkas faktual dengan atribusi.

## Yang tidak terverifikasi

- Isi, kualitas, dan proses scene Blender penulis.
- Lebar persis (408 vs 456 kaki antar-sumber; demo memakai siluet).
- Klaim model Astra dan angka views/likes X.

## Deviasi dari 1:1 + alasan

1. Bukan scene Blender: demo canvas 2D prosedural agar satu file
   offline; workflow Blender ditulis sebagai skill.
2. Panel kaca per bay, bukan 293.000 pane; proporsi disederhanakan
   agar terbaca 920 px.
3. Tahap pembangunan adalah urutan modul didaktis, bukan klaim
   urutan kerja penulis.

## Status fidelitas

**partial terhalang** — sebab persis: sumber hanya metadata galeri,
video/prompt/file penulis tidak terjangkau untuk dibandingkan.

## Audit 1:1 2026-12-15

Data galeri dibuka ulang: item @Dimillian persis metadata di atas
(60,0 dtk, 3840×1608, prompt kosong). Wikipedia dibuka ulang:
denah 1.848×456 kaki = grid 77×19 modul, lengkung transept 72 kaki
lebar dengan puncak 168 kaki (51 m), 16 rusuk transept komponen
besar terakhir. Demo lama salah label "tinggi transept 33 m /
108 kaki" — diperbaiki ke 51 m/168 kaki, rusuk kini dirangkai
terakhir pada slider, atap ridge-and-furrow digambar pita segitiga
bukan gerigi. Vonis tetap **partial terhalang**: video penulis
tidak disalin/ditonton untuk perbandingan frame.
