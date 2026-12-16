# Banding demo seo-audit — gelombang 4 referensi (2026-12-16)

## Vonis demo lama: AI slop

- Template generik bersama (12.120 byte): panggung hijau gelap + 6 kartu
  teks; ±60% CSS adalah scene tak terpakai (browser, sidebar, film,
  swatch, morph, plus-lighter, gutter, dither, grain, iso).
- Interaksi satu-satunya: "Putar urutan"/"Langkah berikut" menggeser
  highlight antar-kartu. Nol masukan, nol temuan, nol laporan — padahal
  keluaran skill persis laporan audit terprioritas.
- Nol parameter sumber: ambang CWV, title 50–60, meta 150–160, ≤3 klik,
  aturan hreflang, dan peringatan deteksi schema tidak pernah muncul.

Bukti: `lama-desktop.png` (1200×800, dari `HEAD:demos/seo-audit/index.html`).

## Sumber dibaca ulang

SKILL.md sumber dibuka penuh 2026-12-16 (versi skill 1.2.0): penilaian
awal, batas deteksi schema (`web_fetch`/`curl` melewatkan JSON-LD suntikan
JS), urutan prioritas 1–5, audit teknis, internasional/hreflang, on-page,
kualitas konten/E-E-A-T, masalah umum per jenis situs, format keluaran,
alat, pertanyaan tugas, skill terkait. Teks panjang tidak disalin;
ringkasan orisinal Bahasa Indonesia.

## Demo baru

Konsol audit interaktif satu berkas (`demos/seo-audit/index.html`,
35.226 byte), Bahasa Indonesia:

1. Penilaian awal — jenis situs, gejala, akses Search Console, metode
   pemeriksaan schema (memilih `web_fetch`/`curl` memunculkan peringatan
   false-negative persis sumber).
2. Prioritas 1 crawlability & indexation — robots, sitemap, kedalaman
   klik (ambang ≤3), halaman yatim, terindeks vs diharapkan,
   noindex/kanonis, faceted navigation.
3. Prioritas 2 fondasi teknis — slider LCP/INP/CLS dengan ambang persis
   (<2,5 dtk / <200 ms / <0,1), mobile, HTTPS, struktur URL.
4. Prioritas 3 on-page — title/meta diketik dan dihitung langsung
   (50–60 / 150–160 karakter), jumlah H1, kata kunci di 100 kata pertama,
   alt text, duplikat, kanibalisasi.
5. Internasional (bila multi-bahasa) — self-reference, timbal-balik,
   `x-default`, kode tidak valid (`en-UK`), kanonis lintas-locale,
   locale tipis; lalu E-E-A-T/konten tipis (prioritas 4) dan otoritas (5).
6. Laporan langsung format sumber: skor kesehatan, prioritas teratas
   maks. 5, semua temuan (masalah · dampak · bukti · perbaikan ·
   prioritas), rencana aksi 4 kelompok (kritis / berdampak tinggi /
   quick wins / jangka panjang). Salin/Unduh laporan Markdown nyata.
7. Empat skenario dari "masalah umum per jenis situs" sumber: traffic
   turun, e-commerce faceted, multi-bahasa hreflang rusak, situs sehat.

## Verifikasi (Chromium headless shell, dump-dom + screenshot)

- Skenario traffic: skor 33, 15 temuan, 2 kritis, peringatan schema tampil.
- Skenario e-commerce: skor 30, 15 temuan, 1 kritis.
- Skenario multi-bahasa: skor 53, 8 temuan, 4 kritis hreflang/kanonis.
- Skenario sehat: skor 100, 0 temuan, keadaan kosong tampil.
- Overflow horizontal nol di 360/390/1200 (scrollWidth < innerWidth).
- Screenshot: `baru-desktop.png` 1200×800 (= `demos/seo-audit/screenshot.png`),
  `baru-mobile.png` 390×844; keduanya dilihat visual.

## Deviasi jujur

1. Tidak ada crawl situs nyata; kondisi dimasukkan manual/skenario lalu
   dinilai kerangka+ambang sumber.
2. Skor kesehatan 0–100 ringkasan demo; sumber tidak memberi skor numerik.
3. Referensi sumber (deteksi tulisan AI, SEO internasional) dan evals
   tidak disalin; alat eksternal tidak dijalankan.
4. Fidelitas tetap **1:1 dengan deviasi tercatat**, bukan 1:1 penuh.
