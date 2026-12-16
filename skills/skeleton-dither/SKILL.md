---
name: skeleton-dither
description: Loading skeleton dan reveal konten/gambar bergaya ASCII/dither: glyph ░▒▓█ berkilau yang ter-decode menjadi teks dan gambar asli, untuk kartu, profil, dashboard, dan hero. Berbasis ascii-reveal oleh Quan Hoang (MIT).
---

# Skeleton Dither

Loading skeleton dan reveal konten/gambar bergaya ASCII/dither: glyph ░▒▓█ berkilau yang ter-decode menjadi teks dan gambar asli, untuk kartu, profil, dashboard, dan hero. Berbasis ascii-reveal oleh Quan Hoang (MIT).

Ringkasan orisinal berbahasa Indonesia dari skill `skeleton-dither` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/skeleton-dither.md`. Demo: `demos/skeleton-dither/index.html`.

## Alur kerja

1. Kerangka CSS murni tampil di frame pertama: tiap baris 3 span bertumpuk
   (base redup + dua wave rapat bergantian 120 ms `steps(1)`), pita
   `mask-image` menyapu −120%→220% selama 1,8 dtk
   `cubic-bezier(.45,.05,.55,.95)`, delay 0,09 dtk/baris agar diagonal,
   baris 160 glyph dari hash deterministik (SSR = klien). Blok
   gambar/avatar memakai baris glyph + tint 6% `currentColor`,
   `circle` untuk avatar; kotak diberi ukuran tetap, seed dibedakan.
2. Data tiba: pasang DOM asli di posisi akhirnya (tanpa lompatan layout),
   teks disembunyikan `-webkit-text-fill-color:transparent`, gambar/fade
   lewat opacity. Teks asli tetap terbaca pembaca layar.
3. Decode radial di satu canvas overlay: target mulai di
   `offset=min(jarak dari asal/3,2 px/ms, 220 ms)` (fast; asal tengah,
   kiri-atas, atau titik klik). Karakter mengental lewat ramp 70% pertama
   lalu mengacak dari set preset, glyph alpha 50%, angka mengacak digit
   saja, lalu terkunci. Gambar mengurai sel glyph kasar→halus
   (lebar sel 0,62×tinggi) dengan gate radial dan cross-fade ke piksel.
4. Selesai: overlay dibuang, DOM dibuka, `aria-busy` dilepas.
   Konten terbaca ±400 ms setelah data tiba (fast); hero pakai cinematic.

## Parameter tertala (dari sumber)

- Varian kerangka: dither base `░░░░▒` op 0,22 · wave `▒▓▓█▓▒` op 0,75 ·
  pita 55%; scan 0,28/0,95/38%; braille 0,35/1/40%; terminal
  0,16/1/35% sapu 1,5 dtk warna aksen.
- Preset reveal: decode ramp ` .:-=+*#%@` sel 24,16,11,8,6 tick 60 ms;
  dither ramp ` ░▒▓█` sel 20,14,10,7,5 tick 85 ms warna piksel sumber;
  terminal sel 22,15,10,7,6 tick 40 ms kursor `█`; blueprint
  sel 26,18,13,9,7 tick 95 ms warna aksen.
- Tempo: fast (3,2 px/ms, media 450 ms, fade 220 ms, per karakter
  90+110·r ms) untuk data/UI; cinematic (1,15 px/ms, media 1150 ms,
  fade 420 ms) untuk hero.
- Ini glyph dither, bukan Bayer/ordered dither.
- React: bungkus dengan layout effect agar tersembunyi sebelum paint
  pertama; jangan animasikan konten SSR saat hidrasi. Alternatif resmi:
  paket `ascii-reveal` (`<AsciiReveal loading>`, `<AsciiSkeleton>`).

## Masukan

- Konten yang dimuat asinkron

## Keluaran

- Skeleton dither + reveal decode
- Wrapper React bila dipakai

## Contoh pakai

Kartu profil memuat: avatar dan nama muncul dari hujan glyph yang ter-decode.

## Bahan / alat

- skeleton-dither.js + demo/ di sumber
- Parameter tertala dari ascii-reveal
- shots pembanding orig vs hasil

## Jebakan umum

- Animasi glyph membebani CPU di banyak kartu: satu canvas per reveal, DPR maks 2, cat glyph ±30 fps, berhenti begitu semua terkunci
- Mengabaikan reduced-motion: wave kerangka hilang, reveal jadi fade opacity 220 ms
- Skeleton tanpa batas waktu terasa menggantung

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/skeleton-dither
- Lisensi: Berbasis ascii-reveal oleh Quan Hoang (MIT) [VERIFIED frontmatter]; lisensi skill ini sendiri tidak dinyatakan — ringkasan orisinal.
- Deviasi demo perpustakaan: Efek decode demo ditulis ulang sendiri; berkas JS dan gambar demo sumber tidak disalin.
