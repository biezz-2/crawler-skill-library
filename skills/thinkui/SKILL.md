---
name: thinkui
description: Menurut meta situsnya, ThinkUI adalah server MCP yang memberi agen koding referensi antarmuka nyata berupa layar, alur, komponen siap pakai, font, dan ikon beranimasi.
---

# ThinkUI

## Kapan dipakai

Saat agen koding menghasilkan UI generik dan butuh referensi antarmuka nyata via MCP.

## Input

- Agen koding mendukung MCP
- Kebutuhan layar

## Workflow

Instalasi/akses: `Ikuti konfigurasi MCP resmi di thinkui.xyz`

1. Buka thinkui.xyz dan baca cara koneksi MCP-nya.
2. Hubungkan server MCP ThinkUI ke agen koding yang didukung.
3. Minta agen mencari referensi layar/alur sebelum menulis UI.
4. Pilih referensi yang sesuai produk, bukan meniru merek lain.
5. Implementasikan dengan design token proyek.
6. Bandingkan hasil dengan referensi dan perbaiki jarak/tipografi.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- UI berbasis referensi nyata

Contoh penggunaan: Agen mencari referensi alur onboarding sebelum membangun layar pendaftaran.

## QA/verifikasi

- Periksa izin dan data yang dikirim ke MCP.
- Nilai kemiripan hasil dengan referensi sumber.
- Uji responsif dan aksesibilitas hasil akhir.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Referensi nyata dapat menggoda peniruan identitas produk lain.
- Koneksi MCP pihak ketiga perlu tinjauan keamanan dan biaya.
- Kualitas hasil tetap bergantung prompt dan token proyek.

## Sumber + lisensi

- Sumber awal: https://t.co/qHzFOuktnB
- URL ter-resolve: https://thinkui.xyz/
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
