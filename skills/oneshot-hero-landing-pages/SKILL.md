---
name: oneshot-hero-landing-pages
description: Bangun landing page hero parallax digerakkan video dari satu prompt merek - gambar referensi Nano Banana, video Omni 10 detik 16:9, scaffold scrub sticky 400vh dengan tipografi terkunci progres scroll, navigasi editorial bersih, lalu verifikasi server lokal. Ringkasan kata sendiri dari nroadley/Creating-Oneshot-Hero-Landing-Pages (MIT); dossier research/oneshot-hero-landing-pages.md.
---

# Oneshot Hero Landing Pages

Satu prompt merek menjadi hero yang "diputar" oleh scroll: video 10 detik
di-scrub frame demi frame di panggung sticky 400vh, teks naratif tiga fase
muncul/hilang terkunci persis pada progres scroll. Bukan hero statis dengan
animasi masuk — scroll adalah playhead-nya.

## Kapan dipakai

Peluncuran merek/produk/studio yang kekuatannya visual dan atmosferik:
bengkel gitar, hydrofoil, studio keramik (contoh repo). Bukan untuk halaman
padat data, formulir, atau katalog — pedoman repo melarang toy widget,
ticker palsu, dan ikon dekoratif; halaman ini pameran editorial.

## Input yang dibutuhkan

- Satu prompt: merek + apa yang dibuat + bahan/tempat/karakter visualnya.
  Contoh pola repo: "landing peluncuran untuk Lumina, bengkel gitar akustik
  dari cedar reklamasi Pacific Northwest".
- Antigravity (AGY) direkomendasikan; lingkungan agen lain perlu adaptasi.
- `GEMINI_API_KEY` untuk video Omni; setujui kuota sebelum generate.

## Alur kerja (4 langkah repo)

1. **Gambar referensi.** Generate via Nano Banana (`gemini-3.1-flash-image`)
   ke `./assets/hero_ref.jpg` (dan showcase bila perlu). Referensi mengunci
   komposisi, palet, dan subjek video; perbaiki di sini, bukan di video.
2. **Video.** Panggil `gemini-omni-flash-preview` dengan referensi: 10 detik,
   16:9, .mp4 ke `./assets/`, prompt gerak kamera/subjek + larangan teks,
   judul, subtitle, overlay di dalam video. Gerak harus terbaca saat
   di-scrub pelan dan mundur: dolly/pan/orbit halus, bukan potongan cepat.
3. **Frontend scaffold.** `index.html`: kontainer hero 400vh, panggung
   sticky 100vh, `<video id="hero-video">` edge-to-edge object-cover,
   gradien gelap bawah/atas, tiga fase teks. Preload video sebagai Blob
   in-memory lalu `load()` (fallback src langsung). Loop rAF: progres scroll
   ternormalisasi, smoothing lerp 0,15, seek bila selisih > 0,015 detik.
   Opacity fase dari progres target (bukan hasil lerp; lerp hanya untuk
   seek video) — fase 0 masuk 0–0,05 (opacity 0 tepat di progres 0)
   keluar 0,20–0,28; fase 1
   0,28–0,38 / 0,55–0,65; fase 2 0,65–0,75 / 0,90–0,98 — plus translateY
   kecil. Tanpa transisi CSS berbasis waktu pada teks hero.
4. **Verifikasi + hosting lokal.** `python3 -m http.server 3000`, pastikan
   aset video 200 OK, scroll maju/mundur/berhenti: teks terbaca saat diam,
   hilang saat mundur, video tidak patah seek.

## Pedoman desain (inti repo)

- Nav satu komposisi: logo + maks 2–4 tautan, atau menu, tagline, satu CTA
  tenang, atau split. Tanpa nomor mekanis 01/02, koordinat/status palsu.
- Tanpa ikon SVG dekoratif di kartu/judul/tombol; kartu hidup dari
  tipografi, ruang kosong, foto/video. Tanpa toy widget/simulator/confetti,
  tanpa tombol audio tak diminta, tanpa HUD scrubber/persen di atas media.
- Tipografi bersih di atas badge; badge bila perlu maks 1–2 kata nowrap.
- Root `overflow-x: clip`, jangan `overflow-hidden` (mematahkan sticky).
  Hero video full-bleed, bukan kartu membulat kecil.
- Font Google modern (Cormorant Garamond, Italiana, Plus Jakarta Sans,
  Space Grotesk) dan palet terkurasi (terracotta, basalt, obsidian,
  titanium, alabaster), bukan pelangi generik. Scaffold repo: latar
  #08090d, teks #f7f5f0, nav blur setelah scrollY > 80.

## Output

- `index.html` + `assets/` (referensi .jpg, video hero/showcase .mp4),
  siap dipratinjau lokal dan dihosting statis.

## QA / verifikasi

- Scrub tiga arah (maju, berhenti di tiap fase, mundur) di desktop + ponsel.
- Teks fase tidak pernah setengah terbaca saat scroll berhenti wajar.
- Video tanpa teks lahir dari model; semua kata dari HTML.
- Ukuran .mp4 dan waktu muat pertama; Blob preload tidak menggandakan unduh.

## Jebakan umum

- Mengganti video hero dengan canvas slideshow/gambar statis — repo
  melarang; bila video gagal, perbaiki generate-nya.
- `overflow-hidden` di wrapper membunuh sticky dan seluruh efek.
- Transisi opacity CSS membuat teks tertinggal dari scroll.
- Nama model preview berubah; verifikasi ketersediaan/harga sebelum janji.

## Lisensi bahan

Repo MIT, bukan produk resmi Google. Ringkasan kata sendiri; kode scaffold
tidak disalin. Dossier: `research/oneshot-hero-landing-pages.md`.
Fidelitas: 1:1 dengan deviasi tercatat.
