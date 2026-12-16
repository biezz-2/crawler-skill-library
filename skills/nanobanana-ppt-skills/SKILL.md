---
name: nanobanana-ppt-skills
description: Buat deck slide 16:9 utuh dari dokumen dengan gambar AI per slide (Nano Banana Pro / Gemini 3 Pro Image Preview), dua gaya bawaan gradient-glass dan vector-illustration, transisi video antar-slide Kling AI, pemutar HTML interaktif berkunci keyboard, dan ekspor video utuh FFmpeg. Ringkasan kata sendiri dari op7418/NanoBanana-PPT-Skills (MIT, 歸藏); dossier research/nanobanana-ppt-skills.md.
---

# NanoBanana PPT Skills

Deck yang bergerak: dokumen dianalisis jadi rencana slide, tiap slide
di-generate sebagai gambar 16:9 utuh (bukan template diisi teks), lalu
antar-slide dijembatani klip transisi video. Hasilnya pemutar HTML
interaktif dan/atau satu video MP4 — bukan file .pptx.

## Kapan dipakai

Presentasi visual-heavy: peluncuran produk, pitch kreatif, laporan data,
cerita merek, pelatihan. Bila yang dibutuhkan file PowerPoint yang bisa
diedit per teks, ini bukan alatnya — keluaran gambar + HTML + MP4.

## Input yang dibutuhkan

- Dokumen sumber atau isi deck; jumlah halaman (5 ≈ 5 menit, 5–10 ≈ 10–15
  menit, 10–15 ≈ 20–30 menit, 20–25 ≈ 45–60 menit menurut repo).
- Pilihan gaya: `gradient-glass` (kaca gradien aurora, bento, objek 3D;
  teknologi/bisnis/data) atau `vector-illustration` (vektor datar garis
  hitam, krem retro; edukasi/kreatif/merek hangat), atau file gaya kustom.
- Resolusi 2K (2752×1536, default praktis) atau 4K (5504×3072).
- `GEMINI_API_KEY` wajib; `KLING_ACCESS_KEY` + `KLING_SECRET_KEY` hanya
  untuk transisi video. Python 3.8+, `google-genai pillow python-dotenv`,
  FFmpeg untuk video. Setujui anggaran API sebelum generate massal.

## Alur kerja

1. **Analisis + rencana.** Ekstrak poin inti dokumen, susun
   `slides_plan.json`: `title`, `total_slides`, `slides[]` berisi
   `slide_number`, `page_type` (`cover`/`content`/`data`), `content`
   (judul + poin/data persis yang harus tampil). Tipe halaman menentukan
   komposisi gaya: sampul objek besar + judul, isi bento/pita ilustrasi,
   data belah layar + visualisasi.
2. **Generate gambar.** `generate_ppt.py --plan … --style styles/<gaya>.md
   --resolution 2K`. Periksa tiap slide: teks terbaca dan benar ejaannya,
   angka data persis, gaya konsisten antar-slide. Ulangi slide yang meleset
   sebelum lanjut ke video — transisi mengunci gambar awal/akhirnya.
3. **Prompt transisi (wajib lewat Claude Code menurut README).** Analisis
   pasangan slide berurutan, tulis
   `transition_prompts.json`: bagaimana elemen visual bergerak dari slide
   ini ke berikutnya (objek membesar jadi latar, kartu meluncur, warna
   bergeser). Transisi yang baik melanjutkan logika isi, bukan efek acak.
4. **Generate transisi.** `generate_ppt_video.py --slides-dir … --output-dir
   … --prompts-file …` (mode `professional`/`creative`, `--duration`
   default 5 detik). Hasil: video pratinjau loop slide pertama, klip
   transisi tiap pasangan, `video_index.html`, `full_ppt_video.mp4`.
5. **Putar / ekspor.** Pemutar: slide pertama pratinjau loop; →/↓ memutar
   transisi lalu menampilkan slide tujuan; ←/↑ kembali langsung; Home/End
   ujung deck; Spasi jeda; H sembunyi kontrol; ESC layar penuh. Video utuh
   FFmpeg: pratinjau + transisi + slide statis 2 detik bergantian,
   1920×1080 24 fps H.264, letterbox menjaga rasio.
6. **Mode skill.** Pasang repo ke `~/.claude/skills/ppt-generator`
   (`install_as_skill.sh`), panggil `/ppt-generator-pro` atau bahasa alami;
   agen bertanya gaya/halaman/resolusi lalu menjalankan langkah 1–5.

## Parameter acuan (README repo)

- 2K 2752×1536 ~2,5 MB/halaman; 4K 5504×3072 ~8 MB/halaman (klaim repo:
  ~30 dan ~60 detik/halaman — belum terverifikasi di sini).
- Video 1920×1080 24 fps; statis 2 detik/slide; transisi default 5 detik.
- `.env` dicari: direktori skrip → naik mencari root proyek (`.git`/`.env`)
  → `~/.env` → env sistem. `.env` ada di `.gitignore` repo; jangan commit
  `.env`, jangan hardcode/tulis kunci ke rencana/log.
- PDF: buka pemutar gambar `index.html`, cetak browser (Cmd/Ctrl+P) →
  simpan PDF. Komersial: ikuti syarat Google AI + Kling.

## Output

- `outputs/<timestamp>/images/` + `index.html` (pemutar gambar) +
  `prompts.json`; versi video: `videos/`, `video_index.html`,
  `full_ppt_video.mp4`. PDF bisa lewat cetak browser pemutar gambar.
- Contoh lokal library: `demos/nanobanana-ppt-skills/example.mp4`
  (33 dtk, 1920×1080, 24 fps; pratinjau 5 dtk + (transisi 5 + statis
  2)×4) dirender prosedural dari demo — struktur sama, bukan hasil
  Nano Banana/Kling.

## QA / verifikasi

- Baca semua teks di gambar hasil generate; model gambar bisa salah eja —
  angka dan nama wajib persis rencana.
- Konsistensi gaya: palet, objek jangkar, dan tipografi antar-slide.
- Transisi mendarat persis di slide tujuan; tidak ada elemen melompat.
- Video utuh: urutan pratinjau/transisi/statis benar, audio (bila ditambah)
  tidak dijanjikan repo.

## Jebakan umum

- Mengharap .pptx editable; ini deck gambar. Teks final harus benar sejak
  rencana karena tidak bisa diedit sesudahnya selain generate ulang.
- Transisi tanpa prompt pasangan yang spesifik menghasilkan morph generik.
- 4K untuk semua halaman membengkakkan waktu/biaya; 2K cukup untuk layar.
- Syarat pakai keluaran mengikuti Google AI + Kling, bukan hanya MIT repo.

## Lisensi bahan

Repo MIT (Copyright (c) 2026 歸藏). Ringkasan ini kata sendiri; prompt gaya
repo diringkas, tidak disalin utuh. Dossier: `research/nanobanana-ppt-skills.md`.
Fidelitas: 1:1 dengan deviasi tercatat.
