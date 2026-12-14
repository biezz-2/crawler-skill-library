---
name: remotion
description: Membuat video terprogram dengan React ala Remotion 4.0.x — Composition/Sequence/useCurrentFrame/interpolate/spring, animasi fungsi murni frame, props sebagai inputProps, render batch. Cek lisensi dua tingkat sebelum produksi perusahaan.
---

# Remotion

Framework video-sebagai-kode: komposisi React dirender frame demi frame
menjadi MP4/gambar; cocok video data-driven, template berulang, batch
render dari parameter. Versi core di HEAD riset: `remotion@4.0.550`,
peer React ≥16.8 [VERIFIED packages/core/package.json clone 2026-12-15].
Scaffold resmi: `npx create-video@latest` (butuh Node.js). Dossier:
`research/remotion.md`.

## Kapan dipakai

- 50 varian video promo dari satu template, ganti judul/harga/gambar
  lewat props.
- Design system aset animasi organisasi; batch render infrastruktur sendiri.
- Bukan untuk: edit video sekali jadi yang lebih cepat di editor biasa,
  atau organisasi for-profit >3 karyawan yang belum membeli Company License.

## Konsep inti (semantik persis kode sumber)

- `<Composition id component durationInFrames fps width height
  defaultProps />` — registrasi video: durasi dalam frame, bukan detik.
- `useCurrentFrame()` — frame 0-indexed; di dalam `<Sequence from={n}>`
  mengembalikan frame relatif `frame - n` (× playbackRate). Error bila
  di luar komposisi/Player. Animasi = fungsi murni frame → deterministik.
- `interpolate(frame, [in...], [out...], {easing, extrapolateLeft,
  extrapolateRight})` — piecewise-linear; ekstrapolasi
  `'clamp'|'extend'|'identity'|'wrap'`; easing per segmen; output string
  CSS juga didukung.
- `spring({frame, fps, config, from, to, delay, durationInFrames,
  reverse})` — osilator teredam analitik; default persis
  `damping:10, mass:1, stiffness:100, overshootClamping:false`.
- `Easing.bezier(x1,y1,x2,y2)`, `Easing.cubic`, `Easing.inOut(fn)`;
  default internal `bezier(0.42, 0, 1, 1)`.
- `<AbsoluteFill>`, `<Sequence>`, `<Img>`, `<Still>` dari paket core.

Contoh komposisi minimal:

```tsx
import {AbsoluteFill, Composition, Sequence, interpolate, spring,
        useCurrentFrame, useVideoConfig} from "remotion";

const Judul = ({judul}: {judul: string}) => {
  const frame = useCurrentFrame();              // relatif Sequence
  const {fps} = useVideoConfig();
  const masuk = spring({frame, fps});           // damping 10, stiffness 100
  const opacity = interpolate(frame, [0, 15], [0, 1],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{opacity,
    transform: `translateY(${(1 - masuk) * 40}px)`}}>{judul}</AbsoluteFill>;
};

export const Root = () => (
  <Composition id="Promo" component={Judul} durationInFrames={150}
    fps={30} width={1920} height={1080}
    defaultProps={{judul: "Promo Kemerdekaan"}} />
);
```

## Workflow

1. `npx create-video@latest`; kunci resolusi, fps, `durationInFrames`.
2. Tulis komponen per scene; semua gerak dari `useCurrentFrame()` +
   `interpolate`/`spring`. Dilarang `Date.now()`/`setTimeout`/animasi CSS
   berbasis waktu nyata — merusak determinisme render.
3. Data variabel lewat props/`inputProps`; satu template, banyak varian.
4. Pratinjau di Remotion Studio; scrub per frame, cek safe-area teks.
5. Render: jalur resmi Node.js API/Lambda/Vercel/client-side/Player
   [VERIFIED keberadaan di README; perintah CLI persis verifikasi di
   remotion.dev/docs sebelum produksi — tidak dibaca dalam riset ini].
6. QA: ffprobe durasi/fps/audio, still frame awal/tengah/akhir,
   scrub bolak-balik harus identik (bukti deterministik).

## Lisensi dua tingkat — catat persis [VERIFIED LICENSE.md]

Remotion **bukan MIT**. Sistem dua tingkat (copyright © 2026 Remotion):

- **Free License** gratis termasuk komersial untuk: individu;
  **for-profit hingga 3 karyawan**; non-profit/not-for-profit; atau
  evaluasi belum komersial. Boleh membuat video/gambar dan memodifikasi
  untuk kebutuhan sendiri/kontribusi. Dilarang menjual/menyewakan/
  melisensikan derivat Remotion sendiri.
- **Company License** wajib di luar kelompok Free (praktiknya for-profit
  >3 karyawan pemakaian komersial); hak sama + dukungan prioritas.
  Harga: remotion.dev/docs/license/pricing; FAQ: .../license/faq.
- Tanpa garansi; dukungan Free best-effort GitHub Issues/Discord.
- LICENSE.md mencatat lisensi **sedikit berubah di Remotion 5.0**
  (PR #3750, isi tidak diverifikasi di sini) — cek ulang ambang sebelum
  mengandalkan angka 3 karyawan pada versi 5.0.

## Jebakan umum

- Menganggap bebas untuk semua perusahaan; ambang 3 karyawan menentukan.
- Animasi waktu nyata membuat render tidak deterministik.
- Font/aset eksternal belum termuat di frame pertama.
- Render resolusi penuh tanpa uji komposisi pendek + satu still dulu.
- Spring damping ≤ 0 melempar error (tidak akan pernah berhenti).

## Sumber + lisensi

- Repo: https://github.com/remotion-dev/remotion (HEAD 6334849,
  2026-12-14); docs https://www.remotion.dev/docs
- Lisensi: Remotion License dua tingkat di atas [VERIFIED LICENSE.md].
- Demo perpustakaan ini mereplikasi semantik frame/interpolate/spring/
  Sequence persis dalam satu file + scrubber/props; paket asli butuh
  React+bundler+renderer — deviasi tercatat di dossier. Demo tidak
  menyalin kode Remotion.
