---
name: hist-kulkas-video
description: Pakai ulang aset histori "Video kulkas: memindahkan panas" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Video kulkas: memindahkan panas

Status: **selesai** · Path lokal: `~/workspace/blender-3d-engineering-video/jobs/kulkas`

## Kapan dipakai

Video explainer vertikal Bahasa Indonesia 70,267 detik: kulkas tidak membuat dingin, ia memindahkan panas, dengan model Kenney CC0, narasi Gemini Kore, dan caption kata-per-kata. Final dan master bersih ada di final/, lengkap dengan skrip 15 baris, fact-check, dan production record.

Contoh penggunaan: Pakai master bersih untuk tambah musik/SFX sendiri; pakai production record sebagai template job berikutnya.

## Input yang dibutuhkan

- Topik
- Model berlisensi CC0

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Tulis dan fact-check skrip 15 baris
2. Narasi Gemini TTS, kunci timing kata dengan faster-whisper lokal (words.json)
3. Staging model Kenney CC0, stills v2 disetujui sebelum render penuh
4. Render 2.108 frame Eevee di biezz-pc, QA scan frame
5. Bakar caption, encode final dan master bersih

## Output

- final/kulkas_final.mp4 36.612.530 byte, 1080x1920, 30fps, 70,267 dtk
- final/kulkas_master_bersih.mp4 33.502.154 byte, tanpa caption/suara
- PRODUCTION_RECORD.md 5.4K
- script.txt 15 baris
- words.json, FACT_CHECK.md, assets/ATTRIBUTION_PRODUKSI.md
- final/verify_frames/contact.png 527.556 byte

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Komponen siklus refrigerasi adalah diagram berlabel, bukan model 3D.
- Tanpa musik/SFX; pelafalan refrigeran/karet perlu didengar Maringai sebelum publikasi.
- Video besar: jangan salin ke repo, cukup catat path ini.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/blender-3d-engineering-video/jobs/kulkas). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-kulkas-video.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
