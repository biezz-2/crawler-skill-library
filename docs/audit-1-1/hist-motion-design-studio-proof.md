# Audit 1:1 — hist-motion-design-studio-proof

Tanggal: 2026-12-15 WIB. Slug ini saja; `catalog.json` tidak diubah, tidak commit.

## Bukti dibuka
- Dossier, skill, demo slug ini; sumber lokal `~/workspace/motion-design-studio/` (proof.mp4, frames/, contact-sheet.png, INPUT-YANG-DIBUTUHKAN.md, brand-template.json).
- ffprobe: h264 960x540 30fps, aac, durasi 10,000 dtk, 2.154.725 byte; sha256 d0da072c6f4bad58… cocok dossier.
- Frame sumber `docs/screenshots/audit-1-1/hist-motion-design-studio-proof-sumber-{1.4,3.5,5.0,6.9,9.2}.png` diekstrak ulang dari proof.mp4 dan **identik piksel** dengan frames/frame_*.png (cek PIL). Frame 3,5 (Motion Template pack $49.00, Buy now) dan 6,9 (Sale receipt, PAID) dilihat visual.
- Screenshot hasil `...-hasil.png` dilihat visual: frame asli Loopkit "Make it. Sell it." tampil sebagai hero.

## Perbedaan ditemukan + perbaikan diterapkan
1. Demo mengklaim 5 frame QA tetapi hanya menampilkan 4 thumbnail; frame 6,9 dtk (struk Sale receipt/PAID) hilang. Ditambah thumbnail 6,9 dari frame asli (JPEG 480px), strip jadi 5 kolom.
2. Demo menulis audit audio −16,2 LUFS tanpa sumber di dossier. Terukur ulang ffmpeg loudnorm: input_i −16,71 LUFS, input_tp −1,17 dBFS; volumedetect max −1,3 dB. Demo diperbaiki ke −16,7 LUFS, true peak −1,2 dBFS; dossier ditambah catatan audit.

## Deviasi tersisa
Demo menampilkan frame diam diperkecil, bukan memutar proof.mp4 (gerak tidak direproduksi); isi frame contoh bawaan skill (Loopkit/$49), bukan brand Maringai; render wide+vertikal 60fps belum dibuat menunggu input brand; INPUT-YANG-DIBUTUHKAN.md basi soal libEGL (sudah ditandai di demo/dossier).

## Vonis
**1:1 dengan deviasi tercatat** — frame sumber asli identik piksel, metadata terukur ulang; deviasi hanya medium diam vs video.
