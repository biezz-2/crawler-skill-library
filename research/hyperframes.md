# Dossier: hyperframes

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(komposisi HTML+GSAP asli sesuai kontrak skill, timeline terdaftar di
`window.__timelines`, caption per kata + audio-reaktif dari data band
pra-ekstrak deterministik; audio bunyi prosedural WebAudio menggantikan
file audio + render MP4 tidak dilakukan; screenshot di luar cakupan).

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

1. Audio bunyi: komposisi asli memakai file `<audio>` + band pra-ekstrak.
   Demo membangkitkan bunyi prosedural WebAudio (kick/hat/bass synth)
   yang disinkronkan ke playhead timeline, sedangkan visual tetap digerakkan
   data band deterministik per frame sesuai kontrak (seeded, seekable).
   Alasan: tanpa file audio berlisensi; tugas meminta audio prosedural.
2. Skala panggung diperkecil responsif dari 1920×1080 (rasio & posisi
   relatif dipertahankan; `data-width/height` tetap 1920/1080).
3. Tidak merender MP4; panel CLI menampilkan perintah persis + hasil lint
   simulasi dari pemeriksaan DOM nyata (atribut/timeline terdaftar).
4. Konten komposisi buatan sendiri (promo warung kopi, Bahasa Indonesia)
   mengikuti house-style + palet warm-editorial, bukan contoh resmi.

## Atribusi

HyperFrames oleh HeyGen — https://hyperframes.heygen.com — sumber plugin:
https://github.com/openai/plugins/tree/main/plugins/hyperframes —
upstream: https://github.com/heygen-com/hyperframes

## Video contoh

`demos/hyperframes/example.mp4` — 6,0 dtk, H.264 960×540@30, 180 frame,
240.643 byte. GSAP 3.14.2 dari CDN jsDelivr terkonfirmasi tidak termuat di
Chromium headless offline (`typeof gsap === "undefined"`, banner error demo
muncul), jadi timeline tidak bisa diputar apa adanya. Pengganti yang sah:
DOM/CSS komposisi asli demo ditangkap via CDP (clip ke elemen komposisi
`kopi-senja`), dan transform per frame dihitung ulang dari parameter timeline
demo persis — title `y:60, 0,6 dtk, power3.out` di t=0, subtitle `y:40, 0,5
dtk` di 0,2, tag scale 0,8→1 `power2.out` di 0,3, kicker di 0,1, cup `y:70`
di 0,4, ghost `x:-70` linear 8 dtk, caption per kata scale-pop
`back.out(1.7)` + hard-kill di akhir grup, dan band audio deterministik
mulberry32 seed 20261215 (bass→skala matahari/judul, treble→uap kopi,
mid→bukit) — 6 dtk pertama dari timeline 8 dtk. Encode FFmpeg (libx264,
CRF 23, yuv420p, faststart) ke 960×540, tanpa audio. Catatan jujur: kata
caption non-aktif berwarna #3d405b di atas bukit gelap #3d405b sehingga
tenggelam — itu perilaku demo aslinya, bukan artefak render. Diverifikasi
ffprobe + ekstrak frame tengah tidak kosong.

## Audit 1:1 (2026-12-15)
Caption diperbaiki (pill gelap + teks krem/emas; sebelumnya kata non-aktif
#3d405b tenggelam di bukit #3d405b) dan `example.mp4` dirender ulang dari
demo hidup: 180 frame embed `?t=<frame/30>&embed=1` 960×540@30, 6,0 dtk,
237.859 byte. Detail: `docs/audit-1-1/hyperframes.md`.
