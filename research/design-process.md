# Dossier: design-process

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/design-process — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/design-process/SKILL.md`
  (2083 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Design Process; Hard Rules; The Process; Step 0 — Detect the Canvas Tool; Step 1 — Ask Why First (Chat Interview); Step 2 — Audit the App as It Is Today (Canvas + Codebase); Step 3 — Look at How Others Do It (Mobbin MCP or Web); Step 4 — Try 3 Directions with Explicit Trade-offs (Canvas); Step 5 — Check the Design System, Log Gaps & Execute; Quick Exit (When to Lighten the Process).
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Kanvas: Paper/Wonder/pen.dev/Figma MCP | bahan/alat skill | inventaris clone [VERIFIED] |
| Mobbin MCP atau web untuk benchmark | bahan/alat skill | inventaris clone [VERIFIED] |
| Jalur keluar cepat untuk tugas ringan | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Proses desain 5 langkah first-principles sebelum UI/kode: kunci masalah dan JTBD, audit layar nyata di kanvas, benchmark konvensi (Mobbin/web), eksplorasi 3 arah struktur, lalu terapkan design system. Dua gerbang berhenti manusia; bekerja dengan kanvas AI apa pun (Paper, Wonder, pen.dev, Figma MCP). [VERIFIED frontmatter sumber]

Alur inti: Deteksi alat kanvas yang dibawa pengguna → Wawancara kenapa; berhenti di Gerbang 1 → Audit aplikasi apa adanya di kanvas + codebase → Benchmark konvensi, tempel referensi di kanvas → 3 arah + trade-off; berhenti di Gerbang 2; eksekusi.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `design-process` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/design-process/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Kenapa dulu, baru layar" — 5 langkah first-principles · 2 gerbang manusia. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/design-process/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada kanvas/Mobbin yang diakses; demo menampilkan lima langkah dan dua gerbangnya.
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
