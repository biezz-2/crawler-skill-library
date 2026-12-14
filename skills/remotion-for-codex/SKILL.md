---
name: remotion-for-codex
description: Plugin Codex resmi Remotion (v1.0.7, 12 skill v4.0.506) untuk membuat video programatik React — router best-practices, create, markup, captions, interactivity, maps, multimedia, render, saas, studio, docs, upgrade. Pakai saat agen diminta membuat/mengedit/merender video Remotion.
---

# Remotion for Codex

Plugin Codex dari Remotion di repo `openai/plugins`
(`plugins/remotion`, manifest `.codex-plugin/plugin.json` v1.0.7, MIT,
brand `#0B84F3`) [VERIFIED clone 2026-12-15, commit 89a096c]. Isinya 12
skill (semua v4.0.506), bukan mesin render: skill memandu agen menulis
proyek Remotion (React) yang benar, lalu Studio untuk pratinjau dan CLI
untuk render. README plugin sendiri minim ("internal package, no
documentation") — perilaku ada di tiap `skills/*/SKILL.md`.
Dossier: `research/remotion-for-codex.md`.

## Peta 12 skill (pilih lewat router)

Mulai selalu dari `remotion-best-practices` (router), lalu muat skill
tahapnya saja:

| Skill | Kapan |
|---|---|
| remotion-create | Video/komposisi baru; scaffold `npx create-video@latest --yes --blank --no-tailwind <nama>` + `npm i` |
| remotion-markup | Menulis scene React: animasi, audio, transisi, teks, 3D, Lottie, SFX, voiceover |
| remotion-captions | Transkrip, tampilkan, impor SRT |
| remotion-interactivity | Markup yang bisa diedit di Studio & tulis-balik ke kode |
| remotion-maps | Peta: static/Mapbox/MapLibre/MapTiler/CesiumJS (pilih tepat satu) |
| remotion-multimedia | Metadata/trim media di browser via Mediabunny |
| remotion-studio | Pratinjau `npx remotion studio --no-open` |
| remotion-render | Ekspor `npx remotion render` / still / transparan |
| remotion-saas | Aplikasi: `<Player>`, render Lambda/Vercel/Cloudflare/Express |
| remotion-docs | Cari docs terkini (Algolia + sufiks `.md`), jangan hafalan API |
| remotion-upgrade | `npx remotion upgrade`; samakan versi semua paket Remotion + Mediabunny |

## Aturan markup yang tidak boleh dilanggar [VERIFIED skill]

- Animasi digerakkan `useCurrentFrame()` + `interpolate()` **inline di
  prop style**. CSS `transition`/`animation` dan class animasi Tailwind
  tidak render dengan benar — refactor.
- Timing: `Easing.bezier(0.16, 1, 0.3, 1)` pola contoh, atau
  `Easing.spring({damping: 200})`; selalu clamp ekstrapolasi.
- Pakai properti CSS `scale`/`translate`/`rotate`, bukan string
  `transform`; scale dengan `output: 'perceptual-scale'`.
- Interaktivitas Studio: komponen `Interactive.*` + prop `name`
  deskriptif, teks inline, style objek polos inline (tanpa spread,
  konstanta, atau math) agar keyframe/easing bisa diedit & ditulis balik.
- Aset di `public/` + `staticFile()`; video/audio `<Video>/<Audio>` dari
  `@remotion/media`, gambar `<CanvasImage>`.
- Timing layer dalam frame: `from={1*fps}`, `durationInFrames`,
  `trimBefore`.
- Layout video (lebar 1080): teks kunci ≥80px dari sisi, ≥100px
  atas/bawah; headline ≥84px, pendukung penting ≥44px; satu fokus/scene.

## Caption [VERIFIED]

- Format wajib JSON tipe `Caption {text, startMs, endMs, timestampMs,
  confidence}` dari `@remotion/captions` (`npx remotion add
  @remotion/captions`).
- Tampilan gaya TikTok: `createTikTokStyleCaptions({captions,
  combineTokensWithinMilliseconds: 1200})` (1200 = contoh; lebih besar =
  lebih banyak kata/page), tiap page `<Sequence>` dari `startMs`, kata
  aktif di-highlight (contoh `#39E508`, 80px bold, `whiteSpace:"pre"` —
  spasi awal token dipertahankan). Fetch JSON ditahan `useDelayRender()`.
- Pisahkan komponen caption ke file sendiri.

## Workflow

1. Router → tentukan skill tahap; proyek baru = remotion-create.
2. Scaffold bila belum ada; tulis markup mengikuti aturan di atas.
3. Pratinjau default: `npx remotion studio --no-open`, buka URL persis
   yang dicetak (komposisi di `/[composition-id]`). Di Codex bila
   `EMFILE: too many open files` → ulangi dengan `--webpack-poll 1000`;
   bila tetap gagal, minta user menjalankan Studio manual.
4. Render **hanya bila user eksplisit minta**: `npx remotion render`
   (still: `npx remotion still`).
5. QA: putar output final, cek frame awal/tengah/akhir, caption sinkron,
   teks tidak terpotong; catat versi Remotion yang dipakai.

## Jebakan

- Lisensi plugin MIT ≠ lisensi Remotion; cek syarat Remotion
  (remotion.dev/terms) untuk pemakaian komersial/tim [belum diverifikasi
  detailnya].
- Folder `remotion-best-practices/` memuat salinan REFERENCE.md 11 skill
  lain — jangan edit dua salinan seolah satu sumber.
- Mapbox/MapTiler butuh API key; MapLibre gratis tanpa key.
- Upgrade manual tanpa menyamakan semua `@remotion/*` + Mediabunny
  kompatibel = proyek rusak halus.

## Sumber + atribusi

- Plugin: https://github.com/openai/plugins/tree/main/plugins/remotion
  (Remotion, https://remotion.dev)
- Contoh prompt bawaan plugin: "Create an animated chart with 5 bars";
  "Use Remotion to add captions and audio to a video composition."
