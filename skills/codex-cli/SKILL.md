---
name: codex-cli
description: Repo openai/codex terverifikasi via GitHub API sebagai agen koding ringan yang berjalan di terminal.
---

# Codex CLI

## Kapan dipakai

Saat butuh agen koding di terminal untuk tugas repo yang terukur.

## Input

- Terminal
- Repo kode
- Akun/akses yang disyaratkan

## Workflow

Instalasi/akses: `Ikuti README openai/codex`

1. Buka repo openai/codex dan baca README instalasi terkini.
2. Pasang Codex CLI sesuai platform.
3. Masuk/autentikasi sesuai petunjuk resmi.
4. Jalankan di repo uji dengan batas izin yang jelas.
5. Beri tugas kecil, tinjau diff, lalu naikkan cakupan.
6. Catat versi dan konfigurasi yang dipakai.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Perubahan kode oleh agen terminal

Contoh penggunaan: Meminta agen terminal memperbaiki bug UI dan menunjukkan diff untuk ditinjau.

## QA/verifikasi

- Cek versi terpasang dan status git sebelum/sesudah.
- Jalankan tes proyek setelah perubahan agen.
- Tinjau diff penuh sebelum commit.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Halaman GitHub tidak ter-fetch di sini; verifikasi perintah instalasi di README.
- Agen terminal dapat mengubah banyak file; gunakan git dan tinjau diff.
- Biaya/kuota model terpisah dari lisensi Apache-2.0 kode CLI.

## Sumber + lisensi

- Sumber awal: https://t.co/ZmY8159qaM
- URL ter-resolve: https://github.com/openai/codex
- Status HTTP saat dicek: tidak ter-fetch (lihat catatan)
- Lisensi: Apache-2.0 (terverifikasi via GitHub API publik).
- Tingkat verifikasi: partial.
- Ringkasan ditulis ulang; fitur hanya dari meta/API yang terbaca.
- Periksa ulang sumber sebelum pemakaian komersial.

## Checklist rilis

- [ ] Sumber dan lisensi dicatat.
- [ ] Diuji mobile dan desktop.
- [ ] Aksesibilitas dasar lolos.
- [ ] Performa tidak menurun berarti.
- [ ] Screenshot final disimpan.
