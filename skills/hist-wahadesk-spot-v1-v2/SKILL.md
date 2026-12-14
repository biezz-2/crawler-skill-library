---
name: hist-wahadesk-spot-v1-v2
description: Pakai ulang aset histori "Spot promo WahaDesk v1 dan v2" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Spot promo WahaDesk v1 dan v2

Status: **selesai** · Path lokal: `~/workspace/your_files/motion-design-test`

Skill asli yang sudah ada: `~/workspace/custom-skills/motion_design_studio/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Dua versi spot WahaDesk 10 detik 1920x1080 60fps hasil implementasi langsung skill motion dengan Python/Pillow/FFmpeg dan suara sintetis. V1 836.453 byte, v2 gabungan tiga skill 5.287.007 byte dengan kamera follow-zoom, spring, dan musik bed 120 BPM; nama di UI adalah contoh generik.

Contoh penggunaan: Render ulang dengan render.py/render_v2.py; pakai README sebagai beat sheet acuan.

## Input yang dibutuhkan

- Klaim fitur WahaDesk

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Tulis beat sheet bubble chat menjadi jendela aplikasi
2. Render v1 dengan render.py, cek frame kunci dari file final
3. Gabungkan tiga skill untuk v2: spring D3, katalog/probe Video Code Studio
4. Render v2 dengan render_v2.py, probe reverse v1 di probe_v1/

## Output

- wahadesk_10s.mp4 836.453 byte, 1920x1080, 60fps, 10,000 dtk
- wahadesk_10s_v2.mp4 5.287.007 byte, 1920x1080, 60fps, 10,000 dtk
- render.py dan render_v2.py
- README.md beat sheet dan hasil verifikasi
- stills/ dan stills_v2/ frame QA
- Folder total 94 file / 32M (termasuk referensi dan desain v3)

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- V2 dinilai Maringai masih terasa AI slop, sehingga arah desain diganti di v3.
- Rasa timing/suara di telinga manusia belum terverifikasi agent.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/your_files/motion-design-test). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-wahadesk-spot-v1-v2.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
