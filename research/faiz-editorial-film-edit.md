# Dossier: faiz-editorial-film-edit

Tanggal riset: 2026-12-15; dibangun ulang gelombang 4 video 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (identitas, alur, parameter
gaya, dan grammar visual skill direplikasi dalam demo orisinal; teks/kode/aset
sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/faiz-editorial-film-edit
  — clone dangkal 2026-12-15 (HEAD saat itu `b5f7deb`), dibuka ulang 2026-12-16
  clone dangkal sparse HEAD repo `328d3d9`, folder skill 39 MB / 71 berkas
  [VERIFIED]. Kode/skrip sumber tidak dijalankan; dibaca sebagai teks.
- Dibaca penuh: `README.md`, `SKILL.md`, `references/style-guide.md`,
  `references/reference-map.md`, `templates/style.json`,
  `templates/timeline.example.json`, `templates/captions_config.example.json`;
  judul bagian `pipeline.md`, `revision-checklist.md`, `first-time-setup.md`;
  kepala `sfx/library.json`.
- Dilihat sebagai gambar: frame sheet `DduIcDJI3vP_contact/dense` (kata besar
  menumpuk di belakang presenter, split B&W), `DeL0qoEvYmD_contact`
  (tipografi lembut mengelilingi figur), foto `eye_collage.png` dan
  `computer_paper_collage.png`. Aset itu tidak disalin ke repo.
- Struktur SKILL.md: Editorial edit (raea engine); 0. First time? Start here;
  0b. Project interview (3 ronde); 1. Study the style; 2. Build the edit;
  2b. Other formats (9:16, 4:5, 5:4); 3. Check the export itself; 4. Deliver;
  Rules. Syarat: macOS Apple Silicon, raea GPU, font Helvetica Neue/Didot/Menlo.
- Berkas folder sumber: `engine/` (check_env, setup, init_project, transcribe,
  build_captions, make_masks, prep, edit.tsx, sfx_cut, build_sfx, make_format,
  deliver, look, models YuNet MIT), `references/` (style guide, reference map,
  pipeline, revision checklist, first-time setup, implementation guide,
  4 foto, 4 video + 8 frame sheet, media-manifest), `sfx/` 24 klip,
  `templates/` (style, timeline, captions, sfx config).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| engine/ (caption, SFX, mask, transcribe, format) | bahan/alat skill | inventaris clone [VERIFIED] |
| Model wajah YuNet (MIT) | bahan/alat skill | inventaris clone [VERIFIED] |
| Style guide + reference map + checklist revisi | bahan/alat skill | dibaca penuh 2026-12-16 [VERIFIED] |
| templates/style.json (parameter gaya) | bahan/alat skill | dibaca penuh; nilai dipakai di demo [VERIFIED] |
| 39 MB aset referensi di sumber (tidak disalin) | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mengedit video talking-head jadi film editorial arsip lembut: B-roll arsip B&W
terang, kolase kertas sobek, split presenter, teks kinetik di belakang
presenter, grain dan bloom ringan, caption bertiming kata, SFX transisi,
dirender GPU dengan raea. Ucapan, urutan klip, durasi, dan format sumber
tetap sama. [VERIFIED frontmatter + README sumber]

Alur inti: pengguna pertama setup dulu → wawancara proyek 3 ronde tiap edit
baru (footage/platform/caption; pesan/ejaan/B-roll/aset; SFX/mask) → pelajari
gaya dari referensi → bangun edit (transkrip per kata, timeline.json, mask,
test stills, SFX, render) → format 9:16/4:5/5:4 dari master disetujui →
periksa ekspor itu sendiri frame demi frame → deliver MP4 + proyek + SRT +
CREDITS.md.

Parameter gaya kunci (templates/style.json): palet ink/cream/paper/ochre/
oxide; B&W black 0,075 white 0,955 gamma 0,86; bloom threshold 0,72 amount
0,16; grain insert 0,034 / collage 0,028 / presenter 0,011 pola baru tiap
frame; gerak teks masuk 0,38 dtk keluar 0,22 dtk stepped 12 fps; split masuk
0,42 dtk keluar 0,36 dtk; caption ukuran 50 @1440 di y 0,905 aksen serif
italic; tiga peran font Helvetica Neue / Didot / Menlo.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone] —
entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin; model
YuNet di engine/models berlisensi MIT (LICENSE.yunet.txt) [VERIFIED].
README sumber menegaskan video/foto referensi adalah karya kreator lain
untuk studi gaya saja, tanpa lisensi pakai ulang; lisensi 24 klip SFX tidak
terverifikasi. Karena itu tidak ada aset referensi yang masuk demo/MP4.

Atribusi: skill `faiz-editorial-film-edit` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills).

## Demo yang dibangun ulang (`demos/faiz-editorial-film-edit/`)

Gelombang 4 (2026-12-16) mengganti papan cerita empat kotak generik dengan
film editorial 18 detik yang bisa diputar, `render(t)` deterministik:

1. Presenter + kata kinetik di belakangnya (sans bold + serif italic,
   teroklusi kepala), 0–3,6 dtk.
2. Split panel CRT arsip B&W terang masuk 0,42 dtk, judul panel
   "*era* MESIN", kredit mono, 3,6–7,2 dtk.
3. B-roll mesin tik B&W layar penuh, kata serif bertumpuk, numeral "3"
   berlanjut melintasi potongan, 7,2–10,8 dtk.
4. Kolase kertas sobek krem/oker, kartu foto B&W, garis registrasi merah,
   10,8–14,4 dtk.
5. Kata mengelilingi presenter + label kartu, 14,4–18 dtk.

Caption bertiming kata (aksen serif italic, y 0,905), grain canvas seed
indeks frame per scene, bloom, SFX sintesis WebAudio (toggle), scrub +
tombol scene, format 16:9/9:16/4:5/5:4 (split jadi cut penuh di portrait),
panel alur kerja + tabel parameter style.json + deviasi + lisensi.
Semua gambar SVG prosedural orisinal; teks dan suara orisinal.

MP4 lokal `example.mp4`: 960×540 @24 fps, 18,000 dtk, 3.809.236 byte,
H.264 + AAC SFX sintesis (tanpa ucapan), sha256
`01f2cd94393f58725e38f6c041ada8f84eda8466eaba672621524145b01a5544`,
decode penuh OK. Screenshot `screenshot.png` 1200×800 dari demo lokal.
Bukti banding: `docs/screenshots/video-gelombang4/faiz-editorial-film-edit/`
(sebelum/sesudah desktop+mobile, contact sheet 9 frame MP4, PERBANDINGAN.md).

## Deviasi dari 1:1 + alasan

1. Mesin raea (macOS/GPU), mask BiRefNet, face-tracking YuNet, transkrip
   AssemblyAI, dan ±39 MB aset referensi tidak disalin/dijalankan (lisensi
   tidak eksplisit; README sumber melarang memakai referensi ke dalam edit).
   Urutan lapis latar → teks → presenter meniru hasil mask.
2. Presenter, ruang, arsip CRT/mesin tik, dan kolase ilustrasi SVG
   prosedural orisinal, bukan footage/foto arsip; tidak ada suara ucapan,
   caption menampilkan naskah demo, SFX disintesis.
3. Font Helvetica Neue/Didot/Menlo diganti padanan lokal Liberation
   Sans/Serif/Mono di Linux (substitusi dicatat sesuai style guide sumber).
4. Reframe format lain CSS, bukan face-tracking; grain overlay canvas dan
   bloom gradien+blur adalah pendekatan visual parameter style.json, bukan
   pipeline Python/raea sumber.
5. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali istilah
   teknis dan angka parameter yang memang harus persis.

## Yang tidak terverifikasi

- Runtime raea/engine sumber tidak dijalankan (butuh macOS Apple Silicon);
  klaim render 105 dtk 1440p60 dalam 1–4 menit di M5 adalah klaim README.
- Kepemilikan hak aset pihak ketiga di folder sumber tidak diaudit di luar
  berkas lisensi yang ada; lisensi SFX dinyatakan sumber sendiri belum
  terverifikasi.
- Gerak dinilai dari frame sheet contact/dense, bukan memutar MP4 referensi
  penuh (file video sumber tidak diproses).

## Status fidelitas

**1:1 dengan deviasi tercatat** — grammar visual, scene, parameter gaya,
timing gerak/caption, dan alur kerja setia pada SKILL.md + style guide +
style.json yang dibaca dan frame sheet yang dilihat; runtime/aset sumber
diganti replikasi orisinal yang dinyatakan terbuka.
