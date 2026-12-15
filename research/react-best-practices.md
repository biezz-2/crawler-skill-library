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
