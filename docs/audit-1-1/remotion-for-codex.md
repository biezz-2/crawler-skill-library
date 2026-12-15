# Audit 1:1 — remotion-for-codex

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (kontrak
skill/frame/caption persis; Studio & render MP4 asli tidak dijalankan).

## Bukti yang diperiksa
- Dossier `research/remotion-for-codex.md`, skill, demo, entri katalog (baca saja).
- Sumber dibuka ulang 2026-12-15: github.com/openai/plugins/tree/main/plugins/remotion
  — README persis "@remotion/codex-plugin — This is an internal package and has
  no documentation." Parameter plugin.json/12 skill dari clone terverifikasi dossier
  (v1.0.7, MIT, brand #0B84F3, 12 skill v4.0.506).
- Screenshot: `docs/screenshots/audit-1-1/remotion-for-codex-{sumber,hasil-awal,hasil,hasil-mobile}.png`.
  Panel sumber adalah panel parameter, bukan screenshot situs (Chromium headless
  terhalang ERR_TUNNEL_CONNECTION_FAILED; dinyatakan di panel).

## Perbedaan ditemukan + perbaikan (hanya slug ini)
1. **Bug visual parah**: `.scene{display:flex}` menimpa atribut `hidden`, jadi
   scene AnimatedChart dan SubscribeCTA tampil bertumpuk (judul + lonceng +
   tombol merah + caption saling menimpa) di screenshot awal. Diperbaiki:
   `.scene[hidden]{display:none}`.
2. Caption menimpa label batang. Diperbaiki: caption pill gelap satu baris di
   bawah panggung, highlight kata aktif tetap #39E508, page 1200 ms persis skill.
3. Batang grafik menyusut nyaris nol (flex-shrink + tinggi % tidak resolve +
   padding % vertikal relatif lebar). Diperbaiki: tinggi px dihitung dari
   kontainer, `flex:none`, redraw saat resize; batang kini proporsional 42–96.
4. Komposisi CaptionedVideo identik AnimatedChart. Diperbaiki: mode panggung
   gelap khusus caption; SubscribeCTA tetap scene sendiri. Tiga komposisi =
   tiga defaultPrompt plugin.
5. Label safe-area tertimpa judul → dipindah kiri-bawah.

## Deviasi tersisa
- Bukan Remotion Studio asli; tidak merender MP4 (simulasi per frame + log CLI
  persis remotion-render, dinyatakan di halaman).
- Caption data contoh buatan sendiri; grouping 1200 ms + highlight persis skill.
- Lisensi plugin MIT menurut plugin.json; lisensi Remotion terpisah.

## Verifikasi
- JS `node --check` lolos; screenshot hasil/mobile dirender ulang headless;
  `demos/remotion-for-codex/screenshot.png` diperbarui via demo_screenshots.py.
- `scripts/validate.py` OK 0 error (14 peringatan lama), 22 tests OK.
  catalog.json tidak diubah, tidak commit.
