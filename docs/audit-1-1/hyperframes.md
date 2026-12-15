# Audit 1:1 — hyperframes (2026-12-15)

## Bukti
- Sumber sah dibuka ulang: clone sparse `openai/plugins`
  `plugins/hyperframes`, HEAD `b81fd9e` (2026-12-14). `plugin.json`
  v0.1.2, HeyGen, Apache-2.0, brandColor `#0a0a0a`,
  shortDescription "Write HTML, render video" [VERIFIED].
  README + `references/captions.md` dibaca: hard-kill
  `tl.set(...,group.end)` + self-lint persis seperti demo.
- Screenshot GitHub GAGAL: Chromium headless
  `ERR_TUNNEL_CONNECTION_FAILED` (proxy egress VM).
  `docs/screenshots/audit-1-1/hyperframes-sumber.png` adalah kartu
  bukti berlabel (fakta clone), bukan tangkapan UI sumber.
- Hasil: `hyperframes-hasil.png` (1200×800),
  `hyperframes-frame-0300ms.png`, `-2400ms.png`, `-5500ms.png`
  (embed 960×540), `hyperframes-frame-video-2400ms.png` (ekstrak MP4).
- Timing terukur dari timeline demo: title `y:60, 0,6 dtk, power3.out`
  t=0; subtitle 0,5 dtk di 0,2; tag scale 0,8→1 0,4 dtk power2.out
  di 0,3; caption grup 4 kata, kata 0,42 dtk, scale-pop
  `back.out(1.7)` 0,16 dtk, hard-kill di group.end; band 30 fps
  per-frame `tl.call`, seed mulberry32 20261215.
- `example.mp4` dirender ulang dari demo hidup: 180 frame
  `?t=<frame/30>&embed=1`, 179/180 frame unik, H.264 960×540@30,
  6,000 dtk, 237.859 byte (ffprobe).

## Perbedaan ditemukan
- **Cacat kontras caption**: kata non-aktif `#3d405b` opacity 0,38 di
  atas bukit `#3d405b` — tenggelam/tak terbaca (juga di MP4 lama).
- Layout/teks: komposisi orisinal Bahasa Indonesia palet
  warm-editorial resmi (`#F4F1DE #E07A5F #3D405B #81B29A #F2CC8F`),
  bukan replika situs HeyGen dan tidak diklaim begitu.
- Bunyi prosedural WebAudio menggantikan file `<audio>`; visual tetap
  dari band deterministik pra-ekstrak sesuai kontrak skill.

## Perbaikan (slug ini saja)
- Caption: pill `rgba(38,40,58,.88)`, teks krem `#f4f1de`, kata aktif
  emas `#f2cc8f`; tween warna pulang ke krem (bukan `#3d405b`).
  Frame 2,4 dtk kini terbaca: "Kopi tubruk dua belas".
- Deep-link deterministik `?t=<detik>&embed=1` (preview bersih +
  tangkap frame); bug `?t=0` jatuh ke 2,4 diperbaiki.
- `example.mp4` + `screenshot.png` diregenerasi; validator 0 error.

## Deviasi tersisa
CLI `hyperframes` asli tidak dijalankan (lint = pemeriksaan DOM nyata
halaman ini, dinyatakan di demo); UI studio preview tidak dibandingkan
(screenshot sumber terhalang proxy); audio bukan file rekaman.

## Vonis
**Kontrak 1:1 terverifikasi** (atribut clip, timeline paused
terdaftar, caption hard-kill, band per-frame deterministik, parameter
gerak contoh skill); **visual komposisi orisinal**, bukan 1:1 situs
sumber. Label katalog sah dengan pengertian itu.
