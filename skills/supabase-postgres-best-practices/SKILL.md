---
name: supabase-postgres-best-practices
description: Optimasi performa dan praktik terbaik Postgres dari Supabase: indeks, pooling koneksi, batching, pagination, locking, monitoring, desain skema, dan keamanan privilege, dalam puluhan berkas rules/.
---

# Supabase Postgres Best Practices

Optimasi performa dan praktik terbaik Postgres dari Supabase: indeks, pooling koneksi, batching, pagination, locking, monitoring, desain skema, dan keamanan privilege, dalam puluhan berkas rules/.

Ringkasan orisinal berbahasa Indonesia dari skill `supabase-postgres-best-practices` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/supabase-postgres-best-practices.md`. Demo: `demos/supabase-postgres-best-practices/index.html`.

## Alur kerja

1. Profil query lambat dengan explain analyze
2. Tambah indeks sesuai pola akses
3. Atur pooling dan batas koneksi
4. Batch dan paginasi yang benar
5. Pantau pg_stat_statements berkelanjutan

## Masukan

- Database Postgres/Supabase

## Keluaran

- Query dan skema teroptimasi
- Aturan terprioritas per kategori

## Contoh pakai

Endpoint daftar lambat diperbaiki dengan indeks komposit dan pagination keyset.

## Bahan / alat

- rules/ query, conn, data, lock, monitor, schema, security, advanced
- AGENTS.md kompilasi

## Jebakan umum

- Indeks di semua kolom tanpa pola akses
- Offset besar untuk pagination dalam
- Transaksi panjang mengunci baris

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/supabase-postgres-best-practices
- Lisensi: MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: supabase.
- Deviasi demo perpustakaan: Tidak ada database yang disentuh; kategori aturannya yang dipetakan.
