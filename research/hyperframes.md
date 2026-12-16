# Dossier: hyperframes

Tanggal riset: 2026-12-15, dibangun ulang gelombang 1 video 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (kontrak komposisi/clip/
timeline/caption/audio-reaktif persis skill, GSAP 3.14.2 asli divendor,
audio clip `<audio>` terpisah + MP4 contoh 8,0 dtk penuh ber-audio;
konten komposisi orisinal mengikuti palet/house-style resmi, bukan replika
situs HeyGen; CLI asli tidak dijalankan).

## Sumber yang benar-benar dibuka

- Clone dangkal+sparse `https://github.com/openai/plugins` ke `/tmp/plugins`
  2026-12-15, commit `89a096c0a8e28ea159dac28ce1d2313b2045a5fa`,
  sparse-checkout `plugins/hyperframes` [VERIFIED].
- `plugins/hyperframes/.codex-plugin/plugin.json`, `README.md`, kelima
  `skills/*/SKILL.md`, plus `hyperframes/house-style.md`,
  `palettes/warm-editorial.md`, `references/captions.md`,
  `references/audio-reactive.md` dibaca [VERIFIED].
- URL katalog: https://github.com/openai/plugins/tree/main/plugins/hyperframes

## Bahan persis + bukti

Manifest [VERIFIED]: nama `hyperframes`, versi `0.1.2`, penulis HeyGen
(`hyperframes@heygen.com`, https://hyperframes.heygen.com), lisensi
`Apache-2.0`, brandColor `#0a0a0a`, shortDescription "Write HTML, render
video", defaultPrompt: "Turn this website into a 20-second product promo",
"Create an animated title card with kinetic type", "Add synced captions to
this voiceover". README: framework render video open-source dengan HTML
sebagai sumber kebenaran; skill ditulis di `heygen-com/hyperframes`
(folder `skills/`) dan dicerminkan ke plugin ini; syarat Node.js ≥22 +
FFmpeg di PATH; CLI via `npx hyperframes` [VERIFIED].

5 skill [VERIFIED frontmatter + isi]:

| Skill | Peran terverifikasi |
|---|---|
| hyperframes (364 baris) | Authoring komposisi HTML/CSS/GSAP: visual identity gate (DESIGN.md dulu, anti warna generik `#333/#3b82f6/Roboto`), layout-before-animation (hero frame statis dulu, masuk `gsap.from`, keluar `gsap.to`), data-attributes timing, kontrak timeline, transisi/caption/TTS/audio-reaktif, 9 palet, house-style |
| hyperframes-cli (150 baris) | `init/lint/inspect/preview/render/transcribe/tts/doctor/browser/info/upgrade/compositions/docs/benchmark`; template init: blank, warm-grain, play-mode, swiss-grid, vignelli, decision-tree, kinetic-type, product-promo, nyt-graph; preview default port 3002, URL studio `http://localhost:<port>/#project/<nama>` |
| hyperframes-registry (104 baris) | `hyperframes add <nama>`: blocks = sub-komposisi mandiri ke `compositions/<nama>.html` via `data-composition-src`; components = snippet ditempel ke `compositions/components/`; registry `https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry` |
| gsap (211 baris) | Referensi GSAP: to/from/fromTo/set, ease power1–4/back/bounce/circ/elastic/expo/sine, stagger, timeline + position parameter + labels, transform aliases, autoAlpha, quickTo, matchMedia; script `extract-audio-data.py` |
| website-to-hyperframes (124 baris) | Pipeline 7 langkah bergerbang: capture → DESIGN.md → SCRIPT → STORYBOARD → VO+timing → build compositions → validate & deliver (URL studio dulu, MP4 hanya bila diminta) |

## Parameter terukur (kontrak komposisi)

- Atribut clip [VERIFIED]: `id`, `data-start` (detik atau referensi clip),
  `data-duration`, `data-track-index` (clip setrack tak boleh tumpang
  tindih; tidak menentukan layer visual — pakai z-index), opsional
  `data-media-start`, `data-volume` 0–1. Komposisi: `data-composition-id`,
  `data-width/data-height` (1920×1080 atau 1080×1920), `data-composition-src`.
- Kontrak timeline [VERIFIED]: semua timeline `{paused:true}`, didaftarkan
  `window.__timelines["<id>"] = tl`, durasi dari `data-duration` bukan
  panjang timeline, konstruksi sinkron (tanpa async/setTimeout/Promise),
  deterministik (tanpa `Math.random`/`Date.now`, PRNG ber-seed mis.
  mulberry32), tanpa `repeat:-1` (hitung repeat eksak), hanya animasikan
  properti visual, video `muted playsinline` + `<audio>` terpisah.
- GSAP dimuat dari CDN persis contoh skill:
  `https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js` [VERIFIED].
- Contoh gerak [VERIFIED]: title `y:60,opacity:0,duration:0.6,ease:"power3.out"`
  di t=0; subtitle 0.5 dtk power3.out di 0.2; logo scale 0.8→1 0.4 dtk
  power2.out di 0.3; keluar power2.in 0.3–0.4 dtk. House-style: gerak
  0.3–0.6 dtk, ease bervariasi, headline 700–900 / body 300–400, headline
  ≥60px, body ≥20px (skala komposisi), satu hue aksen, kontras WCAG AA
  dicek `hyperframes validate`.
- Caption [VERIFIED references/captions.md]: transkrip JSON per kata
  `{text,start,end}`; grup 2–3 kata (energi tinggi) / 3–5 (percakapan) /
  4–6 (tenang), putus di batas kalimat/jeda ≥150 ms; landscape bawah
  80–120px tengah, portrait ±600–700px dari bawah; satu grup tampil;
  keluar `opacity:0,scale:0.95,duration:0.12,ease:"power2.in"` lalu hard
  kill `tl.set(...,{opacity:0,visibility:"hidden"},group.end)` + self-lint;
  tabel gaya: hype 72–96px scale-pop back.out(1.7) 0.1–0.2 dtk, corporate
  56–72px fade+slide power3.out 0.3 dtk, dst. Bahasa: jangan model `.en`
  kecuali audio memang Inggris (model `.en` menerjemahkan, bukan
  mentranskrip).
- Audio-reaktif [VERIFIED references/audio-reactive.md]: data pra-ekstrak
  `{fps:30,totalFrames,frames:[{bands:[0..1]}]}`, band 0=bass; sampling
  per frame via loop `tl.call(draw,[],f/fps)` — bukan satu tween; bass→
  scale pulse, treble→glow, amplitudo→opacity/y; teks hanya 3–6% variasi
  scale, non-teks 10–30%; DILARANG equalizer bars/spectrum/waveform/
  partikel generik/orb berdenyut — visual dari narasi, audio memberi
  timing+intensitas; tanpa Web Audio API/runtime analysis di komposisi
  asli (data pra-ekstrak agar deterministik & seekable).
- Render CLI [VERIFIED]: `--fps` 24/30/60 default 30, `--quality`
  draft/standard/high, `--format` mp4/webm (webm transparan), `--workers`
  1–8/auto, `--docker` byte-identical, `--gpu`, `--strict/--strict-all`.
- Palet warm-editorial [VERIFIED palettes/warm-editorial.md] antara lain
  `#F4F1DE #E07A5F #3D405B #81B29A #F2CC8F` — dipakai demo ini.

## Lisensi

- plugin.json: `Apache-2.0` [VERIFIED]; README menunjuk upstream
  `heygen-com/hyperframes` sebagai sumber kebenaran skill.
- GSAP: lisensi standar GSAP (gratis termasuk komersial sejak Webflow
  mengakuisisi; syarat di gsap.com) — tidak dibaca ulang dalam riset ini
  [LIKELY]. Demo memuat GSAP 3.14.2 dari jsDelivr persis contoh skill.
- Demo tidak menyalin logo/ikon HeyGen; hanya nama, perintah, kontrak,
  dan palet dengan atribusi.

## Yang tidak terverifikasi

- CLI `hyperframes` tidak dijalankan (tidak diinstal); perilaku
  lint/inspect/render dari teks skill saja.
- Isi registry blocks/components aktual tidak dibuka.
- UI studio preview asli tidak dibuka.

## Deviasi dari 1:1 + alasan

1. Audio: `senja.mp3` sintesis deterministik lokal (kick/hat/bass ber-seed
   20261215, 8,0 dtk, 96.907 byte) sebagai clip `<audio>` terpisah
   track 9; band pra-ekstrak dari grid beat yang sama (kick 120 bpm,
   hat offbeat). Bukan rekaman/TTS; di render asli framework memiliki
   playback media, di halaman statis transport preview menyinkronkannya
   (koreksi drift >0,18 dtk).
2. Skala panggung diperkecil responsif dari 1920×1080 (rasio & posisi
   relatif dipertahankan; `data-width/height` tetap 1920/1080).
3. CLI asli tidak dijalankan; panel lint+inspect mengukur DOM/timeline
   halaman ini sungguhan (atribut, overlap, hard-kill, overflow 6
   timestamp, kontras WCAG) dan dinyatakan begitu. MP4 contoh dirender
   lokal dari komposisi yang sama (lihat Video contoh).
4. Konten komposisi buatan sendiri (promo warung kopi, Bahasa Indonesia)
   mengikuti house-style + palet warm-editorial, bukan contoh resmi.

## Atribusi

HyperFrames oleh HeyGen — https://hyperframes.heygen.com — sumber plugin:
https://github.com/openai/plugins/tree/main/plugins/hyperframes —
upstream: https://github.com/heygen-com/hyperframes

## Video contoh

`demos/hyperframes/example.mp4` — **8,0 dtk penuh** (sebelumnya 6,0 dtk
terpotong tanpa audio), H.264 960×540@30, 240 frame (239 unik), AAC dari
`senja.mp3`, 516.090 byte, SHA256 `32bf4c4d…d7b347c`. Dirender lokal
2026-12-16: 240 frame embed `?t=<frame/30>&embed=1` di-seek deterministik
via CDP Chromium headless + `syncUI()` (band per frame), encode FFmpeg
libx264 CRF 20 yuv420p faststart. Diverifikasi ffprobe (video+audio,
8,000 dtk) + ekstrak frame 3,1/7,6 dtk cocok frame embed.

## Audit 1:1 (2026-12-15)
Caption diperbaiki (pill gelap + teks krem/emas; sebelumnya kata non-aktif
#3d405b tenggelam di bukit #3d405b) dan `example.mp4` dirender ulang dari
demo hidup: 180 frame embed `?t=<frame/30>&embed=1` 960×540@30, 6,0 dtk,
237.859 byte. Detail: `docs/audit-1-1/hyperframes.md`.

## Gelombang 1 video (2026-12-16) — bangun ulang

Sumber dibuka ulang: clone sparse `openai/plugins` `plugins/hyperframes`
HEAD `b81fd9e` (plugin.json v0.1.2 HeyGen Apache-2.0 brandColor `#0a0a0a`,
README, SKILL.md 364 baris, house-style, palettes/warm-editorial,
references/captions.md, references/audio-reactive.md, hyperframes-cli)
[VERIFIED]; situs hyperframes.heygen.com dibaca via crawl teks 2026-12-16
("Make videos with your AI agent", Node 22.19+ — upstream kini juga
Studio app, entri ini tetap plugin Codex v0.1.2). Screenshot langsung
situs/GitHub dari Chromium headless VM GAGAL `ERR_TUNNEL_CONNECTION_FAILED`
(proxy egress) — bukti sumber berupa kartu berlabel
`sumber-kartu-bukti.png`, bukan tangkapan UI. Bukti:
`docs/screenshots/video-gelombang1/hyperframes/` (sebelum desktop/mobile/
frame, sesudah desktop/mobile/lanes-lint, frame 0,3/1,2/3,1/6,5/7,6 dtk,
frame video 3,1/7,6 dtk, lembar banding).

**Vonis slop demo lama: visual BUKAN slop** (palet warm-editorial resmi,
ghost text, serif+sans, layout hero-frame benar), **tapi kontrak setengah
palsu**: (1) tombol lint mencetak ✓ hardcoded untuk caption/deterministik;
(2) snippet `<audio>` fiktif tidak ada di DOM dan track-nya (4) tumpang
tindih title; bunyi WebAudio memakai `Math.random` padahal halaman
mengklaim deterministik; (3) caption `left:50%+translateX(-50%)` persis
pola yang dilarang captions.md, grup 4 kata memotong frasa
("ribu, buka sampai jam"), caption mati 6,38–8,0 dtk; (4) exit tidak
tuntas (cup/kicker/sun/hills tetap opacity 1 di 7,95 dtk, tag 0,42) dan
clip berakhir 7,7 dtk tidak koheren; (5) entrance pertama t=0 dan pola
y+opacity diulang (guardrails: offset 0,1–0,3, ≥3 ease, jangan ulang);
(6) elemen reaktif berebut properti dengan entrance (cup y, title scale);
(7) jarak gerak px mentah tidak diskala panggung; (8) MP4 hanya 6/8 dtk
tanpa audio.

**Perbaikan**: 10 clip (ghost/sun/hills/kicker/title/sub/tag/cup/caption/
audio) semua berakhir tepat 8,00 dtk, track 0–9 tanpa overlap, z-index
eksplisit; lane Studio dibaca dari DOM + playhead + klik-seek; caption
kontainer full-width, grup 4/5/5 kata putus di kalimat, gaya storytelling
serif italic 53px skala komposisi slow-fade power2.out 0,45 dtk, kata
aktif emas+textShadow di kata saja, hard-kill + self-lint SEBELUM
registrasi `__timelines`; entrance offset 0,15–0,75 dtk dengan ease
sine/expo/power2/power3/power4, parameter contoh skill dipertahankan
(title y:60 0,6 power3.out, sub y:40 0,5, tag scale 0,8 0,4 power2.out)
diskala lebar panggung; reaktif di elemen anak terpisah (sun-core 18%,
title-inner 3%, steam/hills/cup-inner); exit final semua elemen tuntas;
audio clip asli `senja.mp3`; lint+inspect terukur penuh (kontras judul
8,87 / sub 7,24 / kicker 4,55 / caption 12,77 / tag 6,63 :1).

**Uji terukur** (CDP Chromium headless): overflow desktop 1280×900 = 0,
mobile 390×844 = 0 (elemen melebar 0); GSAP 3.14.2, timeline terdaftar
paused durasi 8,00 dtk, 297 tween/call, repeat:-1 tidak ada; frame
0/0,3/0,6/1,2/2,6/4,5/6,5/7,6/7,95 dtk diukur transform+opacity+caption
terlihat (satu grup tiap saat, exit tuntas di 7,95); play nyata 1,2 dtk
audio ikut (drift terkoreksi 0,35→0,08 dtk), pause menghentikan keduanya;
validator repo 0 error (16 peringatan lama entri lain). `screenshot.png`
diregenerasi 1200×800.

**Saran fidelitas**: label katalog tetap **"1:1 dengan deviasi tercatat"**
— pengertian 1:1 = kontrak komposisi/clip/timeline/caption/audio-reaktif
persis skill, bukan replika visual situs HeyGen (konten orisinal memang
cara skill dipakai). Naik kelas hanya bila CLI asli dijalankan
(init/lint/inspect/render di mesin ber-Node ≥22+FFmpeg+Chrome) dan UI
studio preview dibandingkan dari tangkapan sumber asli.
