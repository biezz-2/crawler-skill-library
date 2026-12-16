# Dossier: seo-audit

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/seo-audit — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/seo-audit/SKILL.md`
  (2383 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): SEO Audit; Initial Assessment; Audit Framework; Technical SEO Audit; International SEO & Localization; On-Page SEO Audit; Content Quality Assessment; Common Issues by Site Type; Output Format; References; Tools Referenced; Task-Specific Questions; Related Skills.
- Berkas di folder sumber (4): `SKILL.md`, `evals/evals.json`, `references/ai-writing-detection.md`, `references/international-seo.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| references: ai-writing-detection, international-seo | bahan/alat skill | inventaris clone [VERIFIED] |
| evals/evals.json | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Meng audit dan mendiagnosis masalah SEO: teknis (crawlability, indexation, kecepatan/Core Web Vitals, mobile, HTTPS, struktur URL), internasional (hreflang), dan on-page (title, meta, heading, konten, gambar, tautan internal), dengan urutan prioritas. [VERIFIED frontmatter sumber]

Alur inti: Penilaian awal: konteks dan gejala → Audit teknis berurutan prioritas → Audit internasional bila multi-bahasa → Audit on-page per halaman penting → Rekomendasi terprioritas dampak.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `seo-audit` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/seo-audit/index.html`)

Dibangun ulang gelombang 4 (2026-12-16) setelah demo lama dinilai AI slop
(template kartu generik, interaksi hanya menggeser highlight, nol parameter
sumber). Sumber dibaca ulang penuh hari itu (versi skill 1.2.0). Demo baru
konsol audit interaktif Bahasa Indonesia: penilaian awal + metode schema
(peringatan false-negative `web_fetch`/`curl`), masukan per lapisan
prioritas 1–5 dengan ambang persis sumber (≤3 klik; LCP <2,5 dtk, INP
<200 ms, CLS <0,1; title 50–60 dan meta 150–160 karakter dihitung saat
mengetik; satu H1; kata kunci di 100 kata pertama; aturan hreflang
self-reference/timbal-balik/`x-default`/kode valid/kanonis per locale),
laporan langsung format keluaran sumber (prioritas teratas maks. 5, temuan
masalah·dampak·bukti·perbaikan·prioritas, rencana aksi kritis/berdampak
tinggi/quick wins/jangka panjang), salin/unduh Markdown, dan 4 skenario
(traffic turun, e-commerce faceted, multi-bahasa hreflang rusak, sehat).
Terverifikasi Chromium headless: skor/temuan 33/15, 30/15, 53/8, 100/0;
overflow nol 360/390/1200. Bukti + vonis:
`docs/screenshots/referensi-gelombang4/seo-audit/BANDING.md`
(lama-desktop, baru-desktop 1200×800 = `demos/seo-audit/screenshot.png`,
baru-mobile 390×844).

## Deviasi dari 1:1 + alasan

1. Tidak ada crawl situs nyata; kondisi dimasukkan manual/skenario lalu
   dinilai kerangka, ambang, dan format keluaran sumber.
2. Skor kesehatan 0–100 adalah ringkasan demo; sumber tidak memberi skor
   numerik (urutan prioritas dan dampaknya dari sumber).
3. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
4. Berkas pendukung sumber (referensi, evals) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
