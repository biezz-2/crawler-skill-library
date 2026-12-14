---
name: codex-plugins
description: Repo openai/plugins terverifikasi berjudul OpenAI Plugins.
---

# Codex Plugins

## Kapan dipakai

Saat kemampuan Codex perlu diperluas lewat plugin.

## Input

- Codex
- Kebutuhan plugin

## Workflow

Instalasi/akses: `Ikuti README plugin di repo tersebut`

1. Inventarisasi plugin di repo openai/plugins.
2. Baca README plugin yang relevan.
3. Periksa izin dan dependensi plugin.
4. Pasang pada lingkungan uji Codex.
5. Uji satu alur kerja.
6. Dokumentasikan commit plugin.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Plugin Codex terpasang dan teruji

Contoh penggunaan: Menambah plugin Codex setelah meninjau izinnya.

## QA/verifikasi

- Baca manifest/README sebelum instalasi.
- Uji dengan data non-sensitif.
- Catat commit dan izin.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Tidak ada lisensi terdeteksi via API.
- Plugin dapat meminta akses luas.
- Isi repo dapat berubah; catat commit.

## Sumber + lisensi

- Sumber awal: https://t.co/F1lx5TqPxE
- URL ter-resolve: https://github.com/openai/plugins
- Status HTTP saat dicek: 200
- Lisensi: Belum terverifikasi - jangan klaim bebas pakai sebelum verifikasi.
- Tingkat verifikasi: verified.
- Ringkasan ditulis ulang; fitur hanya dari meta/API yang terbaca.
- Periksa ulang sumber sebelum pemakaian komersial.

## Checklist rilis

- [ ] Sumber dan lisensi dicatat.
- [ ] Diuji mobile dan desktop.
- [ ] Aksesibilitas dasar lolos.
- [ ] Performa tidak menurun berarti.
- [ ] Screenshot final disimpan.
