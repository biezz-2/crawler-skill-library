---
name: hist-wahadesk-spot-v3-desain
description: Pakai ulang aset histori "Spot WahaDesk v3: desain dan render visual" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Spot WahaDesk v3: desain dan render visual

Status: **selesai** · Path lokal: `~/workspace/your_files/motion-design-test/design_v3`

Skill asli yang sudah ada: `~/workspace/custom-skills/motion_design_studio/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Desain v3 bergaya kertas terang, headline grotesk besar, satu kartu produk hijau berubah menjadi bukti kirim lalu logo, lengkap dengan storyboard, naskah VO sekitar 30 kata, dan arahan intonasi. Render visual 15 detik sudah ada di production/, tetapi file respons VO masih 0 byte sehingga belum ada voice over terkunci. Desain v3 kemudian diproduksi menjadi video final 15 detik.

Contoh penggunaan: Pakai DESAIN_V3.md sebagai kontrak produksi; selesaikan VO lalu kunci ke timeline.

## Input yang dibutuhkan

- Persetujuan desain
- VO Gemini

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Bedah grammar video referensi tanpa menyalin brand-nya
2. Tulis DESAIN_V3.md: konsep, beat, VO, SFX, palet
3. Buat storyboard_v3.png
4. Render visual production/wahadesk_v3_visual.mp4
5. VO per kalimat via Gemini TTS (belum berhasil terkunci)

## Output

- DESAIN_V3.md 7.3K
- storyboard_v3.png 571.207 byte
- production/wahadesk_v3_visual.mp4 5.265.235 byte, 1920x1080, 60fps, 15,000 dtk
- production/stills/ 10 PNG termasuk contact.png 485.127 byte
- vo/resp_a.json, resp_b.json, resp_c.json masing-masing 0 byte
- wahadesk_15s_v3.mp4 final (5694562 byte, 1920x1080@60fps, 15,000 dtk) di ~/workspace/your_files/motion-design-test/

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- DESAIN_V3.md menyatakan belum ada render v3, tetapi production/wahadesk_v3_visual.mp4 sudah ada; dokumen belum diperbarui.
- Dua percobaan sampel VO tercatat kena HTTP 524 upstream; jangan klaim VO selesai.
- VO final memakai suara bawaan Muse karena rute TTS 9Router timeout malam itu; prompt arah Gemini tersimpan di DESAIN_V3.md untuk render ulang.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/your_files/motion-design-test/design_v3). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-wahadesk-spot-v3-desain.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
