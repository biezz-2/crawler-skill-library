---
name: hist-blender-mmg-recreate
description: Pakai ulang aset histori "Rekreasi Blender MMG cyberpunk Lambo" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Rekreasi Blender MMG cyberpunk Lambo

Status: **parsial** · Path lokal: `~/workspace/blender-mmg-recreate`

## Kapan dipakai

Analisis frame-by-frame dan rekreasi Blender 5 scene video MMG: 407 file / 34M berisi analisis, script patch/render, dan ratusan preview/contact sheet sampai v32. Render final 1080p60 tercatat selesai di biezz-pc, tetapi file finalnya tidak ada di workspace VM ini.

Contoh penggunaan: Pakai analisis dan script sebagai acuan iterasi scene; ambil final dari biezz-pc bila dibutuhkan.

## Input yang dibutuhkan

- Video referensi MMG
- File .blend di biezz-pc

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Analisis frame-by-frame video referensi 5 scene
2. Bangun scene Blender, iterasi preview per versi
3. Render final per segmen di biezz-pc
4. Encode dan QA stills

## Output

- ANALISIS_FRAME_BY_FRAME.md 5.070 byte
- FINAL_RENDER_PROGRESS.md 1.366 byte
- build/patch/render script Python
- Preview dan contact sheet JPG sampai v32
- Final tercatat di biezz-pc: MMG_final_1080p60.mp4 60.601.700 byte, 1920x1080, 60fps, 49,967 dtk (tidak di VM ini)

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Final MP4 tidak terverifikasi di VM ini, hanya tercatat di FINAL_RENDER_PROGRESS.md.
- Sinkronisasi lirik perlu penilaian telinga Maringai; jangan klaim cocok dari still saja.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/blender-mmg-recreate). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-blender-mmg-recreate.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
