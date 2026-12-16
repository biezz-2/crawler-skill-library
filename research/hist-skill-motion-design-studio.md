# Dossier: Skill Motion Design Studio (`hist-skill-motion-design-studio`)

Tanggal deep dive: 2026-12-15. Sumber yang benar-benar dibuka: folder skill asli
`~/workspace/custom-skills/motion_design_studio/` (SKILL.md utuh, references/source.md utuh,
skill.yaml), entri katalog, wrapper + demo lama library. Tidak ada URL publik (source_url null).

## Bahan persis (terverifikasi di disk, 2026-12-15)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 9.096 | Aturan ringkas + tambahan wajib pacing/VO/anti-slop (8 seksi) |
| references/source.md | 14.078 | Metode sumber lengkap: beat table 10 dtk, easing, resep teknik, render check |
| skill.yaml | 284 | name `motion_design_studio`, kategori Work and knowledge, include_in_prompt false |

Total 3 file / 23.458 byte. SHA256 SKILL.md:
`6ac28793d3279fb10416ce4ddd0bb5ad1b4b75730dd4b710211ae5bd7a52d1d5`.
PENTING: katalog + wrapper + demo lama menyebut SKILL.md 2.259 byte / total 16.621 byte.
Angka itu basi: SKILL.md sudah ditambah seksi pacing/VO/anti-slop. Wrapper + demo
diperbaiki di deep dive ini; katalog bukan file slug ini, perlu diperbarui induk.

## Aturan kunci

- Premis satu baris, satu objek terlacak dari frame pertama sampai terakhir.
- Blok beat sebelum polish: tiap beat punya frame pendaratan, arah gerak, isyarat bunyi;
  peristiwa ditempatkan dalam detik, dikonversi ke frame sekali.
- Prototipe shot tersulit dulu; render penuh hanya setelah proof tahan di ukuran ponsel
  dan resolusi keluaran.
- Frame = fungsi waktu murni; teks/angka/logo/kursor layer vektor terpisah; partikel
  di-seed sekali; render parsial harus identik dengan ekspor penuh.
- Desain dulu baru produksi: analisis referensi frame demi frame, dokumen desain,
  storyboard statis, persetujuan. Bahasa generik (panggung gelap, dot grid, glow, grain
  dekoratif, kartu bento, teks kecil, daftar fitur, musik bed generik) = slop.
- Objek hero relevan produk; seksi hasil memperlihatkan UI/produk asli, bukan metafora asing.
- VO dibuat dan diukur SEBELUM timeline dikunci; satu seksi visual = satu kalimat VO;
  transisi mulai paling lambat 0,3 dtk sebelum kalimat baru; tabel sinkron wajib.
- Hook 3 detik pertama; naskah seperti orang bicara; UI hidup dari aplikasi asli
  frame demi frame bila ada mode demo/headless; cek tiap frame programatis.
- Pasangan: D3 Motion Pro (spring/token) + Video Code Studio (routing/SOP code-only).

## Parameter terukur

- Default iklan singkat longgar: 10 dtk, 60 fps, 1920x1080 landscape / 1080x1920 mobile.
- Beat table contoh source.md: 9 beat 0,00-10,00 dtk; klik frame 228, stamp frame 339 @60fps.
- Easing: kamera `u*u*(3-2u)`; masuk cepat `1-(1-u)^4`; overshoot ringan
  `1+2.32(u-1)^3+1.32(u-1)^2`; arc `y - height*sin(pi*u)`.
- Pacing minimum: transisi antar-seksi 0,8-1,2 dtk (di bawah 0,6 hanya kontak kecil);
  tahan seksi >=2,5 dtk; headline reveal 0,7-1,0 dtk/baris; objek hero masuk >=0,9 dtk;
  wipe/end card >=0,85 dtk + tahan 1,5 dtk; jeda antar-kalimat VO 0,4-0,6 dtk;
  kecepatan bicara 2,2-2,6 kata/dtk.
- Bunyi: kontak presisi + jeda senyap; duck bed 150-250 ms sebelum impact hero;
  starting point mix penuh -14 LUFS, maks -1 dBTP.
- Ekspor: H.264 yuv420p Rec.709 CFR fast-start, AAC stereo 48 kHz; decode penuh,
  bandingkan dimensi/cadence/frame/durasi; ffprobe + loudness + hash.
- Contoh opsional di source.md (ZIP: render.py/audit.py, Python 3.12 + FFmpeg) TIDAK ada
  di folder lokal ini; hanya disebut di teks.

## Lisensi / aset

Tidak ada file LICENSE di folder. Katalog: "Milik Maringai / lihat sumber". source.md
berformat skill pihak lain (frontmatter `motion-design-studio`) yang disimpan sebagai
referensi; asal-usul/lisensi aslinya tidak tercatat di folder, jadi jangan redistribusi
source.md sebagai karya sendiri. Demo library memakai contoh orisinal, bukan aset skill.

## Tidak terverifikasi

- Klaim demo lama "dipakai nyata untuk spot WahaDesk v3-v4" dan angka "25 MB / Rp0"
  tidak dibuktikan dari folder skill; dihapus dari demo.
- Renderer aktual bergantung alat di mesin tujuan; skill mengarahkan proses, bukan renderer.

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Demo lama: panggung gelap + glow hijau, persis bahasa slop yang dilarang SKILL.md;
  kartu produk generik + orb; 3 beat dalam 2,6 dtk (melanggar pacing minimum);
  byte basi; angka produk karangan. -> Diperbaiki: panggung terang satu aksen jenuh,
  jendela chat sebagai objek hero (bubble terkirim + centang biru, sesuai contoh benar
  di skill), beat mengikuti pacing (transisi >=0,8 dtk, tahan terbaca), tabel sinkron
  VO contoh spesifik Indonesia, byte benar 23.458.
- Demo tetap mock HTML, bukan render video; tidak mengklaim ekspor MP4.

Status fidelitas: `1:1 dengan deviasi tercatat` (sumber lokal dibuka utuh; demo adalah
peragaan cara pakai, bukan salinan skill; perbandingan screenshot oleh induk).

## Histori gelombang 1 (2026-12-16): demo dibangun ulang

Vonis demo lama jujur: bukan lagi slop gelap (sudah terang sejak deep
dive), tapi peragaan statis — headline hook tak pernah berganti (satu
seksi ≠ satu kalimat VO dalam praktik), composer tak pernah mengetik,
tanpa indikator mengetik, bubble translateY bukan lengkung dari
composer, centang fade bukan digambar setelah mendarat, tabel sinkron
teks statis, anti-slop akordeon teks.

Demo baru menjalankan aturannya: timeline dibangun dari VO terukur
(kata ÷ 2,4 kata/dtk, jeda 0,5, transisi 1,0 mulai 0,2 sebelum VO,
tahan ≥2,5 ditegakkan builder → total 11,10 dtk/666 frame @60fps),
validator 6 aturan pacing/VO (preset "terlalu cepat" mematahkan 5),
tabel sinkron + caption karaoke dihitung ulang per parameter,
scrub/frame readout/deep-link `?t=`, mengetik di composer, bubble
lengkung `y − height·sin(πu)` + overshoot sumber, centang SVG digambar
setelah mendarat, indikator mengetik → balasan, uji slop interaktif
(`?slop=1`), beat table 10 dtk source.md (f.228/f.339) dan easing
digambar dari rumus sumber. Bukti:
`docs/screenshots/histori-gelombang1/hist-skill-motion-design-studio/`
(lama, hook, mengetik, terkirim, balasan, slop, cepat-gagal, mobile,
banding.md); `screenshot.png` demo diregenerasi t=5,6.

Deviasi tersisa: mock HTML bukan render MP4; UI chat gambar ulang
generik berlabel (skill menuntut UI asli untuk produksi); VO diukur
dari hitungan kata, bukan rekaman TTS yang didengar; tanpa bunyi/
ducking/LUFS nyata. Status fidelitas TIDAK dinaikkan.

## Audit 1:1 (2026-12-15)
Hook tak lagi tertutup jendela chat (grid dua kolom); timing animasi
disamakan tabel sinkron (bubble 2,9–3,9, centang 4,0, balasan 6,0–6,9,
tahan s.d. 9,4 dtk); tombol beat benar-benar seek. Detail:
`docs/audit-1-1/hist-skill-motion-design-studio.md`.
