# Dossier: convex-best-practices

Tanggal riset: 2026-12-15, dibaca ulang + demo dibangun ulang 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (himpunan aturan skill
direplikasi sebagai auditor yang benar-benar memeriksa kode; teks/kode sumber
tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/convex-best-practices —
  clone dangkal 2026-12-15 (HEAD `b5f7deb`), lalu raw `SKILL.md` dibaca ulang
  2026-12-16: satu berkas 9.679 B di folder skill [VERIFIED].
- Struktur SKILL.md: Code Quality (ESLint plugin, 4 aturan), Documentation
  Sources, Instructions (Zen of Convex 5 butir, organisasi fungsi, validator
  args/returns, pola query berindeks, ConvexError, OCC, TypeScript Id/Doc,
  internal vs publik), Examples (CRUD lengkap), Best Practices (termasuk
  larangan `npx convex deploy`/git tanpa perintah eksplisit), Common Pitfalls
  (5), References (docs.convex.dev).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| `@convex-dev/eslint-plugin` 4 aturan | penegak aturan saat build | SKILL.md raw [VERIFIED] |
| Zen of Convex (5 butir) | kompas desain | SKILL.md raw [VERIFIED] |
| Pola CRUD + OCC (idempoten, patch langsung, Promise.all) | contoh kanonik | SKILL.md raw [VERIFIED] |
| Referensi docs.convex.dev (best-practices, error-handling, write conflicts, llms.txt) | rujukan wajib sebelum implementasi | SKILL.md raw [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Panduan membangun aplikasi Convex siap produksi: organisasi fungsi per domain,
validator argumen dan return di semua fungsi, query berbasis indeks, error
pengguna lewat ConvexError, minimasi konflik tulis OCC, tipe Id/Doc, dan
pemisahan fungsi internal dari publik, di bawah filosofi Zen of Convex.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE; API GitHub `license: null`,
dicek 2026-12-16) — ringkasan orisinal + atribusi; teks sumber tidak disalin.
Atribusi: skill `convex-best-practices` dari julianromli/ai-skills.

## Vonis demo lama + demo baru (`demos/convex-best-practices/index.html`)

Demo lama **slop**: templat generik 5 kartu highlight bergiliran + CSS mati,
tanpa satu pun aturan skill dijalankan (bukti:
`docs/screenshots/referensi-gelombang2/convex-best-practices/00-sebelum-demo-lama.png`
+ `BANDING.md` di folder yang sama).

Demo baru: **auditor kode Convex interaktif** satu berkas. Editor bernomor
baris diaudit otomatis terhadap 13 aturan turunan SKILL.md (4 ESLint + returns,
withIndex, ConvexError, null-check, 3 OCC, internal/publik, tipe Id). Temuan
per baris bisa diklik untuk melompat ke baris + melihat perbaikan; tombol
"Terapkan perbaikan aman" mentransformasi kode lalu audit ulang; 3 preset
orisinal (bermasalah / CRUD bersih / OCC). Terukur via Node dari fungsi audit
demo: bermasalah skor 0 (14 error, 4 peringatan), CRUD 100 (0 temuan), OCC 94
(1 peringatan), autofix 8 perbaikan mengangkat 0 → 16. Screenshot desktop/
CRUD/autofix/mobile di folder banding di atas; `screenshot.png` demo diperbarui
1200×800.

## Deviasi dari 1:1 + alasan

1. Tidak ada backend/deployment Convex yang dijalankan; yang direplikasi
   himpunan aturannya sebagai analisis statis heuristik regex lokal, bukan
   parser TypeScript atau ESLint plugin asli — dinyatakan terbuka di demo.
2. Teks SKILL.md diringkas orisinal; contoh kode preset/perbaikan ditulis
   sendiri mengikuti pola skill, bukan menyalin contoh sumber.
3. Aturan agen (jangan deploy/git tanpa perintah) dan kewajiban membaca docs
   terbaru ditampilkan sebagai panel rujukan, tidak bisa diaudit dari kode.

## Yang tidak terverifikasi

- Perilaku runtime Convex/ESLint plugin asli tidak dijalankan.
- Heuristik auditor bisa melewatkan pola di luar regex-nya (mis. fungsi yang
  didefinisikan tidak langsung sebagai `export const`).

## Status fidelitas

**1:1 dengan deviasi tercatat** — aturan, parameter, dan alur skill setia pada
SKILL.md yang dibaca ulang 2026-12-16; runtime diganti auditor orisinal yang
dinyatakan terbuka.
