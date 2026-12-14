---
name: recreate-animation-page-astra
description: Rekreasi halaman animasi dengan prompt + capture sumber. Artikel X tentang merekreasi halaman animasi dengan prompt, judul meta terverifikasi [VERIFIED].
---

# How to recreate ANY ANIMATION PAGE with GPT 6.3 ASTRA (FREE prompts) (@BrunoF566)

## Kapan dipakai

- Merekreasi landing page animasi: capture hero dan transisi scroll, lalu bangun ulang dan bandingkan timing-nya.
- Tag terkait: recreate, animasi-web, prompt, artikel-x, konsistensi.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Artikel X + prompt di dalamnya
- Capture halaman/video sumber
- Referensi karakter/adegan
- Contoh konkret: Folder `capture/` berisi screenshot, rekaman gerak, dan catatan timing.

## Workflow

1. Baca artikel dan salin prompt yang benar-benar tertulis, tandai yang tidak terbaca.
2. Capture sumber asli: screenshot, video gerak, timing, easing, dan state interaksi.
3. Buat character/scene sheet bila ada karakter: pose, palet, proporsi, latar tetap.
4. Generate/rekreasi per adegan memakai referensi yang sama, bukan prompt bebas tiap adegan.
5. Bandingkan frame-by-frame dengan sumber, catat deviasi, iterasi hanya bagian yang menyimpang.

Artefak kunci yang harus ada sebelum lanjut: Laporan deviasi frame-by-frame.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh capture sumber

```text
capture/hero-awal.png, hero-tengah.png, hero-akhir.png
capture/gerak.mp4 (rekaman scroll/interaksi penuh)
capture/timing.md: durasi, delay, easing yang teramati
```

- Prompt rekreasi menyebut elemen yang harus tetap sama dan yang boleh berubah.
- Bandingkan posisi elemen di frame yang setara, bukan hanya kesan visual.

## Output

- Rekreasi halaman/adegan animasi
- Laporan deviasi vs sumber
- Prompt terkunci untuk iterasi

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Judul meta berbeda nuansa dari deskripsi tugas; verifikasi isi sebelum menjanjikan konsistensi karakter
- Prompt gratis tidak menjamin lisensi aset hasil rekreasi
- Still yang mirip belum membuktikan gerak/timing sama

## Sumber + lisensi

- Sumber tugas: https://x.com/BrunoF566/status/2132221526166683784
- URL ter-resolve: https://x.com/BrunoF566/status/2132221526166683784 (HTTP 200) [VERIFIED]
- Lisensi: Belum terverifikasi
- Status verifikasi entri ini: partial.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
