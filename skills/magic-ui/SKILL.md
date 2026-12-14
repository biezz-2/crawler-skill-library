---
name: magic-ui
description: Situs magicui.
---

# Magic UI

## Kapan dipakai

Saat landing page butuh aksen animasi siap pakai di atas fondasi shadcn/Tailwind.

## Input

- Proyek React/Tailwind
- Pilihan komponen

## Workflow

Instalasi/akses: `Gunakan perintah resmi di halaman komponen magicui.design`

1. Buka magicui.design dan verifikasi katalog komponen terkini.
2. Pilih satu komponen untuk satu seksi, bukan menumpuk efek.
3. Ikuti perintah instalasi resmi di halaman komponen tersebut.
4. Pastikan proyek sudah punya Tailwind dan fondasi shadcn bila diminta.
5. Sesuaikan warna/durasi dengan identitas merek.
6. Audit performa dan keterbacaan sebelum rilis.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Seksi landing page beranimasi

Contoh penggunaan: Marquee logo dan tombol CTA beranimasi di landing page produk.

## QA/verifikasi

- Verifikasi ulang halaman komponen dan lisensinya sebelum pakai komersial.
- Cek animasi di mobile dan reduced-motion.
- Ukur CLS dan FPS saat efek berjalan.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Meta situs tidak terbaca pada fetch ini, jadi jangan kutip jumlah komponen/lisensi tanpa cek ulang.
- Efek beam/shimmer berlebihan membuat desain terlihat generik.
- Komponen salin-tempel tidak ter-update otomatis.

## Sumber + lisensi

- Sumber awal: https://t.co/znsbNVMGuI
- URL ter-resolve: https://magicui.design/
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
