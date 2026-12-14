---
name: gpt-astra-motion-studio-course
description: Motion studio ala slash1s — Brief→Code→Render→Watch→Fix dengan Codex + HyperFrames (HTML/GSAP 1920x1080), 10 prompt berparameter, self-review bertimestamp.
---

# GPT-6.3 Astra: How to Turn It Into a Motion Studio (Full Course) (@slash1sol)

Sumber: https://x.com/slash1sol/status/2132187700958572639 (kursus 14 Des 2026, dibuka penuh
di live browser Maringai 2026-12-15, hanya-baca). Dossier:
`research/gpt-astra-motion-studio-course.md`. Model "GPT-6.3 Astra", lisensi Apache 2.0
HyperFrames, dan ±450 blok registry adalah **klaim penulis**, belum terverifikasi.

## Prinsip

Model menulis program yang menggambar tiap frame, lalu render, menonton, memperbaiki:
**Brief → Code → Render → Watch → Fix**. Bukan model video generatif — animasi adalah kode
deterministik yang bisa di-scrub, diukur, dan diperbaiki per angka.

## Stack & setup (perintah persis penulis)

Codex berbayar + model klaim penulis, Persistent mode, HyperFrames HeyGen
(github.com/heygen-com/hyperframes, hyperframes.studio, MCP mcp.heygen.com/mcp/hyperframes),
Blender, FFmpeg, Node ≥22.19.

```
npm install -g @openai/codex@latest
/model gpt-6.3-astra
codex plugin marketplace add heygen-com/hyperframes
codex plugin add hyperframes@hyperframes
npx skills add heygen-com/hyperframes
npx hyperframes init
npx hyperframes dev
npx hyperframes check
npx hyperframes render
npx hyperframes doctor
npx hyperframes lint
npx hyperframes browser ensure
npx hyperframes add flash-through-white
npx hyperframes add data-chart
```

`npx skills add` = 6 core skills; `/hyperframes-registry` (±450 blok, klaim penulis) untuk
blok siap pakai; `/reverse-any-video` untuk membedah referensi.

## Pola komposisi (contoh terukur penulis)

HTML 1920×1080, durasi 10 dtk, clip `data-start`/`data-duration`/`data-track-index`, GSAP
timeline **paused** terdaftar `window.__timelines`:

- Bulan: y 330→0, durasi 2,6, `power3.out`, mulai 0,2.
- Judul: y 420→0 + opacity, durasi 2,4, `power4.out`, mulai 1,1 — di track **bawah** bulan,
  terbit dari balik horizon.
- Fade judul keluar: 0,5 mulai 6,8. End-card masuk: 0,7 mulai 7,5.

## Workflow

1. **Ideas first**: minta 10 ide untuk `{{CONCEPT}}`, lalu berhenti; manusia memilih.
2. **Reference breakdown** bila ada `{{FILE}}`: beat, timing, easing, yang ditiru vs dibuang.
3. **First cut** `{{SECONDS}}` detik di 60fps, SFX di tiap hit; motion library 1 gerakan/
   komponen, nama deskriptif, preview dulu.
4. **Self-review**: tonton 2× dengan suara; catatan revisi bertimestamp; perbaiki, render lagi.
5. Variasi paket prompt penulis: setup studio, overnight `/goal` (batas scope eksplisit),
   3D shot Blender, soundtrack mengikuti tempo, animate still, fix render dari log.

## QA / jebakan

- Urutan track/z-index adalah keputusan komposisi (judul di bawah bulan = dari balik
  horizon); cek frame tengah, bukan still akhir saja.
- Persistent/overnight tanpa brief ketat = detour mahal; beri scope + titik berhenti.
- Verifikasi lisensi HyperFrames dan ketersediaan model sebelum produksi berbayar —
  keduanya klaim penulis di kursus ini.
- Analisis video oleh model adalah petunjuk cek, bukan vonis; vonis tetap tontonan manusia.
