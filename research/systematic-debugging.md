# Dossier: systematic-debugging

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/systematic-debugging — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/systematic-debugging/SKILL.md`
  (1504 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Systematic Debugging; Overview; The Iron Law; When to Use; The Four Phases; Red Flags - STOP and Follow Process; your human partner's Signals You're Doing It Wrong; Common Rationalizations; Quick Reference; When Process Reveals "No Root Cause"; Supporting Techniques; Real-World Impact.
- Berkas di folder sumber (11): `CREATION-LOG.md`, `SKILL.md`, `condition-based-waiting-example.ts`, `condition-based-waiting.md`, `defense-in-depth.md`, `find-polluter.sh`, `root-cause-tracing.md`, `test-academic.md`, `test-pressure-1.md`, `test-pressure-2.md`, `test-pressure-3.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Teknik pendukung: root-cause tracing, defense-in-depth | bahan/alat skill | inventaris clone [VERIFIED] |
| condition-based-waiting, find-polluter (tidak dijalankan) | bahan/alat skill | inventaris clone [VERIFIED] |
| Uji tekanan proses | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Debugging terstruktur untuk bug, kegagalan tes, atau perilaku tak terduga, sebelum mengusulkan perbaikan: investigasi akar masalah, analisis pola, hipotesis dan pengujian, lalu implementasi, dengan red flag dan rasionalisasi umum yang harus dilawan. [VERIFIED frontmatter + fase sumber]

Alur inti: Reproduksi dan investigasi akar masalah → Analisis pola: yang bekerja vs yang rusak → Rumuskan satu hipotesis, uji minimal → Implementasi perbaikan akar → Tes regresi dan verifikasi.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `systematic-debugging` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/systematic-debugging/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Empat fase, tanpa menebak" — Hukum besi: akar masalah sebelum perbaikan. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/systematic-debugging/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menampilkan empat fasenya; skrip pendukung sumber tidak dijalankan.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
