# Dossier: remotion

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(semantik frame `useCurrentFrame`/`interpolate`/`spring`/`Sequence`
direplikasi persis dari kode sumber core; Remotion asli butuh React +
bundler + renderer headless, jadi demo adalah replikasi semantik satu
file, bukan paket `remotion` yang dijalankan — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/remotion-dev/remotion — clone dangkal sparse
  (`--depth 1 --filter=blob:none --sparse`) ke `/tmp/dd-remotion` pada
  2026-12-15, HEAD `6334849095ea853a2a3b1ef50c96ec52372b801c`
  bertanggal 2026-12-14 [VERIFIED `git log` clone]. Dibaca:
  `README.md`, `LICENSE.md` (penuh), `package.json` root,
  `packages/core/package.json`, `packages/core/src/use-current-frame.ts`,
  `interpolate.ts` (kepala+tipe), `spring/index.ts` (kepala),
  `spring/spring-utils.ts` (konstanta+rumus underdamped), `easing.ts`
  (grep), `Composition.tsx` (grep props).
- Versi paket core di HEAD ini: `remotion@4.0.550` [VERIFIED
  packages/core/package.json]; peer `react >=16.8.0`, `react-dom >=16.8.0`.
- Dokumentasi 1.200+ halaman di remotion.dev hanya dikutip dari README,
  tidak dibuka satu per satu dalam riset ini.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React (≥16.8) + TypeScript | Komposisi = komponen; video sebagai kode | README + peerDependencies core [VERIFIED] |
| `npx create-video@latest` | Scaffold resmi bila Node.js terpasang | README "Get started" [VERIFIED] |
| Paket `remotion` (core) | `Composition`, `Sequence`, `AbsoluteFill`, `useCurrentFrame`, `interpolate`, `spring`, `Easing`, `Img`, `Still` | inventaris `packages/core/src` [VERIFIED] |
| Remotion Studio | Editor/pratinjau interaktif | README hero + klaim "edit and animate like in a regular video editor" [VERIFIED sebagai klaim] |
| Renderer Node/Lambda/Vercel/client-side/Player | Jalur render + embed | daftar tautan README [VERIFIED keberadaannya; detail tidak dibuka] |
| Monorepo Bun + Turbo | Tooling repo (bukan syarat pengguna) | package.json root scripts [VERIFIED] |

Posisi resmi [VERIFIED README]: membuat video secara agentik,
interaktif, dan terprogram; otomasi video lewat design system, batch
rendering, dan aplikasi (tool sederhana s.d. editor kompleks).

## Parameter terukur (kode sumber core)

### `useCurrentFrame()` [VERIFIED use-current-frame.ts]

Frame 0-indexed; di dalam `<Sequence>` mengembalikan frame relatif
terhadap awal Sequence: `(frame - (cumulatedFrom + relativeFrom)) *
playbackRate`. Melempar error bila dipanggil di luar komposisi/Player.
Konsekuensi: animasi adalah fungsi murni dari frame — deterministik,
scrub bolak-balik menghasilkan piksel yang sama.

### `interpolate(input, inputRange, outputRange, options)` [VERIFIED interpolate.ts]

Pemetaan piecewise-linear multi-segmen; opsi `easing` (satu atau per
segmen), `extrapolateLeft/Right`: `'extend' | 'identity' | 'clamp' |
'wrap'`, `posterize`, output string CSS (scale/translate/rotate dengan
satuan). Fondasi diambil dari AnimatedInterpolation React Native
(komentar sumber [VERIFIED]).

### `spring({frame, fps, config, from, to, durationInFrames, delay, reverse})` [VERIFIED spring/]

Default config persis: `damping: 10, mass: 1, stiffness: 100,
overshootClamping: false`. Fisika osilator teredam analitik:
`zeta = c/(2√(k·m))`, `omega0 = √(k/m)`, cabang under/critical/over-
damped; `deltaTime` dibatasi maks 64 ms; damping ≤ 0 melempar error.

### `Easing` [VERIFIED easing.ts grep]

`Easing.bezier(x1,y1,x2,y2)`, `Easing.cubic`, `Easing.inOut(fn)`;
default ease internal `bezier(0.42, 0, 1, 1)`.

### `<Composition>` [VERIFIED Composition.tsx grep]

Props inti: `id`, `component`, `durationInFrames`, `fps`, `width`,
`height`, `defaultProps` (+ `calculateMetadata` untuk metadata dinamis
dari props [LIKELY dari pola API; tidak dibaca penuh]).

## Lisensi — dua tingkat, persis LICENSE.md [VERIFIED dibaca penuh]

Remotion **bukan** MIT/open-source bebas. `LICENSE.md` di HEAD
2026-12-14 (copyright © 2026 Remotion) menyatakan sistem dua tingkat
yang dirancang mendanai proyek sambil membiarkan kode sumber tersedia:

- **Free License** — gratis (termasuk komersial) bila kamu: individu;
  **organisasi for-profit dengan hingga 3 karyawan**; organisasi
  non-profit/not-for-profit; atau sedang mengevaluasi dan belum memakai
  secara komersial. Diizinkan: membuat video/gambar, memodifikasi untuk
  kebutuhan sendiri/kontribusi balik. **Dilarang**: menyalin/memodifikasi
  kode Remotion untuk menjual, menyewakan, melisensikan, melisensikan
  ulang, atau mensublisensikan derivat Remotion sendiri.
- **Company License** — wajib bila di luar kelompok Free di atas
  (praktiknya for-profit >3 karyawan yang memakai secara komersial);
  memberi hak pakai yang sama + dukungan prioritas. Harga/pembelian di
  remotion.dev/docs/license/pricing; FAQ kasus tepi di
  remotion.dev/docs/license/faq.
- Tanpa garansi ("as is"); dukungan best-effort via GitHub Issues/Discord
  untuk Free.
- **Perubahan mendatang**: LICENSE.md membuka dengan catatan "In
  Remotion 5.0, the license will slightly change" menautkan PR #3750 —
  isi perubahan tidak dibuka dalam riset ini; cek ulang sebelum
  mengandalkan ambang 3 karyawan untuk versi 5.0 [VERIFIED catatan ada,
  isi tidak terverifikasi].

Implikasi untuk perpustakaan ini: demo tidak menyalin kode Remotion;
ia mereplikasi semantik API publiknya (frame/interpolate/spring) dengan
implementasi sendiri dan atribusi — bukan derivat yang dijual/dilisensikan.

## Demo yang dibangun (`demos/remotion/index.html`)

Komposisi 1920×1080 logis, 30 fps, 150 frame (5 detik), dirender sebagai
fungsi murni `render(frame, props)`:

- `useCurrentFrame`-style: state tunggal `frame` integer 0..149;
  Sequence relatif (judul mulai frame 0, grafik frame 30, penutup
  frame 105) — frame lokal = frame global − from, persis semantik
  SequenceContext.
- `interpolate()` implementasi sendiri dengan semantik sama: multi-
  segmen, `extrapolateLeft/Right:'clamp'`, easing bezier.
- `spring()` implementasi sendiri rumus osilator teredam analitik dengan
  default persis core (damping 10, mass 1, stiffness 100) untuk masuknya
  judul dan batang grafik.
- Scrubber frame + play/pause yang melangkah tepat 1 frame per 1/30 dtk
  (akumulator, bukan animasi CSS), readout `frame / fps / detik`,
  track Sequence yang bisa diklik, panel props (`judul`, `nilai`,
  `warna`) yang mengubah komposisi seperti `inputProps`, dan cuplikan
  kode React setara yang diperbarui mengikuti props.
- Determinisme bisa dibuktikan pengguna: scrub ke frame yang sama dari
  arah mana pun → tampilan identik; tombol "frame acak → kembali"
  menunjukkan tidak ada state waktu nyata.

## Deviasi dari 1:1 + alasan

1. **Paket `remotion` asli tidak dijalankan.** Butuh React + bundler
   (webpack/rspack) + Studio/renderer Chromium headless untuk render
   MP4; demo satu file mereplikasi semantik frame-nya persis agar bisa
   dibuka langsung. Tidak ada MP4 yang dihasilkan demo.
2. `interpolate` demo hanya subset numerik (tanpa output string CSS,
   posterize, perceptual-scale); `spring` tanpa
   durationInFrames/reverse/measureSpring.
3. Props panel meniru `defaultProps`/`inputProps`, bukan skema Zod
   Studio (`use-schema.ts` ada di core [VERIFIED nama file], tidak
   direplikasi).
4. Audio, `<Img>`/`<Video>`, Lambda, dan Player tidak didemokan.

## Yang tidak terverifikasi

- Isi perubahan lisensi Remotion 5.0 (PR #3750 tidak dibuka).
- Harga Company License saat ini (halaman pricing tidak dibuka).
- Perintah render CLI persis (`npx remotion render ...`) tidak dibaca
  dari sumber dalam riset ini [LIKELY dari pengetahuan umum API publik;
  verifikasi di docs sebelum produksi].
- `calculateMetadata` dan skema props Studio tidak dibaca penuh.

## Status fidelitas

**1:1 dengan deviasi tercatat** — semantik frame/interpolate/spring/
Sequence dan ambang lisensi persis kode sumber + LICENSE.md yang dibaca;
runtime React/renderer diganti replikasi satu file yang dinyatakan
terbuka.

## Video contoh

`demos/remotion/example.mp4` — 5,5 dtk, H.264 960×540@30, 165 frame, 209.392 byte.
Metode: tangkap frame demo lokal via Chromium headless-shell (cache Playwright)
+ CDP sederhana — state demo dilangkahkan deterministik per frame dengan fungsi
demo sendiri `render(frame)` untuk frame 0–149 (komposisi 150 frame penuh),
lalu tahan 15 frame di frame akhir; viewport 1200×675 diskala FFmpeg
(libx264, CRF 23, yuv420p, faststart) ke 960×540. Tanpa audio. Diverifikasi
ffprobe (durasi/resolusi/fps) + ekstrak frame tengah tidak kosong.
