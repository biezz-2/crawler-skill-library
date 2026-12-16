# Banding gelombang 4 — skeleton-dither

Sumber dibuka ulang 2026-12-16 via raw.githubusercontent.com branch `main`:
`SKILL.md` (11.583 B), `skeleton-dither.js` (19.073 B), `demo/index.html`,
`demo/verify.py`. Lisensi skill koleksi tidak dinyatakan; basisnya
ascii-reveal oleh Quan Hoang (MIT) menurut SKILL.md sumber. Demo ini
implementasi orisinal; parameter faktual dipakai persis, kode/teks/gambar
sumber tidak disalin.

## Vonis lama vs temuan

Vonis lama “1:1 dengan deviasi tercatat” terlalu longgar untuk demonya:
demo templat lama hanya mengacak 3 baris teks (lihat
`00-sebelum-demo-templat.png`) — tanpa kerangka CSS 3 lapis, tanpa pita
mask menyapu, tanpa decode gambar sel glyph, tanpa preset/varian/tempo.
Isi dossier lama benar garis besarnya, demonya yang belum membuktikan.

Catatan koreksi asumsi: resepnya **bukan** Bayer/ordered dither. Ini glyph
dither `░▒▓█` (varian kerangka) + ramp ASCII per preset untuk reveal.

## Yang dibangun (`demos/skeleton-dither/index.html`, satu berkas)

- Fase 1 kerangka CSS murni: tiap baris 3 span bertumpuk (base + 2 wave
  bergantian 120 ms `steps(1)`), pita mask menyapu −120%→220% selama
  1,8 dtk `cubic-bezier(.45,.05,.55,.95)`, delay 0,09 dtk/baris (diagonal),
  baris 160 glyph, blok 120 glyph + tint 6% `currentColor`, avatar
  lingkaran, glyph deterministik dari hash (indeks, seed) buatan sendiri.
- 4 varian kerangka persis tabel sumber: dither (base `░░░░▒` op 0,22 ·
  wave `▒▓▓█▓▒` op 0,75 · pita 55%), scan (0,28/0,95/38%), braille
  (0,35/1/40%), terminal (0,16/1/35%, sapu 1,5 dtk, aksen).
- Fase 2 decode di satu canvas overlay (DPR maks 2, cat glyph ±30 fps):
  gelombang radial `offset=min(jarak/vel, maxWave)`, asal tengah /
  kiri-atas / titik klik; teks diukur per grapheme via `Range`, mulai
  `k/n·spread·0,72 + r·spread·0,28`, mengental lewat ramp 70% pertama
  (±1 jitter 35%) lalu acak dari set preset, glyph alpha 50%, angka
  mengacak digit saja, lalu terkunci ke karakter asli; DOM asli tetap di
  tempatnya (teks transparan, gambar/fade lewat opacity), overlay dibuang
  saat selesai.
- Gambar: sampel 5 titik terkuat per sel, ink terhadap latar, sel
  kasar→halus per preset (decode 24,16,11,8,6 · dither 20,14,10,7,5 ·
  terminal 22,15,10,7,6 · blueprint 26,18,13,9,7), lebar sel 0,62×tinggi,
  gate radial `0,5·noise+0,5·jarak < q·2,3`, flicker 16% sel ±0,175 ink,
  cross-fade gambar dari q=0,68 dan glyph memudar dari q=0,74.
- 4 preset reveal (ramp/set acak/tick/warna persis tabel; terminal dengan
  kursor `█` memimpin, dither berwarna piksel sumber, blueprint aksen)
  dan 2 tempo (fast 3,2 px/ms maks 220 ms, media 450 ms, fade 220 ms;
  cinematic 1,15 px/ms, media 1150 ms, fade 420 ms).
- Simulasi muat penuh: kerangka 1,3 dtk → data tiba → decode → status
  `aria-live` “siap dalam X dtk”, `aria-busy` dipasang/dilepas.
  Perbandingan kerangka biasa (abu berdenyut) vs dither berdampingan.
- Aksesibilitas: `prefers-reduced-motion` dan toggle “kurangi gerak”
  menghilangkan wave kerangka dan mengganti reveal jadi fade 220 ms;
  kerangka/overlay `aria-hidden`, teks asli tetap di DOM.
- Latar `#f6f6f7` / teks `#141416` mengikuti demo sumber.

## Bukti visual (Chromium headless, dilihat sendiri)

- `00-sebelum-demo-templat.png` — demo lama: hanya teks mengacak.
- `01-kerangka-dither.png` — fase kerangka (`?fase=skeleton`): blok sampul,
  avatar lingkaran, baris nama/bio/statistik glyph dengan pita wave
  diagonal terlihat; perbandingan biasa vs dither di kanan.
- `02-decode-beku-260ms.png` — decode dibekukan 260 ms (`?beku=260`):
  sampul jadi grid glyph ramp, teks tengah terkunci tepi masih mengacak
  (radial), angka statistik mengacak digit (`6.280`).
- `03-preset-dither-beku-300ms.png` — preset dither: gunung/matahari
  mengurai sebagai glyph `░▒▓█` berwarna piksel sumber.
- `04-selesai.png` — konten asli utuh, overlay bersih.
- `05-mobile-390.png` — 390 px tanpa overflow horizontal.
- Uji real-time via CDP (bukan virtual-time): status berjalan
  memuat → “siap dalam 1,9 dtk · preset decode · fast”, `aria-busy=false`,
  tanpa exception konsol. (Virtual-time headless tidak memajukan rAF,
  jadi dump-dom berhenti di status “data tiba” — artefak alat uji,
  dibuktikan bukan cacat demo oleh uji CDP real-time.)

Cacat yang ditemukan dari screenshot lalu diperbaiki: glyph `░▒▓█` di
judul terlalu besar seperti barcode (dikecilkan), glyph avatar bocor
keluar lingkaran (`overflow:hidden` pada blok), kerangka terlalu pudar
(bias distribusi glyph + bobot font), tombol preset tidak sinkron saat
preset dipilih lewat URL, sampul terlalu terang sehingga glyph decode
jarang (gradien diperdalam).

## Deviasi jujur

1. Implementasi ditulis ulang orisinal; `skeleton-dither.js` sumber
   (~300 baris) tidak disalin. Hash glyph, struktur markup, dan susunan
   kartu buatan demo ini.
2. Sampul/avatar adalah SVG buatan demo (sumber memakai PNG foto);
   tekstur glyph gambar karenanya lebih grafis daripada foto asli.
3. Font Geist/Geist Mono tidak dimuat (satu berkas mandiri tanpa CDN);
   jatuh ke system-ui/mono lokal — glyph shade di font lokal tampil
   sebagai pola titik, lebih pudar daripada Geist Mono.
4. Penyederhanaan performa sumber tidak semua direplikasi: tanpa canvas
   kedua untuk teks terkunci, tanpa watchdog frame lambat, tanpa
   IntersectionObserver di bawah lipatan, tanpa ResizeObserver.
   Yang direplikasi: satu canvas, DPR maks 2, cat glyph ±30 fps,
   berhenti + buang overlay saat selesai.
5. Wrapper React/Next.js dari SKILL.md sumber tidak didemokan (demo
   vanilla); dicatat di SKILL.md perpustakaan.
6. Durasi kerangka 1,3 dtk adalah pilihan simulasi demo, bukan parameter
   sumber (di sumber kerangka tampil selama data belum tiba).
7. `?fase=`/`?beku=` adalah kait bukti banding demo ini, bukan fitur skill.

Status fidelitas tetap **1:1 dengan deviasi tercatat**, kini dengan demo
yang benar-benar menjalankan kedua fase dan seluruh tabel parameternya.
