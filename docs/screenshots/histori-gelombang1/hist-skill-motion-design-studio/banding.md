# Banding histori gelombang 1 — hist-skill-motion-design-studio (2026-12-16)

Sumber: skill lokal Maringai `~/workspace/custom-skills/motion_design_studio/`
(3 file / 23.458 byte, SKILL.md sha256 `6ac28793…d1d5`) [VERIFIED disk].
Tidak ada URL publik/UI sumber; bukti = demo lama vs demo baru pada
parameter skill yang sama.

## Vonis demo lama (jujur)

Bukan lagi slop gelap (sudah diperbaiki deep dive 2026-12-15: panggung
terang, satu aksen, timing disamakan tabel), tapi masih peragaan statis
yang melanggar semangat aturannya sendiri:

- Headline hook tidak pernah berganti selama 9,4 detik — satu seksi
  visual ≠ satu kalimat VO dalam praktiknya.
- Composer tidak pernah mengetik, tidak ada indikator mengetik lawan
  bicara; bubble muncul translateY, bukan meluncur dari composer
  mengikuti lengkung; centang fade, bukan digambar setelah mendarat.
- Tabel sinkron teks statis: tidak bisa membuktikan VO diukur sebelum
  timeline dikunci, tidak ada validator pacing, tidak ada scrub/frame.
- Anti-slop hanya akordeon teks; uji slop-nya tidak bisa dijalankan.

## Bukti visual

- `lama-screenshot.png` — screenshot demo lama (1200×800).
- `baru-hook.png` — t=1,4: hook, chat kosong, composer belum mengetik.
- `baru-mengetik.png` — t=3,3: mengetik di composer ("lima kilo").
- `baru-terkirim.png` — t=5,6: headline seksi 2, bubble mendarat,
  centang biru tergambar (= `demos/.../screenshot.png` baru).
- `baru-balasan.png` — t=10,6: headline seksi 3, balasan masuk.
- `baru-slop.png` — `?slop=1`: panggung gelap + dot grid + glow +
  bento + teks kecil yang dilarang SKILL.md, untuk dibandingkan.
- `baru-cepat-gagal.png` — `?preset=cepat`: 3,10 kata/dtk, jeda 0,10,
  transisi 0,35, offset 0,70 → validator: 5 aturan patah.
- `baru-mobile.png` — 390×844, tanpa overflow horizontal.

Semua frame deterministik via `?t=<detik>` (render(t) fungsi waktu
murni), diambil headless Chromium 1200×800 kecuali mobile.

## Yang dijalankan nyata di demo baru

- Timeline dibangun dari VO: durasi kalimat = kata ÷ kata/detik
  (default 2,4), jeda 0,5, transisi 1,0 mulai 0,2 sebelum VO,
  tahan ≥2,5 ditegakkan builder → total 11,10 detik / 666 frame
  @60fps, bukan target yang dipaksakan.
- Validator 6 aturan pacing/VO persis parameter SKILL.md; preset
  "Terlalu cepat (gagal v3)" mematahkan 5 di antaranya.
- Tabel sinkron dihitung ulang tiap parameter berubah; baris aktif
  mengikuti playhead; caption VO karaoke per kata + jeda napas.
- Beat table 10 detik source.md utuh (klik f.228, stamp f.339),
  easing digambar dari rumus sumber, uji slop interaktif.

## Deviasi tersisa

Mock HTML, bukan render MP4; UI chat gambar ulang generik berlabel
(skill menuntut UI asli untuk produksi); VO diukur dari hitungan kata,
bukan rekaman TTS yang didengar; tidak ada bunyi/ducking/LUFS nyata.
Status fidelitas tidak dinaikkan: tetap `1:1 dengan deviasi tercatat`.
