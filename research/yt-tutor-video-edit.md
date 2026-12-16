# Dossier: yt-tutor-video-edit

Tanggal riset: 2026-12-15. Status fidelitas: **partial terhalang**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/yt-tutor-video-edit — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/yt-tutor-video-edit/SKILL.md`
  (1237 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): YouTube tutorial video edit; 0. Paths; 1. Fixed defaults: never ask about these; 2. Confirm-first actions; 3. Edit (per part); 4. Zooms (when he wants them); 5. Write, then report; 6. Subtitles and chapters; 7. Audio, merge, compress.
- Berkas di folder sumber (12): `SKILL.md`, `references/app-formats.md`, `references/rules-example.json`, `scripts/add_zooms.py`, `scripts/build_srt.py`, `scripts/cap_zooms_camera.py`, `scripts/check_edges.py`, `scripts/cleanshot.py`, `scripts/export_transcript_5w.py`, `scripts/fix_names.py`, `scripts/loudmic.py`, `scripts/merge_parts.py`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| scripts SRT, zoom, loudness, merge, compress (tidak dijalankan) | bahan/alat skill | inventaris clone [VERIFIED] |
| references/app-formats.md | bahan/alat skill | inventaris clone [VERIFIED] |
| Default tetap yang tidak ditanyakan | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Alur tutorial YouTube Faiz dari rekaman layar mentah ke video siap unggah: edit proyek Shotbase/Cap/CleanShot X (potong penanda cut, retake, gumaman, rapatkan jeda, zoom prompt), subtitle SRT maks 5 kata, chapter, audio -14 LUFS, gabung bagian, kompresi HEVC. Membutuhkan cap-course-edit yang tidak termasuk. [VERIFIED frontmatter + README sumber]

Alur inti: Terima proyek .shotbase/.cap/.cleanshotvideo → Edit per bagian: potong dan zoom → Tulis, lalu laporkan sebelum render → Subtitle SRT + chapter → Audio -14 LUFS, gabung, kompresi HEVC.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `yt-tutor-video-edit` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/yt-tutor-video-edit/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Dari rekaman mentah ke siap unggah" — Shotbase/Cap/CleanShot · -14 LUFS · HEVC. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/yt-tutor-video-edit/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. cap-course-edit yang dibutuhkan tidak ada di repo; demo adalah papan alur empat tahapnya.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**partial terhalang** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.

## Gelombang 4 video 2026-12-16 (bangun ulang demo + MP4 lokal)

- Sumber dibuka ulang: halaman GitHub publik ter-fetch + clone dangkal
  HEAD `328d3d9cfb0c31adfb540b8ca44fd886a0bb087d` (2026-12-16).
  `SKILL.md` (120 baris) dan `references/app-formats.md` dibaca utuh
  sebagai teks, kepala 9 skrip dibaca; skrip tidak dijalankan,
  teks/kode tidak disalin. `cap-course-edit` terverifikasi tidak ada
  di `skills/` clone; LICENSE root/folder tetap tidak ada.
- Parameter yang kini terverifikasi rinci (sebelumnya hanya ringkasan):
  pad-head 0,35/pad-tail 0,55 `--style keep` tanpa `--silence`,
  AssemblyAI id universal-2, gumaman ≤ −6 dB, kata palsu ASR ≥ 2,4 dtk,
  zoom manual 1,5× pecah > 50 dtk anchor 0..1, chapter ±1/1,5 menit,
  TP ≤ −1,5 dB, HEVC 8 Mbps ≤1440p / 12 Mbps di atasnya SSIM ≥ 0,99,
  gerbang konfirmasi (tulis pertama, volume, hapus, disk < 1,2×),
  perbedaan format Shotbase/Cap/CleanShot X.
- Vonis demo lama: papan 4 kartu generik + highlight urutan, parameter
  hilang, tanpa output nyata/MP4.
- Demo dibangun ulang (`demos/yt-tutor-video-edit/index.html`,
  32.856 byte): meja edit monitor+timeline ZOOM/V1/SRT, transkrip
  sintetis klik potong/pulihkan (44,0 → 40,6 dtk), slider pad, anchor
  zoom klik monitor + pratinjau 1,5× + peringatan > 50 dtk, SRT nyata
  10 cue maks 5 kata dengan aturan regex nama yang bisa diedit +
  chapter + unduhan, panel LUFS/HEVC dengan peringatan clipping,
  tab format aplikasi, 5 gerbang konfirmasi mengunci tulis, laporan
  per bagian + unduh .md. `screenshot.png` katalog diperbarui 1200×800.
- MP4 lokal `demos/yt-tutor-video-edit/example.mp4` (+ `poster.jpg`):
  HEVC 1280×720 24 fps 384 frame 16,000 dtk, loudnorm dua pass
  −28,34 → terukur −14,01 LUFS TP −3,11 dB, decode penuh OK
  [VERIFIED ffprobe/loudnorm]. Frame prosedural + nada sintetis,
  dilabeli bukan ekspor aplikasi asli/cap-course-edit.
- Bukti: `docs/screenshots/video-gelombang4/yt-tutor-video-edit/`
  (sebelum/sesudah desktop+mobile, zoom, penuh laporan, banding,
  contact sheet frame MP4, PERBANDINGAN.md). QA menemukan grid
  blowout mobile (483 > 390) dan memperbaikinya (375).
- Fidelitas tetap **partial terhalang**: cap-course-edit tidak
  termasuk repo, aplikasi/proyek nyata tidak tersedia, skrip sumber
  tidak dijalankan, tanpa lisensi eksplisit. `data/catalog.json`
  tidak diedit; tidak commit/push/deploy.
