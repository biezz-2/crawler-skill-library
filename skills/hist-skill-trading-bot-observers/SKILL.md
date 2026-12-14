---
name: hist-skill-trading-bot-observers
description: Pakai ulang aset histori "Skill Trading Bot Observers" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Trading Bot Observers

Status: **selesai** · Path lokal: `~/workspace/custom-skills/trading_bot_observers`

Skill asli yang sudah ada: `~/workspace/custom-skills/trading_bot_observers/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Skill custom hasil ekstraksi video X: lima agen observer read-only (decision auditor, missed signal hunter, fill analyst, drift monitor, failure investigator) sebelum bot trading pertama ada. Isi folder 2 file, 20.129 byte; salinan dan zip ada di your_files.

Contoh penggunaan: Pakai untuk menyiapkan observasi bot tanpa memberi agen kemampuan trading.

## Input yang dibutuhkan

- Market, venue, timeframe, ide strategi, sumber data

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Mulai mode PREPARE sebelum bot ada
2. Bangun event store append-only dan dashboard lokal
3. Rekonstruksi keputusan dari fakta saat itu
4. Usulkan perubahan sebagai eksperimen yang butuh persetujuan

## Output

- SKILL.md 19.811 byte
- skill.yaml
- Total 2 file / 20.129 byte
- Salinan: ~/workspace/your_files/trading-bot-observers-skill/ (2 file) dan .zip 8.3K

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Observer tidak pernah trading, tidak meminta seed/secret, dan strategi tetap milik pengguna. Skill ini belum berarti bot-nya sudah dibangun.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/trading_bot_observers). Lisensi: Milik Maringai / lihat sumber.
