---
name: hist-skill-motion-design-studio
description: Pakai ulang aset histori "Skill Motion Design Studio" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Motion Design Studio

Status: **selesai** · Path lokal: `~/workspace/custom-skills/motion_design_studio`

Skill asli yang sudah ada: `~/workspace/custom-skills/motion_design_studio/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-motion-design-studio.md`.

## Kapan dipakai

Mengarahkan spot produk / peluncuran aplikasi / tipografi kinetik / reveal brand 3D / demo antarmuka jadi film yang bisa diputar: satu objek terlacak, beat sheet, prototipe shot tersulit, render deterministik sebagai fungsi waktu. Dipasangkan dengan D3 Motion Pro (spring/token) dan Video Code Studio (routing katalog/SOP code-only).

Isi folder terverifikasi 2026-12-15: 3 file / 23.458 byte — SKILL.md 9.096 byte (termasuk tambahan wajib pacing/VO/anti-slop 8 seksi), references/source.md 14.078 byte (metode sumber: beat table 10 dtk, easing, resep teknik, render check), skill.yaml 284 byte. Angka katalog lama 16.621 byte sudah basi.

## Input yang dibutuhkan

- Brief produk, durasi/aspek/fps/bunyi yang diminta
- Aset/logo/font bila ada; referensi film bila meniru gaya tertentu
- Naskah VO bila ada suara (VO dibuat + diukur sebelum timeline dikunci)

## Workflow

1. Baca references/source.md utuh sebelum mengarahkan spot.
2. Desain dulu: analisis referensi frame demi frame, premis satu baris, satu objek terlacak, palet, tipografi, tabel beat, storyboard statis, persetujuan.
3. VO per kalimat dibuat dan diukur; satu seksi visual = satu kalimat VO; tabel sinkron wajib (transisi mulai <=0,3 dtk sebelum kalimat baru).
4. Prototipe shot tersulit; render penuh hanya setelah proof tahan di ukuran ponsel + resolusi keluaran.
5. Pacing minimum: transisi antar-seksi 0,8-1,2 dtk, tahan seksi >=2,5 dtk, jeda VO 0,4-0,6 dtk, bicara 2,2-2,6 kata/dtk.
6. Ekspor H.264 yuv420p Rec.709 CFR fast-start (+AAC 48 kHz), decode penuh, ffprobe/loudness/hash, cek sinkron per seksi.

## Output

- Film yang bisa diputar (atau storyboard/prompt/sumber/kritik bila hanya itu yang diminta)
- Catatan singkat pilihan bahan + yang belum terverifikasi

## Jebakan umum / batas jujur

- Bahasa generik (panggung gelap, dot grid, glow, bento, musik bed generik) = slop menurut skill ini; objek hero harus relevan dan seksi hasil memperlihatkan UI/produk asli.
- Contoh ZIP opsional yang disebut source.md (render.py/audit.py) tidak ada di folder lokal.
- Renderer aktual bergantung alat di mesin tujuan; tidak ada LICENSE di folder, source.md jangan diredistribusi sebagai karya sendiri.

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/motion_design_studio). Lisensi: Milik Maringai / lihat sumber; tidak ada file LICENSE di folder skill.

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi

