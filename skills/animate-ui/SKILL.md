---
name: animate-ui
description: Primitif animasi untuk React yang menurut meta situsnya menjadi pengganti drop-in bagi Radix UI, Base UI, dan React Aria, dibangun dengan Motion.
---

# Animate UI

## Kapan dipakai

Saat UI shadcn terasa kaku dan butuh mikro-interaksi pada primitif yang sama.

## Input

- Komponen shadcn/ui yang ada
- Pilihan primitif

## Workflow

Instalasi/akses: `Ikuti petunjuk import di animate-ui.com untuk primitif yang dipilih`

1. Pastikan proyek memakai shadcn/ui dengan Radix/Base UI/React Aria.
2. Pilih primitif Animate UI yang setara komponen saat ini.
3. Ganti import ke versi Animate UI sesuai dokumentasi situs.
4. Pasang dependensi Motion bila diminta.
5. Uji transisi buka/tutup, fokus, dan keyboard.
6. Sesuaikan durasi/easing agar konsisten antar komponen.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Komponen UI dengan transisi animasi

Contoh penggunaan: Dialog dan dropdown shadcn yang membuka dengan transisi halus tanpa menulis ulang logika.

## QA/verifikasi

- Uji keyboard, fokus kembali, dan screen reader dasar.
- Periksa animasi tidak menunda interaksi.
- Cek reduced-motion.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Versi primitif yang tidak cocok dengan versi Radix/Base UI dapat merusak perilaku.
- Animasi keluar sering bentrok dengan unmount.
- Jangan mengorbankan aksesibilitas demi transisi.

## Sumber + lisensi

- Sumber awal: https://t.co/FLhytypIRa
- URL ter-resolve: https://animate-ui.com/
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
