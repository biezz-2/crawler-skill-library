---
name: hist-skill-video-code-studio
description: Pakai ulang aset histori "Skill Video Code Studio" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Video Code Studio

Status: **selesai** · Path lokal: `~/workspace/custom-skills/video_code_studio`

Skill asli yang sudah ada: `~/workspace/custom-skills/video_code_studio/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Skill custom untuk routing katalog 662 skill video, bedah video referensi menjadi spec remake, dan produksi film code-only sampai ekspor terverifikasi. Isi folder 23 file, 852.758 byte, termasuk katalog JSON dan dua script Python.

Contoh penggunaan: Pakai untuk memilih skill video yang aman dan membuat spec remake dari referensi.

## Input yang dibutuhkan

- Topik video atau file referensi

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Query katalog dengan query_skills.py
2. Atau probe referensi dengan reverse_video_probe.py dan inspeksi storyboard
3. Kunci kontrak delivery
4. Storyboard beat, cek 8-12 keyframe, render, ffprobe

## Output

- SKILL.md 2.203 byte
- 14 referensi kategori + source-SKILL.md
- resources/skills_catalog.json
- scripts/query_skills.py dan reverse_video_probe.py
- LICENSE dan NOTICE
- Total 23 file / 852.758 byte

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Entri katalog berating CAUTION tidak boleh auto-run; LICENSE/NOTICE harus tetap menyertai skill.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/video_code_studio). Lisensi: Lihat LICENSE/NOTICE di folder skill.
