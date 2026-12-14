---
name: hist-skill-video-code-studio
description: Pakai ulang aset histori "Skill Video Code Studio" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Video Code Studio

Status: **selesai** · Path lokal: `~/workspace/custom-skills/video_code_studio`

Skill asli yang sudah ada: `~/workspace/custom-skills/video_code_studio/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-video-code-studio.md`.

## Kapan dipakai

Routing katalog 662 skill video open-source, bedah video referensi menjadi prompt/spec remake, dan produksi film code-only sampai ekspor terverifikasi. Dipasangkan dengan Motion Design Studio + D3 Motion Pro.

Isi folder terverifikasi 2026-12-15: 23 file / 852.758 byte — SKILL.md 2.203, README.md 15.227, references/00-13 + source-SKILL.md, resources/skills_catalog.json 544.720 (662 entri, snapshot 2026-12-11, safe 640 / caution 22, 10 kategori), scripts/query_skills.py + reverse_video_probe.py, LICENSE (MIT) + NOTICE.

## Input yang dibutuhkan

- Topik video (mode routing/produksi) atau file referensi (mode bedah)

## Workflow

1. Routing: `python3 ~/workspace/custom-skills/video_code_studio/scripts/query_skills.py` dengan -c kategori / -q kata kunci / --safe-only / --tested; rekomendasikan shortlist SAFE beralasan.
2. Bedah: `python3 ~/workspace/custom-skills/video_code_studio/scripts/reverse_video_probe.py <video> -o <out-dir>`; inspeksi storyboard sendiri; pisahkan bukti teramati vs inferensi.
3. Produksi code-only: kunci kontrak delivery, stack deterministik, storyboard beat, cek 8-12 keyframe, render, verifikasi ffprobe.

## Output

- Shortlist skill SAFE, atau spec remake/VIDEO.md, atau film code-only terverifikasi

## Jebakan umum / batas jujur

- Entri CAUTION (22) tidak tepercaya sampai direview; jangan auto-run install/remote script tanpa persetujuan eksplisit.
- Stars/grade/benchmark snapshot kurasi hulu 2026-12-11, bukan live; tested di JSON 15 vs klaim 16 benchmark di README/NOTICE.
- LICENSE + NOTICE wajib menyertai skill: metodologi reverse diadaptasi dari rea-video (Apache-2.0), katalog dari awesome-claude-video-skills + Agent Skills Hub.

Aset histori dari sesi kerja sebelumnya (~/workspace/custom-skills/video_code_studio). Lisensi: MIT di folder skill + atribusi NOTICE (rea-video Apache-2.0; awesome-claude-video-skills; Agent Skills Hub).

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi

