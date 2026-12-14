---
name: hist-skill-trading-bot-observers
description: Pakai ulang aset histori "Skill Trading Bot Observers" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Trading Bot Observers

Status: **selesai** · Path lokal: `~/workspace/custom-skills/trading_bot_observers`

Skill asli yang sudah ada: `~/workspace/custom-skills/trading_bot_observers/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-trading-bot-observers.md`.

## Kapan dipakai

Menyiapkan lima agen observer read-only (decision auditor, missed signal hunter, fill analyst, drift monitor, failure investigator) sebelum bot trading pertama ada, supaya sejak event pertama bisa ditanya kenapa bot masuk, kenapa diam, apa yang rusak, dan apakah usulan perbaikan akan membantu. Hasil strukturisasi prompt on-screen video X (inventaris sumber di SKILL.md).

Isi folder terverifikasi 2026-12-15: 2 file / 20.129 byte — SKILL.md 19.811 (421 baris), skill.yaml 318. Salinan + zip identik di your_files/trading-bot-observers-skill(.zip). Tanpa kode, tanpa LICENSE: ini spesifikasi pembangunan, bot/observer-nya belum dibangun oleh skill ini.

## Input yang dibutuhkan

- Market, venue, timeframe, ide strategi, sumber data, timezone, kanal laporan (boleh belum diputuskan)

## Workflow

1. Mode PREPARE: paket pertama format event + alat rekam + contoh log + instruksi lima agen + replay + dashboard (Python kecil, SQLite append-only, fixture terpisah, tes offline).
2. Kontrak event: event_id/session/bot/strategy_version/config_hash/market/type + tiga timestamp UTC; keputusan WAIT/SKIP ikut direkam; stream referensi independen.
3. Jalankan lima observer di kasus kalibrasi fiktif skill (rugi sah 101/320, gap 12:05 UTC, fill VWAP 2,052 total 5,50, drift 40/1.000 vs 12/300, candle telat 8 dtk) sebelum menyambung apa pun yang nyata.
4. Dashboard 5 view + review harian/mingguan + alert kesehatan; usulan perubahan hanya eksperimen berpersetujuan.
5. Sambung bot nyata belakangan via adapter read-only; buktikan urutan keputusan bot tidak berubah.

## Jebakan umum / batas jujur

- Observer tidak pernah trading/order/cancel/tanda tangan/ubah parameter/deploy; tidak meminta seed/secret; strategi tetap milik pengguna.
- Hasil hipotetis bukan profit terealisasi; yang tak teramati dilabeli UNOBSERVABLE.
- Caption video sumber soal "leaked prompt" klaim postingan, belum terverifikasi; referral penutup video sengaja dikeluarkan, bukan rekomendasi.

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/trading_bot_observers). Lisensi: Milik Maringai / lihat sumber; tidak ada file LICENSE di folder skill.

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi

