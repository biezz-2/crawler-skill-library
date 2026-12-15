# Audit 1:1 — hist-video-skill-extract-trading

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat**
(pola ekstraksi dan isi skill hasil persis artefak; frame/video
pihak ketiga tidak ditampilkan).

## Bukti
- Sumber sah dibaca ulang: skill hasil
  `~/workspace/custom-skills/trading_bot_observers/SKILL.md`
  (5 observer read-only, PREPARE, SQLite append-only, inventaris
  sumber) dan dossier ekstraksi (video 117,7 dtk 1440×2160,
  118 frame 1 fps, 13 frame penuh, 6 sheet, audio 16 kHz musik
  tanpa narasi). Video/frame pengunggah X tidak disalin.
- Screenshot: [sumber](../screenshots/audit-1-1/hist-video-skill-extract-trading-sumber.png)
  (kartu bukti artefak lokal) ·
  [hasil](../screenshots/audit-1-1/hist-video-skill-extract-trading-hasil.png)
  1280×900 · [mobile](../screenshots/audit-1-1/hist-video-skill-extract-trading-hasil-mobile.png).
  Hasil disalin ke `demos/hist-video-skill-extract-trading/screenshot.png`.
- Uji: DOM headless memuat tepat 41 kartu tag; `node --check` OK.

## Perbedaan ditemukan
1. Demo lama **mengarang** 40 kartu: 5 observer × 8 kategori
   berulang dengan deskripsi sama, padahal daftar tag asli ada
   di inventaris sumber skill hasil.
2. Filter demo (batas/data/peringatan/log) tidak cocok dengan
   kategori data, sehingga beberapa filter menampilkan kosong.
3. Label timeline terpotong di dalam batang hitam; teks
   "timeline frame mock" dan emoji; klaim "40 section" tanpa
   penjelasan asal angkanya.

## Perbaikan (slug ini saja)
- Demo ditulis ulang: 41 tag persis urutan video
  (`prompt` pembuka, 40 section isi, `reference` promosi
  referral yang dikeluarkan dari workflow, tautannya tidak
  direproduksi), tersaring per 10 fase skill hasil.
- Timeline 13 titik frame penuh berlabel terbaca; statistik
  ekstraksi persis dossier; lima peran observer persis skill
  hasil dengan batas read-only; tanpa emoji/mock.
- Skill library dan dossier mencatat verifikasi 41 tag.
  Katalog tidak diedit, tidak commit.

## Deviasi tersisa
- Batang timeline penanda waktu, bukan frame asli (lisensi).
- Isi tiap section parafrase di skill hasil; demo hanya memetakan
  tag ke fase, bukan menampilkan teks prompt video.
- Screenshot sumber adalah kartu bukti, bukan frame video.

## Vonis
**1:1 dengan deviasi tercatat.** Angka 40 section sekarang
terbukti asalnya, dan tidak ada lagi data karangan di demo.
