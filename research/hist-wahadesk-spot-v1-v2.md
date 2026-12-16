# Dossier: Spot WahaDesk v1 dan v2

Sumber dibuka 2026-12-15: `~/workspace/your_files/motion-design-test/README.md`, render.py/render_v2.py (nama), stills/contact3.png dilihat, kedua MP4 di-ffprobe+sha256.

## Bahan persis
- v1: implementasi langsung dari Markdown skill motion (tanpa ZIP contoh) — Python 3.12 + Pillow + numpy + FFmpeg (libx264/AAC), font Noto Sans, tanpa GPU/akun/berbayar. Objek terlacak: bubble chat hijau morph jadi jendela WahaDesk, balasan terkirim, wipe diagonal, end card. Nama UI contoh generik (Andi Contoh, Rani Contoh, Grup Demo) — bukan kontak asli.
- v2: gabungan 3 skill motion_design_studio + d3motion_pro + video_code_studio. Kamera pull-back/follow-zoom ke klik, spring from-rest, quintic in-out kursor/kamera, panggung gelap aksen hijau, kartu bento hidup (pulse ring, toggle WAHA Local/Remote, odometer 25 MB), musik bed sintetis 120 BPM Am-F-C-G, klik di beat 4,00 dtk, duck sebelum stamp 4,75.
- Klaim fitur sesuai repo saat itu: engine whatsmeow tertanam, WAHA Local/Remote, native Rust tanpa Electron.

## Parameter terukur
v1 wahadesk_10s.mp4 836.453 byte, 1920x1080 60fps 600 frame 10,000 dtk, AAC 48kHz, -19,6 LUFS, TP -3,0 dBTP, SHA-256 `f20d1aef...103d459`. Beat: pop 0-0,85; morph 0,85-1,95; stagger 1,95-2,95; ketik+klik 3,80 (frame 228); ripple 3,80-4,70; centang biru 4,70-6,40; wipe 7,30-8,19; end card 8,19-10.
v2 wahadesk_10s_v2.mp4 5.287.007 byte, sama format, -16,8 LUFS, TP -0,4 dBTP, SHA-256 `190cab9f...ffe12`. Probe reverse v1 di probe_v1/ (storyboard.jpg, shots_manifest.json, VIDEO.md).

## Lisensi
Milik Maringai; semua suara sintetis, tanpa aset/musik pihak ketiga. Nama WhatsApp hanya deskriptif produk, bukan aset resmi.

## Tidak terverifikasi / deviasi
Rasa timing/suara belum dinilai telinga manusia. Maringai menilai v2 masih AI slop (panggung gelap, dot grid, glow, bento generik) sehingga arah diganti v3; jangan jadikan v2 acuan gaya.
Status fidelitas: 1:1 dengan deviasi tercatat.

## Gelombang 2 (2026-12-16) — demo dibangun ulang

Artefak diverifikasi ulang: hash/ukuran kedua MP4 cocok README (v1 `f20d1aef…103d459`, v2 `190cab9f…ffe12`), 1920x1080 60fps 600 frame 10,000 dtk, decode penuh bersih; frame final diekstrak dan diperiksa visual. Provenance nama terbukti dari konstanta hardcoded `render.py:179-182` / `render_v2.py:209-212` (Grup Demo Komunitas, Andi Contoh, Rani Contoh, Grup Pengembang Demo) — generik berlabel, tanpa nomor, bukan kontak asli. Jendela chat v1/v2 prosedural Pillow; UI WahaDesk asli headless baru v5/v7 sehingga tidak dipakai di entri ini (RADS tidak disentuh).

Demo lama divonis mock generik salah isi (bubble "Halo!", v1 dibuat gelap, nama/pesan karangan termasuk "Sari Contoh" yang tidak ada di artefak, end card/bento salah, screenshot menangkap transisi setengah). Demo baru: pemutar canvas menjalankan ulang beat sheet README (v1 terang klik 3,80 frame 228 + chip + wipe 7,30–8,19; v2 gelap kamera follow-zoom klik 4,00 + bento hidup + wipe 7,50–8,30), mode banding split v1|v2 detik sama, scrub+hitungan frame, chip beat, suara WebAudio sintetis (v2 bed 120 BPM Am-F-C-G), strip 10 frame asli dari MP4 final klik-lompat, panel bukti/provenance/deviasi. Terverifikasi CDP klik penuh + screenshot desktop/mobile; banding lengkap di `docs/screenshots/histori-gelombang2/hist-wahadesk-spot-v1-v2/BANDING.md`. Deviasi: rekonstruksi canvas bukan MP4 (partikel/grain disederhanakan, font pengganti), audio pendekatan, timing v2 selain klik 4,00/stamp 4,75 dibaca dari frame.
