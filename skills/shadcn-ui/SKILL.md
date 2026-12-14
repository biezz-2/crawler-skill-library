---
name: shadcn-ui
description: Menurut meta situsnya, shadcn/ui adalah fondasi design system berupa komponen yang dapat dikomposisi dan aksesibel dengan default yang dipikirkan matang.
---

# shadcn/ui

## Kapan dipakai

Saat memulai design system React yang kodenya ingin dimiliki dan diubah sendiri.

## Input

- Proyek React/Tailwind
- Design token

## Workflow

Instalasi/akses: `npx shadcn@latest init lalu add komponen (verifikasi di ui.shadcn.com)`

1. Siapkan proyek React dengan Tailwind sesuai panduan ui.shadcn.com.
2. Inisialisasi konfigurasi shadcn/ui di proyek.
3. Tambahkan hanya komponen yang dibutuhkan.
4. Ubah token warna/radius/font menjadi identitas merek.
5. Bangun pola halaman dari komponen dasar yang konsisten.
6. Uji aksesibilitas keyboard, fokus, dan kontras.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Pustaka komponen milik proyek

Contoh penggunaan: Fondasi dashboard dengan dialog, tabel, dan form yang konsisten.

## QA/verifikasi

- Cek konfigurasi dan alias path benar.
- Uji fokus, label form, dan kontras.
- Pastikan token merek diterapkan, bukan default mentah.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Menambah semua komponen sekaligus membengkakkan repo.
- Default shadcn tanpa kustomisasi terlihat generik.
- Pembaruan komponen salinan harus dilakukan manual.

## Sumber + lisensi

- Sumber awal: https://t.co/kPMhVqhan0
- URL ter-resolve: https://ui.shadcn.com/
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
