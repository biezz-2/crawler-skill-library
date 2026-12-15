# Audit 1:1 — recreate-animation-page-astra

Tanggal: 2026-12-15 (WIB). Vonis: **deviasi-tercatat** (sistem + parameter
format mengikuti temuan live browser sebelumnya; screenshot sumber tidak
bisa diambil ulang oleh subagen ini).

## Bukti sumber vs hasil

- Sumber adalah artikel X Bruno (@BrunoF566, 14 Des 2026). Fetch teks X
  terblokir policy alat dan subagen tidak punya live browser, jadi
  **tidak ada screenshot sumber baru** — bukti isi tetap temuan live browser
  Maringai 2026-12-15 02:32–02:36 WIB yang diringkas di
  `research/recreate-animation-page-astra.md` (720×1280 30fps, karakter =
  fungsi, JSON per episode, 6 still QC, caption <6 kata, dua format contoh
  oddhourtales + allyollyo). Screenshot sumber tidak dikarang.
- Hasil: `recreate-animation-page-astra-hasil.png` (1280×800),
  `recreate-animation-page-astra-hasil-frame.png` (4 frame berurutan:
  sosok horor muncul bertahap, sanity menurun, shot menyetir hard cut
  2→3→4→1 termasuk hujan), `recreate-animation-page-astra-hasil-qc.png`
  (strip 6 still QC).

## Perbedaan yang ditemukan + perbaikan

1. Parameter penulis yang belum tampil kini ditampilkan: **strip 6 still
   QC** dirender dari fungsi scene yang sama (3 horor + 3 menyetir),
   label timecode 720×1280·30FPS dan 16:9-dalam-9:16 pada bingkai.
2. Visual ditingkatkan: latar glow merah/biru per format, bingkai ponsel
   berlapis + grain film, judul display lebih besar. Badge timecode horor
   sempat menimpa judul notepad — dipindah ke bawah HUD, diverifikasi
   screenshot ulang.
3. Bug jeda: waktu berjalan tidak dibekukan sehingga resume melompat;
   diperbaiki (elapsed dibekukan saat jeda).
4. Interaksi diuji: voting JANGAN tercatat (contoh 38/62 berlabel contoh),
   0 error console, mobile 390px overflow-x 0. Caption horor terverifikasi
   <6 kata dengan 1 kata aksen merah; menyetir 4 shot hard cut tiap 3 dtk,
   caption di bar hitam bawah, tanpa voice — sesuai parameter temuan.

## Deviasi + sebab

- Adegan/caption/angka voting rekonstruksi prosedural, bukan frame
  oddhourtales/allyollyo — aturan penulis sendiri: curi format, bukan
  karakter/cerita; aset akun contoh tidak berlisensi untuk disalin.
- Tanpa audio: SFX sintesis sinkron JSON adalah parameter sistem, tidak
  direproduksi di halaman demo.
- Palet/hex style bible persis akun contoh tidak tercatat di temuan;
  palet demo pilihan kami.
- Pembuka verifikasi penuh: tangkapan artikel/video contoh dari live
  browser Maringai untuk perbandingan frame sumber-vs-hasil.

## Vonis

**deviasi-tercatat.** Bukan terverifikasi-1-1: tidak ada bukti visual
sumber yang bisa dibandingkan ulang di audit ini.
