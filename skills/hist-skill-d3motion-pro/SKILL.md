---
name: hist-skill-d3motion-pro
description: Pakai ulang aset histori "Skill D3 Motion Pro" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill D3 Motion Pro

Status: **selesai** · Path lokal: `~/workspace/custom-skills/d3motion_pro`

Skill asli yang sudah ada: `~/workspace/custom-skills/d3motion_pro/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-d3motion-pro.md`.

## Kapan dipakai

UI interaktif + micro-interaction berbasis fisika spring, dan motion graphics deterministik 60/120 fps, dengan token desain netral + radius konsentris. Dipasangkan dengan Motion Design Studio dan Video Code Studio.

Isi folder terverifikasi 2026-12-15: 8 file / 40.640 byte — SKILL.md 2.574, references/source-SKILL.md 5.686, design-tokens.md 3.209, interactions.md 5.727 (27 resep), motion-engine.md 4.602, ui-patterns.md 12.598, scripts/d3motion-core.js 5.973, skill.yaml 271.

## Input yang dibutuhkan

- Brief UI/video; mode: interaktif atau deterministik

## Workflow

1. Mode interaktif: baca design-tokens.md + interactions.md, gerakkan dengan preset spring.
2. Mode deterministik: baca motion-engine.md + ui-patterns.md, semua properti = fungsi waktu murni draw(t), daftarkan window.d3Motion.
3. Pakai scripts/d3motion-core.js (zero-dependency); untuk HTML mandiri strip sintaks export atau pakai type=module.
4. Cek frame pertama, intro, tengah siklus, hold akhir; panggilan waktu acak urutan harus identik.

## Parameter persis

Preset spring (stiffness/damping): follow 900/50, settle 280/22, soft 260/24, lead 620/36, trail 190/19, pop 520/16, fade 420/32. Easing deterministik spring(p) overshoot ~12%, soft(p) critically damped, expo(p), io(p). Token dark: bg #09090B, kartu #141417, teks #F4F4F5, aksen #2563EB; light: bg #F7F7F5, aksen #2F5BFF; font Plus Jakarta Sans/Inter + JetBrains Mono.

## Jebakan umum / batas jujur

- Jangan kurva linear/generik untuk UI fisik; preset dipilih per elemen, bukan satu spring untuk semua.
- Ekspor di d3motion.pro/web yang disebut skill belum diuji di deep dive ini.
- Tidak ada LICENSE di folder; sistem mengacu d3motion.pro, jangan klaim token/preset sebagai karya orisinal library.

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/d3motion_pro). Lisensi: Milik Maringai / lihat sumber; tidak ada file LICENSE di folder skill.

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi


## Verifikasi zip asli 2026-12-15

Paket unggahan `d3motion-pro-skill.zip`: 6 file / 37.795 byte tak-terkompresi
(SKILL 5.686, 4 referensi, core 5.973), SHA256 identik salinan custom-skills.
Rincian token/radius/tactile, 27 resep berparameter, pola bento/cursor/camera,
dan catatan audit core (override preset memutasi preset bersama; resep rubber
dock 640/38+150/16 beda dari preset resmi 620/36+190/19): dossier
`research/hist-skill-d3motion-pro.md` bagian perkayaan zip asli.
