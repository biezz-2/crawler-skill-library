# Dossier: supabase-postgres-best-practices

Tanggal riset: 2026-12-15, diverifikasi ulang + demo dibangun ulang
2026-12-16 (referensi gelombang 4). Status fidelitas: **1:1 dengan
deviasi tercatat** (struktur kategori/aturan dan parameter kunci
direplikasi dalam demo orisinal; teks/kode/aset sumber tidak disalin —
lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/supabase-postgres-best-practices
  — dibuka 2026-12-16: daftar folder (`rules/`, `AGENTS.md`, `SKILL.md`),
  isi `SKILL.md` penuh, inventaris `rules/` (30 berkas), dan isi dua
  berkas aturan: `rules/query-missing-indexes.md` dan
  `rules/data-pagination.md` [VERIFIED].
- Riset sebelumnya: clone dangkal repo ke `/tmp/julianromli-ai-skills`
  2026-12-15, HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f`.
- Frontmatter `SKILL.md`: name `supabase-postgres-best-practices`,
  license MIT, metadata author `supabase`, version `1.0.0` [VERIFIED].
- Struktur `SKILL.md`: Supabase Postgres Best Practices; When to Apply
  (6 situasi); Rule Categories by Priority (8 kategori); How to Use
  (tiap berkas aturan: penjelasan, SQL keliru, SQL benar, opsional
  EXPLAIN/metrik, konteks/referensi, catatan Supabase); Full Compiled
  Document (`AGENTS.md`).
- 8 kategori persis sumber: 1 Query Performance CRITICAL `query-`;
  2 Connection Management CRITICAL `conn-`; 3 Security & RLS CRITICAL
  `security-`; 4 Schema Design HIGH `schema-`; 5 Concurrency & Locking
  MEDIUM-HIGH `lock-`; 6 Data Access Patterns MEDIUM `data-`;
  7 Monitoring & Diagnostics LOW-MEDIUM `monitor-`; 8 Advanced Features
  LOW `advanced-`.
- Inventaris `rules/` 30 berkas [VERIFIED 2026-12-16]: query 5
  (composite/covering/index-types/missing/partial-indexes), conn 4
  (idle-timeout, limits, pooling, prepared-statements), security 3
  (privileges, rls-basics, rls-performance), schema 5 (data-types,
  foreign-key-indexes, lowercase-identifiers, partitioning,
  primary-keys), lock 4 (advisory, deadlock-prevention,
  short-transactions, skip-locked), data 4 (batch-inserts, n-plus-one,
  pagination, upsert), monitor 3 (explain-analyze, pg-stat-statements,
  vacuum-analyze), advanced 2 (full-text-search, jsonb-indexing).
- `query-missing-indexes.md` [VERIFIED isi]: dampak CRITICAL,
  "100-1000x faster queries on large tables"; contoh seq scan cost
  s.d. 25000.00 rows=100 vs index scan cost 0.42..8.44; indeks sisi
  foreign key untuk JOIN.
- `data-pagination.md` [VERIFIED isi]: dampak MEDIUM-HIGH, keyset O(1)
  di kedalaman berapa pun; OFFSET halaman 10000 (limit 20) memindai
  200.000 baris; kursor multi-kolom memuat semua kolom urutan.

## Ringkasan isi (orisinal, bukan salinan)

Panduan optimasi performa Postgres dari Supabase untuk agent yang
menulis/meninjau query, merancang skema, memasang indeks, mengatur
pooling, atau bekerja dengan RLS. Aturan dipecah per berkas agar bisa
dibaca selektif sesuai masalah, diurutkan dampaknya agar yang CRITICAL
dikerjakan dulu.

Alur inti: Profil query lambat dengan explain analyze → Tambah indeks
sesuai pola akses → Atur pooling dan batas koneksi → Batch dan
paginasi yang benar → Pantau pg_stat_statements berkelanjutan.

## Lisensi + atribusi

MIT (frontmatter `SKILL.md`) [VERIFIED]; author: supabase, versi 1.0.0,
di koleksi julianromli/ai-skills. Entri perpustakaan ini ringkasan
orisinal berbahasa Indonesia + demo implementasi sendiri; tidak ada
teks panjang, kode, atau aset sumber yang disalin.

## Demo yang dibangun ulang (`demos/supabase-postgres-best-practices/index.html`)

Demo lama template generik (6 kartu + tombol putar sorotan) diganti
2026-12-16: chip "kapan dipakai" 6 situasi; tabel 8 kategori prioritas
yang menyaring penjelajah 30 aturan (cari + klik, panel keliru→benar
SQL tulisan sendiri, dua aturan ★ bertanda isi terverifikasi);
simulator indeks (slider ukuran tabel → plan seq vs index scan + rasio
cost) dan simulator paginasi (slider kedalaman halaman → baris
dipindai OFFSET vs keyset + SQL terhitung); alur kerja 5 langkah;
sumber/lisensi/deviasi di footer. Screenshot desktop+mobile di
`docs/screenshots/referensi-gelombang4/supabase-postgres-best-practices/`
(+ `BANDING.md`, screenshot lama sebagai `00-sebelum-…`), screenshot
demo 1200×800 diperbarui.

## Deviasi dari 1:1 + alasan

1. Tidak ada database yang disentuh; angka simulator model ilustratif
   dari pola EXPLAIN sumber, bukan benchmark nyata.
2. Isi 28 dari 30 berkas aturan tidak dibuka satu per satu;
   ringkasannya disimpulkan dari nama berkas + kategori dan ditandai
   terbuka di panel detail demo. Dua aturan ★ dari isi berkasnya.
3. Teks `SKILL.md`/aturan diringkas orisinal, SQL contoh ditulis ulang
   singkat; `AGENTS.md` kompilasi tidak disalin.

## Yang tidak terverifikasi

- Isi persis 28 berkas aturan selain dua di atas, dan `AGENTS.md`.
- Perilaku runtime Postgres/Supabase tidak dijalankan dalam riset ini.

## Status fidelitas

**1:1 dengan deviasi tercatat** — struktur 8 kategori/30 aturan,
prioritas/dampak, dan parameter dua aturan kunci setia pada sumber
yang dibuka; sisanya replikasi orisinal yang dinyatakan terbuka.
