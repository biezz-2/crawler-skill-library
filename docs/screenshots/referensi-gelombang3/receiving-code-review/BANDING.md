# Banding demo receiving-code-review — referensi gelombang 3

Tanggal: 2026-12-16. Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/receiving-code-review
(tanpa lisensi eksplisit — ringkasan orisinal + atribusi, teks sumber tidak disalin).

## Vonis demo lama: AI slop (template generik)

- `00-sebelum-demo-lama.png` — demo lama hanya 5 kartu langkah yang di-highlight
  bergantian oleh tombol "Putar urutan / Langkah berikut". Tidak ada komentar
  review yang masuk, tidak ada klasifikasi, verifikasi, atau draf balasan.
- Berkas lama (12.085 byte) memuat CSS sisa template yang tidak dipakai sama
  sekali: scene browser, sidebar, film, morph, plus-lighter, gutter, dither,
  grain, iso — bukti tempelan template lintas entri, bukan demo yang dirancang
  untuk skill ini.

## Demo baru

Meja triase review interaktif, skenario fiktif PR "tambah ekspor CSV laporan"
dengan 4 komentar masuk (bug valid, komentar kabur, saran plugin/YAGNI dari
bot, saran menghapus validasi yang keliru). Per komentar pengguna wajib
berurutan: klasifikasi → pilih verifikasi teknis → keputusan
(implementasikan/klarifikasi/push back) → sunting draf balasan thread yang
diperiksa linter pola terlarang ("siap, langsung diubah", terima kasih
berlebihan, dll. — tombol selesai terkunci selama pola terdeteksi).
Keputusan implementasi masuk antrean satu per satu; selesai keempatnya muncul
tabel ringkasan triase. Ditambah panel "komentar review-mu sendiri":
klasifikasi heuristik kata kunci (dinyatakan terbuka, bukan AI) + checklist
verifikasi + kerangka balasan.

## Bukti

- `01-desktop-awal.png` — keadaan awal 1440px.
- `02-desktop-linter-terlarang.png` — draf "Siap, langsung diubah! Terima
  kasih banyak!" ditolak linter, tombol selesai nonaktif.
- `03-desktop-ringkasan.png` — 4/4 selesai, antrean implementasi + tabel
  ringkasan.
- `04-desktop-komentar-sendiri.png` — klasifikasi heuristik komentar tempelan
  (vonis YAGNI + checklist).
- `05-mobile-390.png`, `06-mobile-390-proses.png` — mobile 390px.
- `demos/receiving-code-review/screenshot.png` diperbarui (1200×800).

## Verifikasi (Chromium headless, CDP)

- Alur penuh disimulasikan klik: 4 komentar selesai, progres "4 / 4",
  antrean berisi 1 item implementasi, ringkasan tampil.
- Linter terlarang terpicu dan mengunci tombol selesai; draf bersih membuka lagi.
- Overflow horizontal: 390px = 0; 1440px ≤ 0 (scrollWidth − innerWidth = −15,
  selisih scrollbar).
- Konsol bersih: tanpa error/exception/log-error selama seluruh alur.

## Deviasi

1. Skenario, komentar, dan kode contoh fiktif orisinal; tidak ada review nyata
   atau thread GitHub yang diproses/diposting.
2. Klasifikasi panel "komentar sendiri" heuristik kata kunci sederhana yang
   dinyatakan terbuka, bukan penilaian model; vonis akhir tetap verifikasi
   pengguna terhadap kode.
3. Teks SKILL.md sumber diringkas orisinal berbahasa Indonesia (tanpa lisensi
   eksplisit), bukan verbatim.
