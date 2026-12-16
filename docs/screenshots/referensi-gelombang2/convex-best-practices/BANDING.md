# Banding referensi gelombang 2 — convex-best-practices

Sumber dibaca ulang 2026-12-16 (raw GitHub):
`julianromli/ai-skills/skills/convex-best-practices/SKILL.md` (satu berkas, 9.679 B),
repo tanpa LICENSE (`license: null` via API) [VERIFIED].

## Vonis demo lama (`00-sebelum-demo-lama.png`): SLOP

Templat generik gelombang awal: 5 kartu bernomor yang di-highlight bergiliran
tombol "Putar urutan", panel alur statis, dan ±150 baris CSS mati (browser/sidebar/
film/morph/dither/grain) yang tidak dipakai adegan ini. Tidak ada satu pun aturan
skill yang benar-benar dijalankan: tidak ada kode Convex, tidak ada validator,
tidak ada temuan. Mengganti judulnya dengan skill lain tidak mengubah apa pun.

## Yang dibangun ulang (`demos/convex-best-practices/index.html`, satu berkas)

Auditor kode Convex interaktif nyata terhadap 13 aturan yang diturunkan dari
SKILL.md: 4 aturan `@convex-dev/eslint-plugin` (no-old-registered-function-syntax,
require-argument-validators, explicit-table-ids, import-wrong-runtime) + validator
returns, withIndex vs .filter(), ConvexError, null-check db.get, OCC (patch
langsung, idempoten, Promise.all), internal vs publik, v.id()/Id<T> vs string/any.

- Editor dengan nomor baris, audit otomatis saat mengetik; temuan per baris
  (error/peringatan), skor 100 − 11×error − 6×peringatan, daftar periksa
  LOLOS/GAGAL per aturan.
- Klik temuan: melompat + menyeleksi baris di editor, panel perbaikan berisi
  alasan dan contoh kode benar.
- "Terapkan perbaikan aman": transformasi nyata (args:{}/returns:v.null()
  disisipkan, nama tabel ditebak dari nama Id, Error→ConvexError + impor),
  lalu audit ulang.
- 3 preset orisinal: kode bermasalah, CRUD sesuai skill, OCC & konflik tulis.
  Zen of Convex (5) dan aturan agen (jangan deploy/git tanpa perintah) + tautan
  dokumentasi resmi tetap tampil.

## Bukti terukur (Node, fungsi audit diekstrak dari berkas demo)

- Preset bermasalah: skor 0 — 14 error, 4 peringatan, 4 fungsi.
- Preset CRUD: skor 100 — 0 temuan.
- Preset OCC: skor 94 — 1 peringatan (await berurutan di loop reorder).
- Autofix preset bermasalah: 8 perbaikan, skor 0 → 16 (6 error, 3 peringatan
  tersisa = keputusan desain: impor Node, sintaks lama, indeks, internal, null).
- Screenshot: `hasil-desktop-1440.png`, `hasil-crud-bersih-1440.png`,
  `hasil-autofix-1440.png`, `hasil-mobile-390.png` (Chromium headless,
  diperiksa visual; header mobile diperbaiki setelah tangkapan pertama).

## Deviasi

Analisis heuristik regex lokal, bukan parser TypeScript/@convex-dev/eslint-plugin
asli dan bukan backend Convex yang dijalankan — dinyatakan terbuka di demo.
Contoh kode preset dan teks perbaikan ditulis orisinal; teks SKILL.md tidak disalin.
