# Dossier: nanobanana-ppt-skills

Penulis sumber: 歸藏 (op7418). Sumber: https://github.com/op7418/NanoBanana-PPT-Skills
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan
terverifikasi penuh — tidak ada perbandingan screenshot/frame keluaran repo vs demo,
dan tidak ada panggilan API berbayar yang dijalankan).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| Clone `--depth 1` repo ke `/tmp/wave2/nanobanana-ppt-skills`, dibaca teksnya saja (README.md 23.761 byte, styles/gradient-glass.md, styles/vector-illustration.md, daftar file) | 2026-12-15 | Terbuka penuh. Kode tidak dijalankan/dipasang (peringatan keamanan sistem atas konten clone: baca teks polos saja). |
| Pos X Lunar (@LunarResearcher) via dossier `research/antigravity-nano-banana-3.md` | 2026-12-15 | Repo #9 dari 16: "deck + video transisi" (ringkasan temuan browser gelombang itu). |
| Pencarian web pendukung (powerpoint.md, aipptskill.com) | 2026-12-15 | Konfirmasi silang: keluaran HTML+PNG, bukan .pptx; transisi Kling + FFmpeg. Bukan sumber primer. |

## Bahan persis penulis (dari README repo)

- Versi 2.0.0 (2026-01-11; v1.0.0 2026-01-09), Python 3.8+, lisensi MIT, pencipta 歸藏.
- Alur: analisis dokumen → ekstrak poin inti → rencanakan struktur deck
  (`slides_plan.json`: title, total_slides, slides[] berisi slide_number,
  page_type cover/content/data, content) → generate gambar slide 16:9 dengan
  Google Nano Banana Pro (Gemini 3 Pro Image Preview) → opsional video transisi
  antar-slide dengan 可灵/Kling AI → pemutar HTML interaktif
  (`video_index.html`) → ekspor video utuh `full_ppt_video.mp4` via FFmpeg.
- Dua gaya bawaan di `styles/`: `gradient-glass.md` (kaca gradien: minimalisme
  Apple Keynote + glassmorphism, dasar hitam kehampaan/putih keramik, aurora
  ungu neon/biru elektrik/oranye koral/cyan, bento grid kartu kaca buram,
  objek 3D kaca/metal sebagai jangkar, donut chart 3D menyala) dan
  `vector-illustration.md` (ilustrasi vektor datar: garis luar hitam monoline
  seragam, tanpa gradien/3D, latar krem kertas, koral/mint/mustard/ochre/biru
  batu, judul serif retro besar, panorama di sepertiga atas, geometri mainan).
  Gaya kustom = file .md baru di `styles/`.
- Skrip repo: `generate_ppt.py`, `generate_ppt_video.py`, `kling_api.py`,
  `video_composer.py`, `video_materials.py`, `transition_prompt_generator.py`,
  `simple_transition_prompt_generator.py`, `prompt_file_reader.py`,
  `install_as_skill.sh`; template `templates/viewer.html` +
  `templates/video_viewer.html`; `prompts/transition_base.md`;
  demo `PPT-Skills-Demo.mp4` di repo (tidak diputar/disalin).
- Mode Claude Code Skill: pasang ke `~/.claude/skills/ppt-generator`, panggil
  `/ppt-generator-pro` atau bahasa alami; Claude menganalisis dokumen, bertanya
  gaya/halaman/resolusi, menulis slides_plan.json, memanggil skrip.
- Contoh rencana di README: 5 slide "AI 产品设计指南" (cover, prinsip inti,
  proses desain, data kepuasan 65%→92% +27%, ringkasan). Demo kami memparafrase
  contoh ini ke Bahasa Indonesia.

## Parameter terukur (README)

- Gambar: 16:9; 2K = 2752×1536 (~2,5 MB/halaman, ~30 dtk/halaman klaim repo);
  4K = 5504×3072 (~8 MB/halaman, ~60 dtk/halaman).
- Video: 1920×1080, 24 fps, H.264; slide statis ditahan 2 detik; transisi
  Kling default 5 detik (`--duration 5`, mode `professional`/`creative`);
  FFmpeg menyeragamkan resolusi/fps, letterbox hitam menjaga rasio.
- Logika pemutar: slide pertama = video pratinjau loop; →/↓ memutar video
  transisi lalu menampilkan gambar tujuan; ←/↑ kembali langsung (tanpa
  transisi); Home slide pertama, End slide terakhir, Spasi jeda/lanjut,
  ESC layar penuh, H sembunyi/tampil kontrol.
- Video utuh: pratinjau (bila ada) + transisi 01→02 + statis 2 dtk + transisi
  02→03 + … ; saran halaman: 5 = 5 menit, 5–10 = 10–15 menit, dst.
- Kunci: `GEMINI_API_KEY` wajib (gambar); `KLING_ACCESS_KEY` +
  `KLING_SECRET_KEY` opsional (transisi); `.env` dicari berurutan: direktori
  skrip → naik ke root proyek → `~/` → variabel sistem.
- Dependensi: `google-genai pillow python-dotenv`; FFmpeg untuk video.

## Lisensi

MIT (Copyright (c) 2026 歸藏, teks penuh di akhir README; tidak ada file LICENSE
terpisah di daftar root clone). Keluaran gambar/video tunduk syarat Google AI
dan Kling. Entri ini ringkasan kata sendiri; prompt gaya repo tidak disalin
utuh, hanya diringkas; demo digambar prosedural sendiri.

## Tidak terverifikasi

- Kecepatan ~30 dtk/halaman 2K, kualitas teks di gambar, dan kelancaran
  transisi Kling: klaim README, tidak diuji (butuh kunci API berbayar).
- Isi `SKILL.md`, `ARCHITECTURE.md`, template pemutar, dan demo mp4 repo:
  terdaftar di clone tetapi tidak dibaca/dijalankan dalam gelombang ini.
- Ketersediaan Kling di luar pasar Tiongkok dan harga per transisi: tidak
  diverifikasi ke sumber primer.
- Klaim pos Lunar bahwa ini untuk "Antigravity + Nano Banana 3": repo sendiri
  menyebut Nano Banana Pro (Gemini 3 Pro Image Preview) dan Claude Code;
  ada `ANTIGRAVITY_WORKFLOW.md` di repo (tidak dibaca). Selisih dicatat.

## Deviasi demo dari 1:1

- Demo satu file offline: slide digambar CSS/SVG prosedural, bukan gambar
  Nano Banana Pro; "transisi video" disimulasikan animasi morph/zoom/blur
  1,6 detik (asli: klip Kling 5 detik), ditandai di UI.
- Toggle dua gaya bawaan repo (gradient-glass ↔ vector-illustration) adalah
  rekonstruksi parameter gaya dari file styles/, bukan hasil render model.
- Bahasa Indonesia; contoh deck parafrase contoh README.
- Tidak ada ekspor mp4/FFmpeg di demo; tombol putar meniru urutan video utuh.

## Status fidelitas

**1:1 dengan deviasi tercatat** — struktur deck, tipe halaman, dua gaya,
parameter resolusi/durasi, dan logika pemutar mengikuti README repo yang
dibuka; medium visual dan transisi prosedural, belum terverifikasi penuh.

## Audit 1:1 2026-12-15 (tambahan)
- README repo dibuka ulang live (commit `0c18b9abde04ad42f4f62c7e9ead346b7bb39260`):
  root juga berisi `API_MANAGEMENT.md`, `ENV_SETUP.md`, `QUICKSTART.md`,
  `README_VIDEO_EXAMPLES.md`, `SECURITY.md`, `SETUP_COMPLETE.md`, `run.sh`
  (dossier awal tidak mendaftarnya); nama prompt transisi yang benar
  `prompts/transition_base.md`. Saran halaman sampai 20–25 ≈ 45–60 menit;
  PDF lewat cetak browser; prompt transisi wajib dibuat lewat Claude Code.
- Demo diperbaiki: ESC layar penuh, Spasi jeda/lanjut sungguhan, End/thumbnail
  lompat langsung, statis slide terakhir, donut 92%, plan JSON berisi konten
  penuh. Detail: `docs/audit-1-1/nanobanana-ppt-skills.md`.

## Gelombang 3 video 2026-12-16 (bangun ulang demo + MP4 lokal)

- Repo dibuka ulang live via fetch: commit
  `0c18b9abde04ad42f4f62c7e9ead346b7bb39260` (tidak berubah sejak audit
  2026-12-15), 3.443 stars, 356 forks, README utuh; parameter lama
  terkonfirmasi semua. Kode repo tidak dijalankan, kunci berbayar tidak
  dipakai, `PPT-Skills-Demo.mp4` repo tidak disalin/diputar.
- Vonis demo lama: setengah AI slop — struktur/logika pemutar benar,
  tetapi orb+kapsul dan pita vektor sama di semua slide, transisi
  1,6 detik tanpa prompt pasangan, rencana/prompt tidak bisa diedit,
  tanpa MP4.
- Demo dibangun ulang (`demos/nanobanana-ppt-skills/index.html`):
  strip pipeline 6 tahap; panel studio 3 tab (gaya+parameter nyata
  2K/4K/mode/durasi, `slides_plan.json` bisa diedit+diterapkan+diunduh,
  4 prompt transisi bisa diedit+diunduh); slide prosedural beda
  komposisi per tipe halaman di kedua gaya (sampul klaster orb/cincin
  atau adegan vektor, bento asimetris, garis waktu, data batang+donut
  92%, tiga pilar; motif panorama vektor beda per slide); transisi
  default 5 detik persis Kling dengan caption prompt pasangan
  (1,6 detik opsi pratinjau berlabel deviasi); logika keyboard repo
  dipertahankan; generate ulang simulasi berlabel jujur.
- MP4 lokal nyata `demos/nanobanana-ppt-skills/example.mp4` (+
  `poster.jpg`), dirender FFmpeg dari ekspor slide 1920×1080 demo ini:
  pratinjau 5 dtk + (transisi 5 + statis 2)×4 = 33 dtk. ffprobe
  [VERIFIED 2026-12-16]: h264, 1920×1080, 24 fps, 792 frame,
  5.402.660 byte, SHA256
  `2f06c3852be902ce3adfd989c5009982aabd3faa075838aa6747d8f4bd3a3e65`.
  Bukan hasil Nano Banana/Kling; dilabeli di halaman demo.
- Bukti: `docs/screenshots/video-gelombang3/nanobanana-ppt-skills/`
  (sebelum/sesudah desktop+mobile, vektor, data, rencana, prompt,
  contact sheet 5 slide dua gaya, frame MP4 9 titik, PERBANDINGAN.md).
  Uji interaksi headless 390px lolos (navigasi, caption, toggle gaya,
  edit rencana mengubah slide+angka, tanpa overflow X). Cacat visual
  ditemukan sendiri saat QA (pita vektor melar, bento menimpa footer,
  deskripsi terpotong) dan diperbaiki sebelum render MP4.
- Deviasi tersisa sama kelasnya: medium prosedural bukan Nano
  Banana/Kling, generate simulasi, klaim kecepatan README belum
  teruji, isi SKILL.md/ARCHITECTURE/template repo belum dibaca.
  Fidelitas tetap **1:1 dengan deviasi tercatat**.
  `data/catalog.json` tidak diedit; tidak commit/push/deploy.
