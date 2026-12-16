---
name: taste-skill-leonxlnx
description: Taste Skill (tasteskill 2.5.1, Leonxlnx) — skill anti-slop yang membuat agen koding membangun situs perusahaan profesional (acuan figma.com/x.ai), bukan landing page generik.
---

# Taste Skill (Leonxlnx)

Repo teridentifikasi dari profil katalog: `Leonxlnx/taste-skill` (MIT, skill
`design-taste-frontend`, tasteskill 2.5.1); situs resmi https://www.tasteskill.dev
(hero gradien cokelat-oranye, tab karya, panel pemeriksaan browser).
Dossier: `research/taste-skill-leonxlnx.md`.

## Kapan dipakai

Saat membangun/redesain situs perusahaan, produk, toko, kafe, hotel, studio, SaaS,
AI, dev-tool, atau game — atau saat halaman terlihat generik/templated/"AI-made".

## Input

- Brief: jenis bisnis, yang dijual, pembeli, aksi utama, materi asli (logo, foto, harga, alamat, jam)
- Node 22+ dan Chrome/Edge/Chromium terpasang (ffmpeg opsional); tanpa API key

## Workflow

Instalasi: `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`
(alternatif: plugin Claude Code/Codex, atau `./install.sh` symlink dari clone).

1. Klasifikasikan bisnis dulu: `software`, `gaming`, `tech`, `product`, `service`, atau
   `place` — jenis ini menentukan segalanya (shader/scene hanya software/gaming/tech;
   kafe/toko/hotel = foto + tipografi + warna flat, nol WebGL).
2. Tulis semua copy dulu: h1 menyebut kategori + pembeli/tempat, satu fakta keras di
   layar pertama, tiap heading punya kata benda, tombol kata kerja + objek, maks 2 aksi
   di hero. Jangan mengarang ulasan, angka, alamat nomor rumah, atau kontak asli.
3. Rencanakan halaman per layar: hero sendiri di layar pertama, tiap section tepat
   1–2 layar di 1440×900, tepi kiri/kanan sama rata.
4. Deal, jangan pilih menurut selera: palet per trade + pasangan font + hero layout +
   1–2 moment dari script skill; ambil hasil pertama; tidak pernah violet/lavender.
5. Bangun dari satu sistem (`starter.html`/`system.css` atau stack proyek yang ada):
   foto asli/stand-in terlisensi, UI produk asli, ikon asli full-colour, tanpa caption
   di bawah gambar (kredit satu baris footer).
6. Gerak secukupnya: hero entrance ±1.1s sekali, hover kartu naik 2px, foto zoom
   1.02–1.03 (600/400ms), tombol naik 1px/press scale .985, ease
   `cubic-bezier(.2,.8,.2,1)`; scroll tidak menggerakkan apa pun selain dealt moment.
7. Cek di browser asli: copy-lint, consistency checker (1440/1024/820/768/390),
   layout check, screenshot, perf — lalu finish gate sampai `GATE: PASS`
   (maks 3 ronde; waiver dicatat beralasan, jangan mengedit kit untuk lolos cek).
8. Laporkan baris `GATE:` dulu, lalu deal yang dipakai, waiver, fakta asumsi, dan
   foto/aset yang masih harus disediakan klien.

## Output

- Situs perusahaan satu sistem yang lolos checker + gate, dengan laporan deal/waiver/asumsi

Contoh penggunaan: "Buatkan situs kedai kopi di Braga" → kind `place`, palet+font
di-deal untuk cafe, hero foto, visit block layar kedua, gate PASS.

## QA/verifikasi

- Setiap visual ter-render di 1440/1024/768/390, tidak ada ground kosong.
- Equal edges, satu section per layar, tidak ada judul tetangga mengintip.
- Hover/focus/press terlihat pada semua kontrol; reduced motion tetap terbaca.
- Copy lolos copy-lint; tidak ada kata slop, placeholder, atau fakta karangan.
- Target sentuh 44px, tidak ada overflow di 320px.

## Jebakan umum

- Memilih palet/font/hero menurut selera sendiri — skill mewajibkan deal.
- Menambah shader/glow/bento ke halaman place/service — itu pelanggaran house rule.
- Caption di bawah foto, foto stok diakui milik klien, logo digambar menyerupai asli.
- Fade-in saat scroll, parallax teks, tilt, carousel, tab berwaktu — semua dilarang.
- Skill lama (gaya klasik, imagegen) sudah pindah repo; jangan pasang dari repo ini.

## Sumber + lisensi

- Sumber awal katalog: profil GitHub Leonxlnx; repo teridentifikasi `Leonxlnx/taste-skill`
- Versi dibaca: tasteskill 2.5.1, commit `952435f` (2026-11-27), dicek 2026-12-15;
  tasteskill.dev dibuka + screenshot 1440×900 pada 2026-12-16 (gelombang 2)
- Lisensi: MIT © 2026 Leonxlnx; foto pustaka berlisensi per foto (kredit wajib)
- Tingkat verifikasi: deep dive dari clone; checker/gate tidak dijalankan pada demo katalog

## Checklist rilis

- [ ] Kind bisnis, deal, dan aksi utama tercatat di rencana
- [ ] Checker + gate dijalankan, baris GATE dilaporkan
- [ ] Kredit foto satu baris footer, stand-in ditandai
- [ ] Screenshot 1440 dan 390 diperiksa mata
- [ ] Fakta asumsi dan aset klien yang kurang dilaporkan
