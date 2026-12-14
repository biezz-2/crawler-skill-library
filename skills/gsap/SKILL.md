---
name: gsap
description: Timeline animasi web/HTML dengan GSAP. Pustaka animasi JavaScript framework-agnostic untuk CSS, SVG, canvas, React, Vue, WebGL, dan objek JS apa pun [VERIFIED].
---

# GSAP (GreenSock Animation Platform)

## Kapan dipakai

- Video HTML produk: timeline GSAP menggerakkan headline, kartu, dan CTA berurutan lalu direkam frame-by-frame.
- Tag terkait: javascript, timeline, scrolltrigger, svg, web-animation.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Halaman/komponen web atau adegan HTML untuk video
- Aset SVG/DOM/canvas
- Spesifikasi timing dan urutan
- Contoh konkret: `npm install gsap` lalu `gsap.registerPlugin(ScrollTrigger)`.

## Workflow

1. Pasang: npm install gsap (atau CDN jsDelivr gsap@3.15/dist/gsap.min.js).
2. Import core dan plugin yang dipakai saja, lalu gsap.registerPlugin(...).
3. Bangun timeline gsap.timeline() dengan label posisi agar urutan mudah diubah.
4. Animasi properti transform/opacity; gunakan ScrollTrigger untuk animasi berbasis scroll.
5. Gunakan gsap.matchMedia() untuk varian responsif dan reduced-motion.
6. QA di browser: cek jank, urutan timeline, dan state akhir tiap tween.

Artefak kunci yang harus ada sebelum lanjut: Timeline berlabel yang bisa di-scrub.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh kode

```js
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
tl.from(".headline", { y: 40, opacity: 0, duration: 0.6 })
  .from(".card", { y: 24, opacity: 0, stagger: 0.08 }, "-=0.3");
```

- CDN alternatif: `https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js`.

## Output

- Animasi web/timeline HTML
- Kode GSAP siap produksi

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Lisensinya bukan MIT; package.json menyebut Standard 'no charge' license, baca syaratnya untuk redistribusi
- Plugin harus diregistrasi sebelum dipakai, kalau tidak animasi scroll/flip diam-diam tidak jalan
- Animasi properti layout (width/top) lebih mahal daripada transform

## Sumber + lisensi

- Sumber tugas: https://t.co/ZkLVBC8As5
- URL ter-resolve: https://github.com/greensock/GSAP (HTTP 200) [VERIFIED]
- Lisensi: Standard 'no charge' license (https://gsap.com/standard-license)
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
