---
name: supabase-postgres-best-practices
description: Panduan optimasi performa Postgres dari Supabase — 30 berkas aturan dalam 8 kategori terprioritas (query, koneksi, keamanan/RLS, skema, locking, akses data, monitoring, lanjutan), tiap aturan berpola contoh SQL keliru vs benar.
---

# Supabase Postgres Best Practices

Ringkasan orisinal berbahasa Indonesia dari skill
`supabase-postgres-best-practices` (author supabase, versi 1.0.0, MIT)
di koleksi julianromli/ai-skills; sumber dibuka 2026-12-16. Teks sumber
tidak disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/supabase-postgres-best-practices.md`. Demo:
`demos/supabase-postgres-best-practices/index.html`.

## Kapan dipakai

Menulis query SQL, merancang skema, memasang indeks/optimasi query,
meninjau masalah performa database, mengatur pooling/scaling koneksi,
atau bekerja dengan Row-Level Security.

## Kategori aturan menurut prioritas

1. Performa Query — CRITICAL — `query-` (5 berkas)
2. Manajemen Koneksi — CRITICAL — `conn-` (4 berkas)
3. Keamanan & RLS — CRITICAL — `security-` (3 berkas)
4. Desain Skema — HIGH — `schema-` (5 berkas)
5. Konkurensi & Locking — MEDIUM-HIGH — `lock-` (4 berkas)
6. Pola Akses Data — MEDIUM — `data-` (4 berkas)
7. Monitoring & Diagnostik — LOW-MEDIUM — `monitor-` (3 berkas)
8. Fitur Lanjutan — LOW — `advanced-` (2 berkas)

Tiap berkas `rules/<awalan>-<topik>.md` berisi penjelasan singkat,
contoh SQL keliru, contoh SQL benar, dan kadang keluaran EXPLAIN.
Dokumen kompilasi penuhnya `AGENTS.md`.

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

## Jebakan umum

- Indeks di semua kolom tanpa pola akses
- Offset besar untuk pagination dalam
- Transaksi panjang mengunci baris

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/supabase-postgres-best-practices
- Lisensi: MIT (frontmatter SKILL.md), author supabase, versi 1.0.0.
- Deviasi demo perpustakaan: tidak ada database yang disentuh; 28 dari
  30 ringkasan aturan disimpulkan dari nama berkas + kategori (dua
  aturan diverifikasi dari isi berkasnya), angka simulator ilustratif.
