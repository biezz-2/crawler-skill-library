---
name: agent-qa-testing
description: Menjalankan uji web agent-qa terpilih dan menafsirkan hasil terekamnya, termasuk memori uji dan run yang ter-heal sendiri. Untuk proyek yang sudah memakai agent-qa atau yang dipilih pengguna.
---

# Agent QA Testing

Menjalankan uji web agent-qa terpilih dan menafsirkan hasil terekamnya, termasuk memori uji dan run yang ter-heal sendiri. Untuk proyek yang sudah memakai agent-qa atau yang dipilih pengguna.

Ringkasan orisinal berbahasa Indonesia dari skill `agent-qa-testing` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/agent-qa-testing.md`. Demo: `demos/agent-qa-testing/index.html`.

## Alur kerja

1. Tetapkan target dan cakupan uji bersama pengguna
2. Validasi konfigurasi lalu pilih uji yang relevan
3. Eksekusi hanya dalam cakupan yang disepakati
4. Baca hasil dan memori uji untuk run gagal/ter-heal
5. Koreksi lalu buktikan dengan run ulang

## Masukan

- Proyek dengan agent-qa terpasang
- Daftar alur yang diuji
- Cakupan eksekusi yang disepakati

## Keluaran

- Hasil run terpilih
- Penjelasan kegagalan/healing dari memori
- Rekomendasi koreksi

## Contoh pakai

Setelah mengubah alur login, agen menjalankan uji login saja dan menjelaskan kenapa satu run ter-heal.

## Bahan / alat

- agent-qa (eksternal, tidak termasuk repo)
- Memori memidex per uji

## Jebakan umum

- Menjalankan seluruh suite tanpa persetujuan cakupan
- Mengabaikan memori uji saat menafsirkan kegagalan
- Mengklaim lulus tanpa run ulang setelah koreksi

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/agent-qa-testing
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: agent-qa dan memori memidex tidak ada di repo sumber; demo menunjukkan alur keputusan lima tahapnya saja.
