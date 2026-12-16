# Bukti banding gelombang 3 — nanobanana-ppt-skills (2026-12-16)

## Sumber yang benar-benar dibuka hari ini

- `https://github.com/op7418/NanoBanana-PPT-Skills` via fetch teks publik:
  commit `0c18b9abde04ad42f4f62c7e9ead346b7bb39260` (sama dengan audit
  2026-12-15), 13 commit, 3.443 stars, 356 forks, README utuh dibaca
  (v2.0.0 2026-01-11, MIT Copyright (c) 2026 歸藏) [VERIFIED fetch
  2026-12-16]. Root: `generate_ppt.py`, `generate_ppt_video.py`,
  `kling_api.py`, `video_composer.py`, `video_materials.py`,
  `transition_prompt_generator.py`, `simple_transition_prompt_generator.py`,
  `prompt_file_reader.py`, `install_as_skill.sh`, `run.sh`, `SKILL.md`,
  `ARCHITECTURE.md`, `ANTIGRAVITY_WORKFLOW.md`, `API_MANAGEMENT.md`,
  `ENV_SETUP.md`, `QUICKSTART.md`, `README_VIDEO_EXAMPLES.md`,
  `SECURITY.md`, `SETUP_COMPLETE.md`, `PPT-Skills-Demo.mp4` (tidak
  disalin/diputar), `styles/`, `templates/`, `prompts/`.
- Parameter README terkonfirmasi ulang: Nano Banana Pro (Gemini 3 Pro
  Image Preview), 2K 2752×1536 ~2,5 MB ~30 dtk/slide, 4K 5504×3072
  ~8 MB ~60 dtk/slide, transisi Kling `--duration 5`
  `--mode professional|creative`, statis 2 dtk, video 1920×1080 24 fps
  H.264 letterbox, pemutar →/↓ transisi, ←/↑ langsung, Home/End, Spasi
  jeda, ESC layar penuh, H kontrol, contoh rencana 5 slide 65%→92%,
  prompt transisi wajib lewat Claude Code, `/ppt-generator-pro`,
  `.env` berurutan, PDF cetak browser.
- Tidak ada screenshot sumber live: subagent ini tidak punya live
  browser; bukti sumber adalah fetch README di atas + dossier clone
  2026-12-15 (styles/ dibaca teks). Tidak menjalankan kode repo, tidak
  memakai kunci Gemini/Kling berbayar.

## Vonis demo lama: setengah AI slop

Struktur dan logika pemutarnya benar (hasil audit 1:1), tetapi craft
visualnya generik: orb + kapsul yang sama di semua slide glass, pita
ilustrasi vektor identik di semua slide, bento tiga kartu seragam,
donut + batang redundan, hero gradien templat, transisi 1,6 detik
tanpa prompt pasangan, dan tidak ada pipeline yang bisa disentuh
(dokumen/rencana/prompt tidak bisa diedit) maupun MP4. Parameter repo
benar, materialnya tidak terasa seperti deck hasil Nano Banana.

## Perbaikan gelombang 3

| Aspek | Sumber asli | Demo lama | Demo gelombang 3 |
|---|---|---|---|
| Alur | dokumen→plan→gambar→prompt→Kling→pemutar+MP4 | dijelaskan teks | strip pipeline 6 tahap + panel studio 3 tab yang bekerja |
| Rencana | `slides_plan.json` cover/content/data | JSON pajangan | textarea JSON bisa diedit + terapkan (judul/poin/angka % me-render ulang deck) + unduh |
| Slide glass | aurora, bento kaca, objek 3D, donut menyala | orb+kapsul sama semua slide | komposisi beda per tipe: sampul klaster orb/cincin/kapsul, bento asimetris ikon, garis waktu 3 node, data batang+donut, 3 pilar |
| Slide vektor | garis hitam monoline, krem retro, panorama 1/3 atas, serif | pita sama semua slide | motif panorama beda per slide (kota/prinsip/jalur/data/bendera), sampul adegan gunung-rumah, kartu bayangan keras |
| Transisi | klip Kling 5 dtk dari prompt pasangan | morph 1,6 dtk generik | default 5 dtk persis repo (1,6 = opsi pratinjau berlabel deviasi), caption prompt pasangan tampil selama transisi, prompt bisa diedit + unduh `transition_prompts.json`, mode professional/creative |
| Parameter | 2K/4K, mode, durasi | teks tabel | kontrol nyata: gaya, resolusi, mode, durasi; generate ulang simulasi berlabel jujur |
| Video utuh | pratinjau + (transisi 5 + statis 2)×n, 1920×1080/24fps | tombol meniru urutan | autoplay urutan sama + `example.mp4` lokal nyata dirender FFmpeg dari slide ini |
| Pemutar | →/↓ transisi, ←/↑ langsung, Home/End/Spasi/H/ESC | sama | sama, dipertahankan + thumbnail lompat langsung |

## MP4 lokal [VERIFIED ffprobe 2026-12-16]

`demos/nanobanana-ppt-skills/example.mp4`: h264, 1920×1080, 24/1 fps,
792 frame, durasi 33,000 dtk, 5.402.660 byte, SHA256
`2f06c3852be902ce3adfd989c5009982aabd3faa075838aa6747d8f4bd3a3e65`.
Struktur: pratinjau sampul 0–5 dtk → transisi 5–10 → statis 10–12 →
transisi 12–17 → statis 17–19 → transisi 19–24 → statis 24–26 →
transisi 26–31 → statis 31–33. Slide diekspor 1920×1080 dari demo
(`?export=1&slide=n`), zoom perlahan + xfade fade/smoothleft via
FFmpeg. Bukan hasil Nano Banana/Kling — dilabeli di halaman demo.

## Bukti di folder ini

- `sebelum-desktop-1440x900.png`, `sebelum-mobile-390x844.png`,
  `sebelum-screenshot-lama.png` — demo lama.
- `sesudah-desktop-1440x900.png` (= `demos/nanobanana-ppt-skills/screenshot.png`),
  `sesudah-mobile-390x844.png` (overflow X diuji false pada 390px),
  `sesudah-vector.png`, `sesudah-data.png`, `sesudah-rencana.png`,
  `sesudah-prompt-transisi.png`.
- `sesudah-slide-glass-5.png`, `sesudah-slide-vector-5.png` — kelima
  slide kedua gaya (ekspor 16:9), diperiksa per slide; cacat yang
  ditemukan sendiri dan diperbaiki: pita vektor melar, padding %
  salah basis, bento menimpa footer, deskripsi kartu vektor terpotong.
- `frame-mp4-contact-sheet.png` — frame t=2/7,5/11/14,5/18/21,5/25/28,5/32
  dtk: statis bersih, tengah transisi morph, mendarat persis slide tujuan.
- Uji interaksi Chromium headless (390px): awal pratinjau loop, klik
  Berikutnya menampilkan caption prompt + slide 2, ← kembali, End/Home,
  toggle vektor, edit rencana mengubah poin slide 2 dan angka data
  88%, 4 textarea prompt, 5 thumbnail, video `example.mp4`, tanpa
  overflow horizontal.

## Deviasi tersisa

Slide digambar CSS/SVG prosedural, bukan gambar Nano Banana Pro;
transisi morph/zoom lokal 5 detik, bukan klip Kling; generate ulang
simulasi dipercepat berlabel; MP4 lokal struktur sama tetapi medium
beda. Kecepatan ~30/60 dtk per slide dan kualitas teks gambar klaim
README, belum teruji (kunci berbayar). Isi `SKILL.md`/`ARCHITECTURE.md`/
template pemutar repo dan `PPT-Skills-Demo.mp4` tidak dibaca/diputar.
Fidelitas tetap **1:1 dengan deviasi tercatat**, bukan terverifikasi penuh.
