# Banding: supabase-postgres-best-practices (gelombang 4)

Sumber dibuka 2026-12-16: folder skill, `SKILL.md`, inventaris `rules/`
(30 berkas), isi `rules/query-missing-indexes.md` dan
`rules/data-pagination.md` di
https://github.com/julianromli/ai-skills/tree/main/skills/supabase-postgres-best-practices

## Nilai demo lama (slop)

Template generik gelombang awal: 6 kartu kategori statis + tombol
"Putar urutan" yang hanya memindahkan sorotan. Tidak ada 8 kategori
prioritas sumber, tidak ada 30 berkas aturan, tidak ada pola
keliru/benar yang menjadi ciri tiap berkas aturan, tidak ada angka
EXPLAIN/OFFSET. Identitas hanya warna hijau + judul.

## Demo baru vs sumber

| Aspek sumber | Demo baru |
|---|---|
| Frontmatter: author supabase, versi 1.0.0, MIT | Disebut di kepala + footer |
| "When to Apply" 6 situasi | Chip centang interaktif, vonis jumlah cocok |
| Tabel 8 kategori: prioritas, dampak, awalan | Tabel sama persis urutan/labelnya, klik = saring aturan |
| 30 berkas `rules/` (query 5, conn 4, security 3, schema 5, lock 4, data 4, monitor 3, advanced 2) | Penjelajah cari+saring, nama berkas persis inventaris |
| Tiap aturan: penjelasan, SQL keliru, SQL benar, kadang EXPLAIN | Panel detail keliru→benar untuk 30 aturan, SQL tulisan sendiri |
| query-missing-indexes: dampak CRITICAL, 100–1000×, cost seq 25000 vs index 8.44 | Simulator slider ukuran tabel, plan + rasio cost terhitung |
| data-pagination: MEDIUM-HIGH, OFFSET halaman 10000 memindai 200.000, keyset O(1), kursor multi-kolom | Simulator slider kedalaman halaman, SQL OFFSET vs keyset terhitung |
| `AGENTS.md` dokumen kompilasi penuh | Disebut di kepala/footer, tidak disalin |

## Deviasi jujur

- Isi 28 dari 30 berkas aturan tidak dibuka satu per satu; ringkasannya
  disimpulkan dari nama berkas + kategori dan ditandai begitu di panel
  detail. Dua aturan ★ diverifikasi dari isi berkasnya.
- Angka simulator model ilustratif dari pola EXPLAIN sumber, bukan
  benchmark Postgres nyata; tidak ada database yang disentuh.
- Teks/SQL sumber tidak disalin; ringkasan Bahasa Indonesia orisinal.

Berkas: `00-sebelum-screenshot-lama.png`, `baru-desktop.png` (1440×1100),
`baru-mobile.png` (390×844). Screenshot katalog
`demos/supabase-postgres-best-practices/screenshot.png` diperbarui 1200×800.
