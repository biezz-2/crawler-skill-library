---
name: uizze
description: Menurut meta situsnya, Uizze memberi agen seperti Claude Code, Codex, dan Cursor referensi aplikasi nyata, font, dan ikon agar UI terlihat dirancang, bukan generik.
---

# Uizze

## Kapan dipakai

Saat output agen terasa generik dan butuh referensi visual sebelum iterasi.

## Input

- Agen koding
- Arah merek

## Workflow

Instalasi/akses: `Ikuti petunjuk koneksi agen di uizze.com`

1. Buka uizze.com dan verifikasi dukungan agen yang dipakai.
2. Hubungkan Uizze sesuai petunjuk situs.
3. Minta agen mengambil referensi aplikasi/font/ikon yang relevan.
4. Saring referensi agar sesuai merek dan lisensi aset.
5. Bangun UI lalu bandingkan dengan referensi.
6. Iterasi tipografi, jarak, dan ikon sampai tidak generik.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- UI agen dengan referensi visual nyata

Contoh penggunaan: Memperbaiki dashboard hasil Codex yang terlihat generik dengan referensi aplikasi nyata.

## QA/verifikasi

- Cek lisensi font/ikon yang akhirnya dipakai.
- Bandingkan sebelum/sesudah pada layar sama.
- Uji kontras dan keterbacaan.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Font/ikon referensi tetap tunduk lisensi masing-masing.
- Jangan meniru identitas aplikasi referensi.
- Detail koneksi/harga harus diverifikasi di situs.

## Sumber + lisensi

- Sumber awal: https://t.co/DsoyRd1iJU
- URL ter-resolve: https://uizze.com/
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
