# Dossier: remotion

Tanggal riset: 2026-12-15, dibangun ulang gelombang 1 video 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** — kini dengan Remotion
asli 4.0.550 yang benar-benar dipasang dan dirender lokal
(`demos/remotion/src/` + `example.mp4`); `index.html` adalah replikasi
satu file antarmuka Remotion Studio asli (screenshot Studio lokal jadi
acuan), bukan Studio server yang dijalankan di browser pengunjung —
lihat Deviasi.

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

## Vonis demo lama (gelombang 1, 2026-12-16)

**Semantik benar, visual AI slop.** Demo lama mereplikasi
`interpolate`/`spring`/Sequence dengan benar dan deterministik, tetapi
tampilannya template generik perpustakaan (kertas krem, Georgia, oranye,
kartu membulat) yang tidak menyerupai Remotion Studio sama sekali: tanpa
panel Compositions kiri, tanpa panel Composition/Config/Default Props
kanan, timeline berupa lane buatan di bawah kartu, dan `example.mp4`
lama adalah tangkapan frame demo sendiri (165 frame), bukan render
Remotion. Bukti lama disimpan di
`docs/screenshots/video-gelombang1/remotion/demo-lama.png`.

## Sumber yang dibuka ulang 2026-12-16

- https://github.com/remotion-dev/remotion (tautan katalog) dibuka:
  HEAD `8a5448d24580cd523fdfdf364f85917f7a9b8873`, klaim agentik/
  interaktif/terprogram, `npx create-video@latest` [VERIFIED halaman repo].
- https://www.remotion.dev/ dibuka dari tautan README: "Make videos
  programmatically", Studio/Parameterization/Player/Rendering, lisensi
  gratis individu + perusahaan hingga 3 orang [VERIFIED homepage].
- Screenshot situs/repo via Chromium headless **gagal** (proxy egress
  memakai kredensial; Chrome menolak `ERR_NO_SUPPORTED_PROXIES` /
  `ERR_TUNNEL_CONNECTION_FAILED`) — tidak diakali. Pengganti yang lebih
  kuat: **Remotion Studio asli 4.0.550 dijalankan lokal** untuk komposisi
  demo ini, timeline diklik ke frame 74, ditangkap via CDP:
  `docs/screenshots/video-gelombang1/remotion/source-studio-asli.png`.
- Palet Studio diambil dari paket asli
  `@remotion/studio/dist/helpers/studio-css-variables.js` [VERIFIED]:
  background `rgb(31,36,40)`, input `#2f363d`, light text `#BCBDBF`,
  blue `#0b84f3`, timeline background `#15181B`, timeline blue
  `#0b84ff`, playhead `#f02c00`.

## Demo yang dibangun ulang (`demos/remotion/`)

- `src/Promo.tsx` + `src/Root.tsx` + `src/index.ts` + `package.json`:
  proyek Remotion **asli** (remotion/@remotion/cli 4.0.550, React
  19.2.0). Komposisi `Promo` 1920×1080, 30 fps, 150 frame,
  `defaultProps {judul, nilai, warna}` literal inline (variabel const
  memicu peringatan Studio "Can't save default props" — diperbaiki dan
  render ulang menghasilkan hash MP4 identik, bukti determinisme).
  Sequence bernama `Judul` from=0, `Grafik` from=30, `Penutup`
  from=105 durasi 45 — persis bar biru timeline Studio asli.
- `index.html`: replikasi Studio satu file mengikuti screenshot sumber
  frame 74 — menu bar File/View/Composition/Tools/Help (dropdown
  berfungsi), panel Compositions/Assets + Search Ctrl+K, tab canvas
  Promo, panel Composition (Config Width 1920px/Height 1080px/Duration
  00:05.00/Frame Rate 30fps) + Default Props Schema/JSON yang bisa
  diedit (judul/nilai/warna + color picker), tab Jobs, transport
  Fit/kecepatan/loop/prev/play/next/fullscreen/Render (modal berisi
  perintah render asli + unduh MP4), timeline ruler berlabel
  `00:01.00` dst, 7 track `<AbsoluteFill>`/Judul/Grafik/Penutup biru
  `#0b84ff`, playhead merah `#f02c00`, timecode format Studio
  `00:02.14` + nomor frame, zoom timeline, scrub klik-drag, keyboard
  Space/←/→/Home/End, marker, uji determinisme frame 87.
  Canvas memakai proporsi `cqw` dari Promo.tsx sehingga frame 74 demo
  = frame 74 Studio asli = frame 74 MP4 (angka 888, batang sama).
  Frame awal demo 74 (Studio asli membuka frame 0 yang masih kosong)
  agar pratinjau katalog hidup — deviasi kecil tercatat.
- `screenshot.png` diganti tangkapan desktop demo baru 1440×900.

## Deviasi dari 1:1 + alasan

1. **`index.html` bukan Remotion Studio server.** Studio asli butuh
   server Node + bundler; halaman statis mereplikasi UI/perilakunya
   (panel, timeline, props, transport) dengan semantik frame yang sama.
   Komposisi dan MP4-nya sendiri asli (di atas), bisa dijalankan ulang
   dengan `npm install && npm run studio|render` di `demos/remotion/`.
2. Fitur Studio di luar cakupan demo tidak direplikasi: editing
   interaktif di canvas, Add Solid/text/asset/composition, render di
   browser, skema Zod (props diinfer dari defaultProps seperti Studio
   4.0.550 menampilkan judul/nilai/warna), audio (komposisi tanpa audio),
   Lambda/Player.
3. `interpolate`/`spring` di `index.html` implementasi sendiri subset
   numerik (tanpa output string CSS, posterize, durationInFrames/
   reverse spring); di `src/Promo.tsx` yang dipakai fungsi asli paket
   `remotion`.
4. Render MP4 memakai Chromium headless-shell yang sudah ada di mesin
   lewat `--browser-executable`. Unduhan Chrome bawaan Remotion
   (`remotion.media`) gagal/butuh approval dan **tidak di-retry**;
   hasil render tidak terpengaruh (Chromium headless yang sama jenisnya).
5. Screenshot remotion.dev/github tidak didapat (proxy, di atas);
   acuan visual adalah Studio asli lokal + palet dari paketnya.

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

`demos/remotion/example.mp4` — **render Remotion asli** 2026-12-16:
`remotion render src/index.ts Promo example.mp4 --scale=0.5
--codec=h264` dengan @remotion/cli 4.0.550. Hasil [VERIFIED ffprobe]:
H.264 960×540, 30 fps, 150 frame, 5,000 detik, 260.832 byte,
SHA256 `5b2490762104f9d022ca7f82cd4bc732ffcde196cd715eed8175f911103796b5`
(render ulang setelah perbaikan defaultProps inline: hash identik).
Tanpa audio. Frame 74 diekstrak ke
`docs/screenshots/video-gelombang1/remotion/render-asli-frame74.png`
dan cocok dengan canvas Studio asli maupun demo (angka 888).

## Bukti gelombang 1

`docs/screenshots/video-gelombang1/remotion/`: `source-studio-asli.png`
(Studio asli frame 74), `hasil-desktop.png` (demo 1440×900, overflow 0),
`hasil-mobile.png` (demo 390×844, overflow 0; canvas sempat terpotong
di mobile, diperbaiki lalu diuji ulang), `banding-sumber-vs-hasil.png`,
`render-asli-frame74.png`, `demo-lama.png`. Interaksi diuji via CDP:
uji determinisme frame 87 checksum identik, ganti props judul mengubah
canvas, tab JSON, modal Render, menu Tools, next-frame timecode —
semua lolos, overflow desktop 0.
