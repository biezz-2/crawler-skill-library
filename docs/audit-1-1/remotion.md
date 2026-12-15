# Audit 1:1 — remotion

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (semantik frame
persis; paket React/renderer asli tidak dijalankan).

## Bukti yang diperiksa

- Dossier `research/remotion.md`, skill `skills/remotion/SKILL.md`, demo
  `demos/remotion/index.html`, entri katalog (dibaca saja, tidak diubah).
- Sumber resmi: repo remotion-dev/remotion di GitHub. Pembukaan halaman repo
  pada sesi audit ini terhalang HTTP 429 dari layanan browser dan tidak diulang;
  parameter sumber memakai clone terverifikasi dossier 2026-12-15 (HEAD
  `6334849`, 2026-12-14, core `remotion@4.0.550`, LICENSE.md dibaca penuh).
  Panel parameter sumber: `docs/screenshots/audit-1-1/remotion-sumber.png`
  (bukan screenshot repo — dinyatakan apa adanya di panel).
- Screenshot hasil sebelum/sesudah + mobile + lembar banding:
  `remotion-hasil-awal.png`, `remotion-hasil.png`, `remotion-hasil-mobile.png`,
  `remotion-banding.png` di `docs/screenshots/audit-1-1/`.
- Frame video contoh (`remotion-frame-video.png`, frame 0/45/90/140 dari
  `example.mp4`): ffprobe 960x540@30, 5,5 dtk, 165 frame. Frame 0 kosong
  (opacity 0), frame 45 angka 140, frame 90 angka 1.284 penuh, frame 140
  penutup tampil — urutan Sequence benar.

## Timing animasi terukur (fungsi demo sendiri dieksekusi di Node)

- Komposisi 150 frame @30 fps = 5,0 dtk; interval frame 33,33 ms; transport
  akumulator melangkah tepat 1 frame per 1/30 dtk.
- `spring` default persis core (damping 10, mass 1, stiffness 100,
  overshootClamping false): frame 0=0,0000; 5=0,6959; 10=1,1553; 15=1,0746;
  20=0,9789; 30=1,0022. Puncak frame 11 nilai 1,1629 (overshoot 16,3%);
  |v-1|<=0,01 setelah frame 26 (0,87 dtk).
- `interpolate` judul [0,15]->[0,1] clamp: 0/0,500/1,000/1,000 pada frame
  0/7,5/15/30. Angka bezier(0.42,0,1,1) seqGrafik [0,55]->1284:
  0/124/418/823/1284 pada frame lokal 0/14/28/42/55 (frame 38 global = 44,
  cocok screenshot). Penutup [0,18]: 0/0,500/1,000 pada 0/9/18.
- Batang grafik spring damping 14 delay 6 frame/indeks: pada frame global 38
  (seqGrafik 8) nilai 0,907/0,161/0/0/0 — cocok screenshot (satu batang
  tinggi, satu kecil, sisanya belum mulai).

## Perbedaan ditemukan + perbaikan (hanya slug ini)

1. Track Sequence salah durasi: `<Judul/>` digambar 50% dan `<Grafik/>` 60%
   lebar lane, padahal kode setara memakai `<Sequence from={n}>` tanpa
   `durationInFrames` (berjalan sampai akhir komposisi) dan elemennya memang
   persisten di render. Diperbaiki: Judul 100% (150f), Grafik left 20% lebar
   80% (120f), Penutup 30% (45f), label durasi ditambahkan.
2. Cuplikan kode React setara hanya menulis `extrapolateRight:"clamp"`,
   sedangkan render memakai clamp dua sisi. Diperbaiki di cuplikan.

## Deviasi tersisa

- Paket `remotion` asli (React+bundler+Studio/renderer headless) tidak
  dijalankan; demo satu file mereplikasi semantik
  useCurrentFrame/interpolate/spring/Sequence dengan implementasi sendiri,
  tanpa menyalin kode Remotion (lisensi dua tingkat: Free untuk individu,
  for-profit <=3 karyawan, non-profit, evaluasi; Company License di luar itu).
- `interpolate` subset numerik (tanpa output string CSS/posterize/wrap);
  `spring` tanpa durationInFrames/reverse/measureSpring; tanpa audio,
  Img/Video, Lambda, Player, skema Zod Studio.
- Screenshot repo sumber langsung belum ada (429 sesi ini); perbandingan
  visual sumber-vs-hasil memakai panel parameter dossier + frame video demo.

## Verifikasi

- Sintaks JS demo lolos `node --check`; screenshot akhir dirender ulang
  headless 1200x1000; `scripts/validate.py` OK 0 error (14 peringatan lama,
  bukan dari slug ini). catalog.json tidak diubah, tidak commit.
