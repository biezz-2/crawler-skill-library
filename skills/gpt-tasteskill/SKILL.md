---
name: gpt-tasteskill
description: Arah rasa visual dan motion tingkat lanjut: randomisasi layout berbasis Python, struktur halaman AIDA ketat, tipografi editorial lebar (melarang bungkus 6 baris), bento grid tanpa celah, GSAP ScrollTrigger ketat, micro-image inline, spacing seksi masif.
---

# GPT Tasteskill

Arah rasa visual dan motion tingkat lanjut: randomisasi layout berbasis Python, struktur halaman AIDA ketat, tipografi editorial lebar (melarang bungkus 6 baris), bento grid tanpa celah, GSAP ScrollTrigger ketat, micro-image inline, spacing seksi masif.

Ringkasan orisinal berbahasa Indonesia dari skill `gpt-tasteskill` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/gpt-tasteskill.md`. Demo: `demos/gpt-tasteskill/index.html`.

## Alur kerja

1. Rencana desain pre-flight wajib
2. Randomisasi variansi layout dengan Python
3. Susun halaman AIDA dengan spacing masif
4. Hero maks 2 baris, bento tanpa celah
5. GSAP ScrollTrigger: pin/stack/scrub + hover physics

## Masukan

- Brief halaman
- Aset gambar mikro

## Keluaran

- Halaman editorial bermotion GSAP

## Contoh pakai

Halaman kampanye dengan hero dua baris raksasa dan seksi-seksi yang menumpuk saat scroll.

## Bahan / alat

- GSAP + ScrollTrigger
- Randomisasi Python
- Daftar larangan ketat + arsenal komponen

## Jebakan umum

- Judul membungkus berbaris-baris
- Bento bercelah dan spacing tanggung
- Motion tanpa rencana desain

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/gpt-tasteskill
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: halaman demo menjalankan aturan skill ini sendiri (seed deterministik dari panjang brief, AIDA, bento gapless terverifikasi DOM, GSAP 3.15.1 + ScrollTrigger asli divendor); randomisasi Python disimulasikan di browser, React diganti vanilla, Satoshi/Cabinet Grotesk via API Fontshare. Detail: `research/gpt-tasteskill.md`.
