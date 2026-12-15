# Audit 1:1 — antigravity-skills-rominirani

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (nama, level,
konsep, berkas kunci, kebijakan, jalur instal persis repo; skill tidak dipasang
ke Antigravity/Gemini CLI sungguhan).

## Bukti yang diperiksa
- Dossier `research/antigravity-skills-rominirani.md`, skill, demo, katalog (baca saja).
- Sumber dibuka ulang 2026-12-15: github.com/rominirani/antigravity-skills —
  commit `731acca5d1aa8b0855549e1cb53bc3f84aa05e0d` sama dengan dossier,
  4 level + always-verify-gcp, lisensi Apache 2.0 di README tanpa berkas LICENSE.
- Screenshot: `docs/screenshots/audit-1-1/antigravity-skills-rominirani-{sumber,hasil-awal,hasil,hasil-mobile}.png`
  (panel sumber = panel parameter; Chromium terhalang ERR_TUNNEL_CONNECTION_FAILED).

## Perbedaan ditemukan + perbaikan (hanya slug ini)
1. Demo lama hanya galeri baca: aturan tiap skill tidak bisa dicoba, padahal
   inti repo adalah perilaku skill. Ditambah playground deterministik per
   skill di panel detail: L1 formatter Conventional Commits (8 tipe, scope,
   peringatan deskripsi past-tense), L2 pratinjau header Apache per sintaks
   komentar bahasa, L3 konverter JSON→Pydantic mini (sub-class bersarang,
   null→Optional), L4 validator SQL simulasi aturan validate_schema.py
   (DROP TABLE, snake_case, id PRIMARY KEY, exit code 0/1), GCP alur
   verify→ask_user→dry-run→persetujuan kedua. Semua diberi label simulasi
   aturan, bukan menjalankan skrip/agen asli.
2. Panel detail sticky lebih tinggi dari viewport sehingga bagian bawah
   terpotong. Diperbaiki: max-height 100vh-32px + scroll internal.
3. Kartu diberi hover lift halus; tangga 4 level dan palet kertas/biru
   dipertahankan (repo tidak punya UI web; penyajian demo dinyatakan).

## Deviasi tersisa
- Ringkasan langkah dipadatkan dari SKILL.md, bukan salinan utuh.
- Playground meniru aturan tertulis; routing/aktivasi di Antigravity dan
  Gemini CLI tidak diuji pada agen sungguhan.
- Isi HEADER_TEMPLATE.txt/examples/references tidak dibaca baris demi baris
  (dossier); contoh playground generik berlabel simulasi.

## Verifikasi
- Screenshot hasil 1200x1500 menunjukkan playground validator; mobile utuh;
  JS node --check lolos; validate.py OK 0 error, 22 tests OK.
  catalog.json tidak diubah, tidak commit.
