---
name: hyperframes
description: Plugin Codex HyperFrames by HeyGen (v0.1.2, Apache-2.0) — tulis HTML/CSS/GSAP, render video. Lima skill authoring, CLI, registry, GSAP, website-to-video; caption per kata dan visual reaktif audio deterministik. Pakai saat membuat video dari HTML atau mengubah situs jadi video.
---

# HyperFrames

Framework render video open-source dari HeyGen: **HTML adalah sumber
kebenaran video**. Plugin Codex di `openai/plugins/plugins/hyperframes`
(v0.1.2, Apache-2.0) mencerminkan skill dari upstream
`heygen-com/hyperframes`. Syarat: Node.js ≥22 + FFmpeg di PATH, CLI via
`npx hyperframes` [VERIFIED clone 2026-12-15, commit 89a096c].
Dossier: `research/hyperframes.md`.

## Lima skill

| Skill | Peran |
|---|---|
| hyperframes | Authoring komposisi: identity gate, layout, timing, caption, TTS, audio-reaktif, transisi, 9 palet + house-style |
| hyperframes-cli | init/lint/inspect/preview/render/transcribe/tts/doctor/benchmark |
| hyperframes-registry | `hyperframes add` blocks (sub-komposisi) & components (snippet) |
| gsap | Referensi GSAP + `extract-audio-data.py` |
| website-to-hyperframes | Pipeline 7 langkah URL → video (capture→DESIGN→SCRIPT→STORYBOARD→VO→build→validate) |

## Kontrak komposisi (wajib persis) [VERIFIED]

- Clip: `id`, `data-start`, `data-duration`, `data-track-index` (setrack
  tak boleh tumpang tindih; layer visual via z-index). Komposisi:
  `data-composition-id`, `data-width/height` (1920×1080 / 1080×1920).
- Timeline GSAP `{paused:true}` dan didaftarkan
  `window.__timelines["<composition-id>"] = tl`; durasi dari
  `data-duration`; konstruksi **sinkron** (tanpa async/setTimeout).
- Deterministik: tanpa `Math.random()`/`Date.now()` (PRNG ber-seed mis.
  mulberry32), tanpa `repeat:-1` (hitung repeat eksak), hanya animasikan
  properti visual, video `muted playsinline` + `<audio>` terpisah.
- GSAP dari CDN contoh skill:
  `https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js`.
- Sub-komposisi via `<template>` + `data-composition-src`; file utama
  TIDAK memakai `<template>`.

## Cara authoring yang benar

1. **Visual identity gate dulu**: DESIGN.md/visual-style/palet bernama
   sebelum HTML apa pun. Warna generik (`#333`, `#3b82f6`, Roboto) =
   langkah terlewat. Satu hue aksen, kontras WCAG AA.
2. **Layout sebelum animasi**: bangun hero frame statis (keadaan paling
   terlihat) dengan flex+padding penuh; masuk pakai `gsap.from()`, keluar
   `gsap.to()`. Contoh: title `y:60,opacity:0,0.6s,power3.out` t=0;
   subtitle 0.5s di 0.2; logo scale 0.8 0.4s power2.out di 0.3.
3. House-style: gerak 0.3–0.6 dtk, ease bervariasi, headline 700–900
   ≥60px, body 300–400 ≥20px (skala komposisi), latar punya kedalaman
   (ghost text, garis aksen, grain) yang bergerak ambient pelan.
   Hindari tell AI: teks gradien, stripe kiri kartu, cyan-on-dark,
   grid kartu identik, semua rata tengah.

## Caption per kata [VERIFIED]

- Transkrip JSON `[{text,start,end}]`; grup 2–3 kata (hype) / 3–5
  (percakapan) / 4–6 (tenang), putus di kalimat/jeda ≥150 ms.
- Landscape: bawah 80–120px tengah; portrait ±600–700px dari bawah;
  satu grup tampil; jangan tutupi wajah.
- Gaya mengikuti nada: hype 72–96px scale-pop `back.out(1.7)` 0.1–0.2 dtk;
  corporate 56–72px fade+slide `power3.out` 0.3 dtk; dst.
- Keluar wajib hard-kill: fade 0.12 dtk `power2.in` lalu
  `tl.set(el,{opacity:0,visibility:"hidden"},group.end)` + self-lint.
- Bahasa transkripsi: model whisper `.en` hanya bila audio Inggris —
  model `.en` menerjemahkan audio non-Inggris, bukan mentranskrip.
  Indonesia: `--model small --language id`.

## Audio-reaktif [VERIFIED]

- Data band pra-ekstrak `{fps:30,totalFrames,frames:[{bands:[0..1]}]}`
  (band 0 = bass), sampling **per frame** `tl.call(draw,[],f/fps)` —
  satu tween panjang bukan reaktif.
- Bass→scale pulse, treble→glow, amplitudo→opacity/y; teks hanya 3–6%
  variasi scale, non-teks 10–30%.
- Dilarang: equalizer bars, spectrum, waveform, partikel generik, orb
  berdenyut. Visual dari narasi; audio memberi timing + intensitas.
- `textShadow` di kata aktif saja, bukan kontainer caption.

## CLI workflow

```bash
npx hyperframes init my-video          # template: blank/warm-grain/swiss-grid/kinetic-type/product-promo/…
npx hyperframes lint                   # atribut, track tumpang tindih, timeline tak terdaftar
npx hyperframes inspect                # teks meluber/terpotong di timeline (headless Chrome)
npx hyperframes preview                # studio, default port 3002 → http://localhost:3002/#project/my-video
npx hyperframes render --quality high  # fps 24/30/60, format mp4/webm, --docker byte-identical
npx hyperframes transcribe audio.mp3 --model small --language id
npx hyperframes tts "Teks" --voice af_nova --output narration.wav
npx hyperframes doctor                 # cek Chrome/FFmpeg/Node/memori
```

Lint+inspect sebelum preview; serahkan URL studio, render MP4 hanya bila
diminta. Registry: `hyperframes add data-chart` (block →
`compositions/`) / `add grain-overlay` (component snippet ditempel).

## Jebakan

- FFmpeg/Chrome hilang = render gagal; jalankan `doctor` dulu.
- `repeat:-1`, timeline async, atau lupa registrasi `__timelines` =
  capture engine rusak.
- Website-to-video: jangan lompat gerbang artefak (DESIGN/SCRIPT/
  STORYBOARD/VO timing) — durasi scene dari narasi nyata.

## Sumber + atribusi

- Plugin: https://github.com/openai/plugins/tree/main/plugins/hyperframes
- Upstream: https://github.com/heygen-com/hyperframes (HeyGen,
  https://hyperframes.heygen.com)
- Contoh prompt bawaan: "Turn this website into a 20-second product
  promo"; "Add synced captions to this voiceover".
