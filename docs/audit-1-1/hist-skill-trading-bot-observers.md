# Audit 1:1 — hist-skill-trading-bot-observers

Tanggal audit: 2026-12-15. Slug ini saja; `data/catalog.json` tidak disentuh,
tidak commit. Sumber adalah aset lokal Maringai, bukan situs eksternal.

## Bukti yang benar-benar diperiksa

- `research/hist-skill-trading-bot-observers.md`, wrapper
  `skills/hist-skill-trading-bot-observers/SKILL.md`, `example.svg`,
  `demos/hist-skill-trading-bot-observers/index.html` dibaca penuh.
- Sumber asli `~/workspace/custom-skills/trading_bot_observers/`:
  SKILL.md 19.811 byte/421 baris, skill.yaml 318 byte, total 20.129 byte,
  SHA256 SKILL.md
  `1c98814eb43cf7e0eda946fea09ce3fa73dc95a072b818ae76b9f05e9f3f5fa8`,
  identik dengan salinan your_files; zip 8.482 byte. Tanpa LICENSE/kode.
- Kasus kalibrasi diverifikasi ke teks sumber: close 101/volume 320
  RULES_FOLLOWED, gap 12:05 UTC (heartbeat 12:04+12:06), fill
  40@2.04+60@2.06 VWAP 2.052 total 5.50, drift 40/1.000 vs 12/300
  sama-sama 4%, insiden candle telat 8 detik + scheduler 2 detik.
- Screenshot `docs/screenshots/audit-1-1/`:
  `hist-skill-trading-bot-observers-sumber.png` (SKILL.md asli dirender
  apa adanya), `-hasil-sebelum.png`, `-hasil.png`,
  `-hasil-mobile.png` (390x844). Video X sumber tidak dibuka ulang;
  inventarisnya ada di SKILL.md dan caption "leaked prompt" tetap
  dilabeli klaim belum terverifikasi.

## Perbedaan ditemukan

1. **Klaim tanpa em dash dilanggar demo sendiri**: demo memuat 5 em dash
   sambil menulis "Tanpa em dash, sesuai syarat Maringai"; wrapper
   SKILL.md memuat 3. Sumber asli 0.
2. **Log seolah live**: auto-jalan saat load, mengulang selamanya
   (modulo), jam palsu +7 detik per baris, status "mengamati" dan titik
   hijau berdenyut, padahal ini kalibrasi fiktif dan observer belum
   dibangun. Tombol Bersihkan tidak mereset urutan/jam.
3. Visual lama krem generik perpustakaan; kartu observer tanpa bukti
   angka kalibrasi, log terpotong di screenshot. `example.svg` templat
   generik magenta.

## Perbaikan dilakukan

- Demo dibangun ulang sebagai konsol observasi gelap (grid blueprint,
  mono, aksen per observer): tiap kartu memuat visualisasi kalibrasi
  persis sumber (aturan 101>100/320, timeline gap 12:05, bar VWAP
  2,052/total 5,50, bar drift 4%=4%, timeline candle +8 dtk/scheduler
  2 dtk), cap READ-ONLY, chip byte + SHA256 terpotong.
- Log jujur: tidak autoplay, jalan sekali 9 baris berlabel [1/9]..[9/9]
  tanpa jam palsu, berhenti di akhir (tombol jadi Jalankan ulang),
  jeda/lanjut, Bersihkan mereset urutan + progres. Tes headless:
  setelah selesai 9 baris dan tetap 9 baris 2,2 detik kemudian.
- Em dash dihapus dari demo dan wrapper: terverifikasi grep 0 di
  keduanya. Dossier mencatat perbaikan ini. `example.svg` diganti
  cover konsol lima observer (juga 0 em dash). Screenshot katalog
  diregenerasi dari frame kalibrasi berjalan.
- JS `node --check` lolos, validator repo 0 error, 22 unit test lolos.

## Deviasi tersisa (tercatat, jujur)

- Sumber adalah spesifikasi teks; tidak ada bot, event store, dashboard,
  atau observer yang benar-benar jalan. Demo adalah visualisasi
  kalibrasi fiktif berlabel, bukan sinyal/saran finansial.
- Isi video X asal tidak dicek ulang pada audit ini.

## Vonis

**1:1 dengan deviasi tercatat** — lima peran, angka kalibrasi, batas
read-only, dan syarat tanpa em dash kini cocok dengan sumber lokal
terverifikasi hash. Bukan bukti bot/observer sudah dibangun. Saran
katalog (tidak diedit di sini): zip tercatat 8.3K, ukuran persis
8.482 byte.
