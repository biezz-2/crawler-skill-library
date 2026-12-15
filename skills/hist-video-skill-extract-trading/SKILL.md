---
name: hist-video-skill-extract-trading
description: Pakai ulang aset histori "Ekstraksi skill dari video trading observers" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Ekstraksi skill dari video trading observers

Status: **selesai** · Path lokal: `~/workspace/video-skill-extract`

Skill asli yang sudah ada: `~/workspace/custom-skills/trading_bot_observers/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Bahan ekstraksi video X berdurasi sekitar 117,7 detik menjadi skill trading_bot_observers: source.mp4, frame per detik, sheet resolusi penuh, dan audio16k.wav untuk membuktikan audio hanya musik tanpa narasi. Folder 141 file di luar venv, 493M termasuk venv.

Contoh penggunaan: Pakai pola ekstraksi frame-resolusi-penuh ini untuk mengubah video prompt lain menjadi skill.

## Input yang dibutuhkan

- URL video X

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Unduh video sumber dan metadata
2. Ekstrak frame 1 fps dan sheet resolusi penuh
3. Baca tag section bertanda dari frame (41 tag tercatat urut di
   inventaris sumber skill hasil: `prompt` pembuka, 40 section isi,
   `reference` penutup berupa promosi referral yang dikeluarkan
   dari workflow — jangan reproduksi tautannya)
4. Cek audio16k.wav: musik, tanpa narasi
5. Tulis skill terstruktur tanpa em dash

## Output

- source.mp4 48M (milik pihak ketiga, jangan salin ke repo)
- frames1s/ frame per detik
- full/ dan sheets/
- audio16k.wav 3.6M
- source.info.json 12K

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Video sumber milik pihak ketiga; hanya skill hasil ekstraksi yang masuk library.
- Folder venv di dalamnya adalah sampah lingkungan, bukan aset.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/video-skill-extract). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-video-skill-extract-trading.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
