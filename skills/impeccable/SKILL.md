---
name: impeccable
description: Menurut meta situsnya, Impeccable adalah standar mutu untuk hasil yang dibangun dengan agen AI: di dalam agen ia menghilangkan slop, memperbaiki yang ada, membuat yang baru, dan memeriksanya.
---

# Impeccable

## Kapan dipakai

Saat UI hasil agen berfungsi tetapi terasa slop dan butuh kritik sistematis.

## Input

- UI hasil agen
- Agen koding

## Workflow

Instalasi/akses: `Ikuti petunjuk pemasangan agen di impeccable.style`

1. Buka impeccable.style dan baca cara pemasangan ke agen.
2. Pasang pada satu proyek uji terlebih dahulu.
3. Minta agen mengaudit UI yang ada terhadap standar Impeccable.
4. Terapkan perbaikan bertahap dan tinjau diff visual.
5. Minta pemeriksaan ulang setelah perbaikan.
6. Simpan temuan yang berulang sebagai aturan proyek.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- UI yang diaudit dan diperbaiki

Contoh penggunaan: Menghilangkan tampilan generik hasil agen pada landing page sebelum rilis.

## QA/verifikasi

- Bandingkan screenshot sebelum/sesudah.
- Periksa diff agar tidak ada regresi fungsi.
- Uji mobile, kontras, dan fokus keyboard.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Standar mutu subjektif; tetap perlu penilaian manusia.
- Perbaikan otomatis dapat mengubah identitas merek.
- Baca instruksi skill sebelum memberi akses agen.

## Sumber + lisensi

- Sumber awal: https://t.co/fNRmUGcUXZ
- URL ter-resolve: https://impeccable.style/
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
