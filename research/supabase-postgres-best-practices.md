# Dossier: supabase-postgres-best-practices

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/supabase-postgres-best-practices — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/supabase-postgres-best-practices/SKILL.md`
  (278 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Supabase Postgres Best Practices; When to Apply; Rule Categories by Priority; How to Use; Full Compiled Document.
- Berkas di folder sumber (32): `AGENTS.md`, `SKILL.md`, `rules/advanced-full-text-search.md`, `rules/advanced-jsonb-indexing.md`, `rules/conn-idle-timeout.md`, `rules/conn-limits.md`, `rules/conn-pooling.md`, `rules/conn-prepared-statements.md`, `rules/data-batch-inserts.md`, `rules/data-n-plus-one.md`, `rules/data-pagination.md`, `rules/data-upsert.md`, `rules/lock-advisory.md`, `rules/lock-deadlock-prevention.md`, `rules/lock-short-transactions.md`, `rules/lock-skip-locked.md`, `rules/monitor-explain-analyze.md`, `rules/monitor-pg-stat-statements.md`, `rules/monitor-vacuum-analyze.md`, `rules/query-composite-indexes.md`, `rules/query-covering-indexes.md`, `rules/query-index-types.md`, `rules/query-missing-indexes.md`, `rules/query-partial-indexes.md` … (+8 berkas lain).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| rules/ query, conn, data, lock, monitor, schema, security, advanced | bahan/alat skill | inventaris clone [VERIFIED] |
| AGENTS.md kompilasi | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Optimasi performa dan praktik terbaik Postgres dari Supabase: indeks, pooling koneksi, batching, pagination, locking, monitoring, desain skema, dan keamanan privilege, dalam puluhan berkas rules/. [VERIFIED frontmatter: author supabase, license MIT]

Alur inti: Profil query lambat dengan explain analyze → Tambah indeks sesuai pola akses → Atur pooling dan batas koneksi → Batch dan paginasi yang benar → Pantau pg_stat_statements berkelanjutan.

## Lisensi + atribusi

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: supabase.

Atribusi: skill `supabase-postgres-best-practices` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/supabase-postgres-best-practices/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Query cepat dimulai dari skema" — Postgres · indeks · pooling · RLS. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/supabase-postgres-best-practices/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada database yang disentuh; kategori aturannya yang dipetakan.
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
