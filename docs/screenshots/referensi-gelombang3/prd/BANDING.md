# Banding demo prd — gelombang 3 referensi (2026-12-16)

## Vonis demo lama: AI slop

- Template generik bersama: 11.941 byte, sebagian besar CSS scene tak
  terpakai (browser, sidebar, film, swatch, morph, dither, grain, iso)
  yang tidak muncul di halaman.
- Interaksi satu-satunya: tombol "Putar urutan"/"Langkah berikut"
  menyorot 5 kartu teks berurutan. Tidak ada isian, tidak ada dokumen
  PRD yang dihasilkan — padahal keluaran skill persis itu.
- Isi hanya mengulang ringkasan katalog; standar kualitas sumber
  (kebutuhan konkret vs kata sifat kabur) tidak pernah didemonstrasikan.

Bukti: `lama-desktop.png` (screenshot katalog lama, 1200×800).

## Demo baru

Builder PRD interaktif satu berkas (`demos/prd/index.html`, 24.363 byte),
Bahasa Indonesia, mengikuti workflow sumber 1:1:

1. Discovery — masalah, pengguna sasaran (ringkasan eksekutif).
2. Analisis & scoping — tujuan terukur + di luar cakupan eksplisit.
3. Drafting skema ketat — 7 bagian tetap, checklist kelengkapan + skor %.
4. Kebutuhan konkret — pemeriksa kualitas menandai kata kabur
   ("cepat", "intuitif", dst.), requirement tanpa angka/ambang, tanpa
   cara uji, user story tanpa kriteria terima, metrik tanpa baseline,
   dan AI tanpa rencana evaluasi.
5. Risiko, roadmap, metrik — tabel risiko/mitigasi, roadmap per fase,
   metrik baseline→target→cara ukur.

Baris dinamis user story (US-), requirement (FR-, prioritas MoSCoW),
metrik (M-), risiko (R-) bisa ditambah/dihapus dengan penomoran ulang.
Bagian kebutuhan sistem AI (model, data, evaluasi, fallback) muncul
bila toggle AI aktif. Pratinjau Markdown langsung; tombol Salin dan
Unduh .md menghasilkan dokumen nyata. Preset contoh "Pencarian Cerdas
Katalog" (teks orisinal demo, bukan salinan contoh sumber) termuat
saat halaman dibuka; tombol Kosongkan mengosongkan semua.

## Verifikasi (Chromium headless /opt/meta-chromium, CDP)

- Skor awal preset 100%, lint hijau, Markdown 76 baris.
- Uji lint: requirement "Sistem harus cepat dan intuitif" → 3 temuan
  (2 kata kabur + tanpa angka). Preset ulang kembali 100%.
- Tambah/hapus requirement: 3→4→3. Kosongkan: skor 0%.
- Overflow horizontal: 1200px = 0, 390px = 0.
- Konsol bersih (tanpa error/exception).
- Screenshot: `baru-desktop.png` 1200×800 (= `demos/prd/screenshot.png`),
  `baru-mobile.png` 390×844; keduanya diperiksa visual.

## Deviasi

1. Wawancara discovery sumber diganti isian terpandu; tidak ada agen
   yang bertanya balik.
2. Contoh PRD sumber (Intelligent Search System) tidak disalin; preset
   pencarian cerdas ditulis orisinal untuk demo ini.
3. Pemeriksa kata kabur adalah daftar kata tetap demo, bukan penilaian
   model bahasa seperti yang dilakukan skill saat dijalankan agen.
