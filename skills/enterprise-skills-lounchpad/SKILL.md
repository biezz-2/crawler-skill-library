---
name: enterprise-skills-lounchpad
description: Tautan skill.
---

# Enterprise Skills (lounchpad)

## Kapan dipakai

Saat butuh titik awal design system dan prompt untuk agen, lalu disesuaikan.

## Input

- Arah merek
- Agen koding

## Workflow

Instalasi/akses: `Ambil prompt/DESIGN.md dari lounchpad.com`

1. Buka skill.lounchpad.com dan catat redirect ke lounchpad.com.
2. Pilih design system/prompt yang sesuai merek.
3. Unduh atau salin DESIGN.md/prompt satu klik.
4. Tinjau isi skill sebelum dipasang ke agen.
5. Terapkan pada satu halaman uji dan bandingkan hasilnya.
6. Simpan versi yang dipakai beserta sumbernya.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Prompt/DESIGN.md/skill desain

Contoh penggunaan: Mengambil DESIGN.md awal untuk menyelaraskan UI hasil agen koding.

## QA/verifikasi

- Baca seluruh skill/prompt sebelum instalasi.
- Uji pada halaman kecil dan periksa diff.
- Catat sumber dan tanggal pengambilan.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Angka katalog adalah klaim meta situs, bukan hasil audit.
- Skill pihak ketiga harus dibaca sebelum dijalankan agen.
- Design system siap pakai dapat mengaburkan identitas merek.

## Sumber + lisensi

- Sumber awal: https://t.co/kTW4iGtova
- URL ter-resolve: https://skill.lounchpad.com/
- Status HTTP saat dicek: 200
- Lisensi: Belum terverifikasi - jangan klaim bebas pakai sebelum verifikasi.
- Tingkat verifikasi: partial.
- Ringkasan ditulis ulang; fitur hanya dari meta/API yang terbaca.
- Periksa ulang sumber sebelum pemakaian komersial.

## Checklist rilis

- [ ] Sumber dan lisensi dicatat.
- [ ] Diuji mobile dan desktop.
- [ ] Aksesibilitas dasar lolos.
- [ ] Performa tidak menurun berarti.
- [ ] Screenshot final disimpan.
