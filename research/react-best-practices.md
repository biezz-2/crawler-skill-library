# Dossier: react-best-practices

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/react-best-practices — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/react-best-practices/SKILL.md`
  (948 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Vercel React Best Practices; When to Apply; Rule Categories by Priority; Quick Reference; How to Use; Full Compiled Document.
- Berkas di folder sumber (76): `AGENTS.md`, `README.md`, `SKILL.md`, `metadata.json`, `rules/_sections.md`, `rules/_template.md`, `rules/advanced-effect-event-deps.md`, `rules/advanced-event-handler-refs.md`, `rules/advanced-init-once.md`, `rules/advanced-use-latest.md`, `rules/async-api-routes.md`, `rules/async-cheap-condition-before-await.md`, `rules/async-defer-await.md`, `rules/async-dependencies.md`, `rules/async-parallel.md`, `rules/async-suspense-boundaries.md`, `rules/bundle-analyzable-paths.md`, `rules/bundle-barrel-imports.md`, `rules/bundle-conditional.md`, `rules/bundle-defer-third-party.md`, `rules/bundle-dynamic-imports.md`, `rules/bundle-preload.md`, `rules/client-event-listeners.md`, `rules/client-localstorage-schema.md` … (+52 berkas lain).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Puluhan rules/ terprioritas (async, bundle, server, client, rerender, rendering, js, advanced) | bahan/alat skill | inventaris clone [VERIFIED] |
| AGENTS.md kompilasi | bahan/alat skill | inventaris clone [VERIFIED] |
| metadata author vercel v1.0.0 | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Panduan optimasi performa React dan Next.js dari Vercel Engineering: 8 kategori aturan terprioritas dari eliminasi waterfall dan bundle size (kritis) sampai pola JavaScript tingkat lanjut, dalam puluhan berkas rules/. [VERIFIED frontmatter: author vercel, license MIT]

Alur inti: Audit waterfall pengambilan data → Pangkas bundle: impor langsung, dinamis, preload → Optimasi server: cache dan dedup request → Rapikan fetching klien dan re-render → Ukur ulang sebelum mengklaim lebih cepat.

## Lisensi + atribusi

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.

Atribusi: skill `react-best-practices` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/react-best-practices/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Waterfall dulu yang dibunuh" — Vercel Engineering · 8 kategori terprioritas. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/react-best-practices/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menampilkan enam dari delapan kategori; teks aturan tidak disalin.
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

## Gelombang web-ui (2026-12-16): demo dibangun ulang

Sumber dibuka ulang hari ini: halaman GitHub folder skill (crawl
2026-12-16 02:45 UTC) + sparse clone repo ke scratch lokal, HEAD
`ea6d477`. Dibaca sebagai teks: `SKILL.md`, `README.md`,
`metadata.json`, `rules/_sections.md`, `rules/async-parallel.md`,
`rules/bundle-barrel-imports.md`, kepala `AGENTS.md`. Screenshot
halaman GitHub sumber tidak bisa diambil dari VM ini (Chromium
headless: `ERR_TUNNEL_CONNECTION_FAILED`); sumber memang tidak punya
antarmuka visual — ia dokumen Markdown + 70 berkas rule, jadi
perbandingan 1:1 adalah struktur/isi, bukan pixel.

Fakta terverifikasi dari sumber [VERIFIED]:

- 70 berkas rule (72 berkas di `rules/` termasuk `_sections.md` dan
  `_template.md`): async 6, bundle 6, server 10, client 4,
  rerender 15, rendering 11, js 14, advanced 4. SKILL.md menyebut
  "70 rules across 8 categories"; abstrak `metadata.json` masih
  menyebut "40+ rules" (basi terhadap inventaris).
- Tabel prioritas: 1 Eliminating Waterfalls CRITICAL `async-`,
  2 Bundle Size Optimization CRITICAL `bundle-`, 3 Server-Side
  Performance HIGH `server-`, 4 Client-Side Data Fetching
  MEDIUM-HIGH `client-`, 5 Re-render Optimization MEDIUM
  `rerender-`, 6 Rendering Performance MEDIUM `rendering-`,
  7 JavaScript Performance LOW-MEDIUM `js-`, 8 Advanced Patterns
  LOW `advanced-`.
- `async-parallel`: impact CRITICAL, klaim "2-10× improvement",
  contoh 3 round trip sekuensial vs `Promise.all`.
- `bundle-barrel-imports`: impact CRITICAL, "200-800ms import cost";
  contoh lucide-react 1.583 modul; anjuran Next.js 13.5+
  `experimental.optimizePackageImports`.
- README: awalnya dibuat @shuding di Vercel; build `pnpm build`
  mengompilasi `rules/` menjadi `AGENTS.md` (3.810 baris) dengan ID
  alfabetis per judul — urutan ID AGENTS.md berbeda dari urutan
  Quick Reference SKILL.md.

Penilaian demo lama (screenshot 1200×800 dilihat): template generik
bersama (Georgia + teal, kartu seragam, CSS adegan tak terpakai),
hanya 6 dari 8 kategori (js + advanced hilang), tanpa nama rule,
tanpa level impact selain "KRITIS", judul "Waterfall dulu yang
dibunuh" tanpa visualisasi waterfall, interaksi hanya siklus
highlight, dan label `[VERIFIED ...]` bocor ke copy hero. Generik/
slop — dibangun ulang.

Demo baru satu berkas (`demos/react-best-practices/index.html`,
720 baris, implementasi orisinal, tanpa aset/font eksternal —
stack sistem menyerupai Geist):

- Hero hitam ala Vercel: kutipan `_sections.md` "Waterfalls are the
  #1 performance killer", statistik 70 rule / 8 kategori / klaim
  2–10× / biaya barrel 200–800 ms.
- Tabel prioritas persis struktur SKILL.md + jumlah rule per
  kategori; klik baris melompat ke kelompok rule.
- Simulator waterfall dashboard: garis waktu Gantt dihitung terbuka
  di kode (model ilustratif, dinyatakan bukan benchmark; jangkar
  800 ms = batas atas klaim barrel sumber). Delapan saklar, satu
  per kategori (async-parallel, bundle-barrel-imports,
  server-cache-react, client-swr-dedup, rerender-memo,
  rendering-content-visibility, js-index-maps,
  advanced-init-once), hemat marginal dihitung dari keadaan
  sekarang, tombol "Terapkan berurutan 1→8", metrik siap
  interaktif/request/bundle/respons klik, alur audit 5 langkah
  tercentang otomatis. Kondisi awal model 2.200 ms / 9 request /
  612 KB; semua aktif 753 ms / 6 request / 148 KB.
- Contoh Incorrect vs Correct ditulis ulang orisinal + catatan
  `optimizePackageImports` dari rule sumber.
- Indeks lengkap 70 rule dengan glosarium Indonesia ringkas,
  pencarian, dan filter kategori. Slug diverifikasi programatis
  terhadap inventaris folder sumber: 70/70 sama persis, 0 hilang,
  0 tambahan.
- Bagian When to Apply / How to Use / level impact dari sumber.
  `?semua=1` atau `?fix=1,2` memilih keadaan awal simulator.

Bukti: screenshot Chromium headless dilihat —
`docs/screenshots/react-best-practices/desktop.png` (1440×1000),
`mobile.png` (390×844), `simulator-semua-aktif.png` (1440×2600),
halaman penuh desktop dan mobile per potongan, keadaan
`?fix=1,2`; screenshot demo 1200×800 diperbarui; `node --check`
atas skrip demo lolos. Cacat ditemukan dari screenshot dan
diperbaiki: selector `.hero-stats div`/`.metrics div` ikut mengenai
div anak (label statistik melorot), teks batang terpotong di tepi
kanan (label kecil dipindah ke luar batang), label lane terpotong
(dilebarkan + dipendekkan), tabel prioritas mobile meluber
(kolom prefix disembunyikan penuh + table-layout fixed), label
sumbu Gantt mobile bertumpuk, ruang kosong kolom kiri simulator
diisi ringkasan aktif + alur audit.

Deviasi tersisa: tidak ada antarmuka klien yang direplikasi (sumber
memang panduan Markdown, bukan alat) sehingga 1:1 pixel tidak
berlaku dan tidak diklaim; angka simulator model fiktif berjangkar
dua klaim rule sumber, bukan pengukuran; satu saklar mewakili satu
rule contoh per kategori, 62 rule lain hanya tampil sebagai indeks;
glosarium diterjemahkan ringkas, teks rule lengkap tidak disalin;
nomor urut indeks mengikuti Quick Reference SKILL.md, bukan ID
alfabetis AGENTS.md. Status fidelitas tetap **1:1 dengan deviasi
tercatat**.
