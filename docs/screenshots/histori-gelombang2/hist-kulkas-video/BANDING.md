# Banding demo hist-kulkas-video — histori gelombang 2

Tanggal: 2026-12-16. Sumber: `~/workspace/blender-3d-engineering-video/jobs/kulkas/`
— `final/kulkas_final.mp4` diverifikasi ulang hari ini: 36.612.530 byte,
SHA-256 `34ff6898830388dc1a6258e22bf37b024f7c701eb97e7f4a8570e563ffa0255f`
(cocok PRODUCTION_RECORD + katalog), H.264 1080×1920@30, 70,267 dtk, AAC.
Dibaca ulang: katalog slug ini, `research/hist-kulkas-video.md`,
`skills/hist-kulkas-video/SKILL.md`, demo lama, `script.txt` (15 baris),
`words.json` (175 kata), `keywords.txt`, PRODUCTION_RECORD,
ATTRIBUTION_PRODUKSI. Video tidak dipublish ke mana pun; statusnya tetap
menunggu vonis Maringai (belum tonton/dengar penuh).

## Vonis demo lama: hero benar, isi masih peragaan

- `00-sebelum-screenshot-lama.png` — hero frame asli S05 9:16 dan angka
  produksi sudah persis (hasil perbaikan audit 2026-12-15).
- Tetapi hanya 2 still (S01, S05 diulang di hero), caption contoh adalah
  urutan kartu karangan demo ("Ia cuma" bukan narasi; kartu melompat dari
  S01 ke "ke kondensor" S05) dengan timer tetap 620 ms — tidak sinkron
  narasi sama sekali.
- Diagram siklus SVG generik warna karangan (krem/merah/ungu) yang tidak
  ada di video; di video labelnya menempel di scene teal.
- Tidak ada storyboard 15 scene, tidak ada timeline, tidak ada cuplikan
  video yang bisa diputar/didengar, dan status menunggu vonis hanya
  kalimat kecil di paragraf.

## Demo baru

Identitas teal/kuning `#FFD23F` demo lama dipertahankan; bahan diganti
seluruhnya dari final asli.

1. **Banner status di paling atas** — "MENUNGGU VONIS MARINGAI — BELUM
   DIPUBLISH", pelafalan refrigeran/karet + tanpa musik/SFX belum
   terverifikasi telinga.
2. **Storyboard player 9:16** — frame asli diekstrak dari
   `kulkas_final.mp4` (360×640) per scene pada detik kata kuncinya
   (S01 t=3,90 "panas" … S15 t=67,60 "Ia kurir"), caption terbakar asli
   ikut terbawa. Di sampingnya narasi scene dengan sorotan kata mengikuti
   timestamp `words.json` asli (175 kata), kata kunci kuning dari
   `keywords.txt`. Kecepatan 1× persis narasi, 2×/4× berlabel demo.
   Keadaan awal t=3,90: caption frame "panas" = kata tersorot "panas".
3. **example.mp4** — cuplikan asli 0–15,00 dtk (S01–S03) dari final,
   540×960@30 H.264 + AAC 96 kbps, 661.340 byte,
   SHA-256 `35410d83d44bbfa4c306124e9728d50401f6962f8e04ad50282d31e501b20860`.
   Audio narasi asli bisa didengar, termasuk "refrigeran" pertama ±6,66 dtk.
   Berlabel cuplikan, bukan video penuh.
4. **Timeline 15 segmen** — lebar sebanding rentang narasi tiap scene
   (kata pertama–terakhir `words.json`) terhadap 70,267 dtk; klik untuk
   melompat. Jeda antar-scene dan ekor setelah narasi (69,54–70,27 dtk)
   dinyatakan apa adanya.
5. **Storyboard 15 kartu** — frame asli 9:16, rentang waktu, teks persis
   `script.txt`, detik frame, kata kunci; klik kartu melompat ke scene.
6. **Komponen siklus** — bukan lagi SVG karangan: peta kompresor
   S03–S04/S12–S13, kondensor S05–S07, kapiler S08–S09 (bukan expansion
   valve), evaporator S10–S11, klik melompat. Dinyatakan diagram berlabel
   buatan kode; hero Kenney CC0.
7. **Titik cek vonis** — checklist lokal (refrigeran ±6,66/16,24/30,52/39,62,
   karet ±63,26, caption S14 60,40, tanpa musik/SFX, cacat visual diterima);
   tidak disimpan/dikirim, bukan vonis.
8. **Tabel produksi terverifikasi** — hash/ukuran final + master bersih,
   Kenney CC0, render biezz-pc 2.108 frame 37m31d QA 0 anomali, caption,
   encode/loudness.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama.
- `frame-asli-15-scene-contact.jpg` — 15 frame asli hasil ekstraksi
  (label KOMPRESOR/KONDENSOR/PIPA KAPILER/SANGAT DINGIN/MENYERAP PANAS/
  PENGATUR SUHU/KARET PINTU RAPAT/KURIR PANAS terbaca).
- `01-desktop-awal-sinkron-panas.png` — desktop 1200×800 (= screenshot.png
  demo): banner vonis, frame S01 "panas" = sorotan "panas" t=3,90,
  example.mp4 berposter frame asli.
- `02-desktop-storyboard-s08-aktif.png` — storyboard S01–S10, kartu S08
  aktif berbingkai kuning setelah seek 35,20.
- `03-mobile-390-awal.png` — mobile 390px.
- `demos/hist-kulkas-video/screenshot.png` diperbarui 1200×800 via
  `scripts/demo_screenshots.py hist-kulkas-video` (95 KB).

## Verifikasi (Chromium headless shell, CDP)

- Seek kata aktif cocok `words.json`: 0,40→"Kulkasmu", 6,90→"refrigeran",
  12,20→"kompresor", 21,70→"kondensor", 35,20→"kapiler", 57,80→"kompresor",
  63,40→"karet", 67,60→"Ia"; 69,90 = ekor setelah narasi, tanpa kata aktif.
- 15 segmen timeline, 15 kartu; video terbaca 540×960 durasi 15 dtk.
- Klik komponen kapiler → t=33,19 S08 kata "Kemudian".
- Putar 4× selama ±1,6 dtk → t=6,40 S02 (sinkron skala seragam).
- Overflow horizontal: 1440px = −15 (scrollbar), 390px = 0.
- Konsol bersih, tanpa error/exception.
- Screenshot desktop + mobile + storyboard diperiksa visual sendiri:
  tidak ada teks tenggelam/terpotong, tidak ada wilayah kosong janggal,
  poster video tidak lagi kotak gelap kosong.

## Deviasi

1. Storyboard satu frame diam per scene: gerak kamera/animasi di dalam
   scene tidak ditiru; frame diambil pada detik kata kunci dan dilabeli.
2. Hanya 15 detik pertama yang bisa diputar sebagai video (example.mp4
   540×960); video penuh 36,6 MB tidak disalin ke repo. Storyboard bisu —
   suara hanya di cuplikan.
3. Kecepatan default 2× berlabel demo; 1× tersedia persis narasi.
4. Sorotan narasi memakai token `words.json` apa adanya (tanpa tanda baca
   skrip); teks kartu storyboard persis `script.txt` bertanda baca.
5. Frame demo 360×640 JPEG dari 1080×1920 — caption terbakar terbaca,
   detail halus turun.

Status fidelitas: **1:1 dengan deviasi tercatat** — bahan (frame, cuplikan,
timing kata, teks skrip, kata kunci, angka produksi) persis final asli;
presentasi storyboard bukan pemutar 1:1 dan bukan bukti layak publish.
Vonis publish tetap menunggu Maringai menonton/mendengar penuh.
