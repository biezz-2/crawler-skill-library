# Dossier: react-bits

Tanggal riset: 2026-12-15, dibangun ulang 2026-12-16. Status fidelitas:
**1:1 dengan deviasi tercatat** (komposisi hero+panel reactbits.dev kini
ditiru dari screenshot live 1440x900; komponen clean-room karena lisensi
melarang redistribusi komponennya). Bukti:
`docs/screenshots/webui-1-1/react-bits-source.png` vs
`react-bits-result.png`.

## Sumber yang benar-benar dibuka

- https://reactbits.dev/ — dibuka 2026-12-15: "React components for creative
  developers", kategori Text Animations / Animations / Components /
  Backgrounds / Micro Interactions, "install as source you own", varian
  JS/TS × CSS/Tailwind [VERIFIED].
- https://reactbits.dev/get-started/installation — dibuka 2026-12-15:
  `npx shadcn@latest add @react-bits/SplitText-TS-TW`, akhiran memilih
  varian JS/TS lalu CSS/TW; alternatif salin manual dari tab Code +
  pasang dependensi yang tercantum [VERIFIED].
- https://www.reactbits.dev/text-animations/blur-text — dibuka 2026-12-15:
  "Text starts blurred then crisply resolves for a soft-focus reveal
  effect", perintah `npx shadcn@latest add @react-bits/BlurText-TS-TW`;
  preview interaktif & tab source butuh JavaScript, tidak terbaca teksnya
  [VERIFIED sebagian].
- https://github.com/DavidHDev/react-bits — dibuka 2026-12-15: 215+
  komponen gratis (Text 33, Animations 38, Components 48, Micro 34,
  Backgrounds 63), empat varian per komponen, instalasi shadcn CLI /
  jsrepo (`npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW`),
  registry `https://reactbits.dev/r/{name}.json`, lisensi
  **MIT + Commons Clause**, dibuat David Haz; React Bits Pro produk
  berbayar terpisah [VERIFIED].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React (+ Next.js) | Komponen .tsx/.jsx yang terpasang sebagai source proyek | Situs + repo [VERIFIED] |
| Tailwind CSS atau CSS polos | Dua varian styling per komponen (TW/CSS) | Instalasi [VERIFIED] |
| shadcn CLI / jsrepo | Menyalin source komponen + dependensinya ke proyek | Instalasi + README [VERIFIED] |
| Motion | Dependensi BlurText | [LIKELY, belum terverifikasi ulang ke versi kini — ringkasan registry pihak ketiga] |
| OGL | WebGL ringan di balik Aurora | [LIKELY, belum terverifikasi ulang; snippet kini mengindikasikan mungkin WebGL mentah] |
| GSAP + @gsap/react | Dependensi keluarga SplitText/scroll | [LIKELY — ringkasan registry] |

## Komponen khas + parameter terukur

### Aurora (Backgrounds)
- Props: `colorStops`, `amplitude`, `blend`, `speed` (+ versi kini
  disebut `height`, `glow`, `layers`, `direction`, `mouseInteraction`
  — tirai hanyut mengikuti kursor, deskripsi resmi reactbits.dev
  2026-12-15 — `intro`, `opacity`, `lightMode`, `paused`) [LIKELY
  daftar props dari snippet registry; source resmi tidak disalin].
  Demo clean-room mewujudkan height/glow/direction/mouseInteraction/
  paused sebagai kontrol ukur.
- Default: colorStops `['#5227FF', '#7cff67', '#5227FF']`, amplitude 1.0,
  blend 0.5, speed 1.0 [LIKELY — konsisten di beberapa ringkasan registry;
  satu port menyebut stop tepi '#171D22', jadi warna tepi bisa berbeda antar
  versi]. Demo memakai default ungu–hijau–ungu di atas.
- Perilaku: tirai cahaya WebGL penuh-seksi di belakang konten; amplitude
  mengatur tinggi gelombang, blend kelembutan tepi, speed pengali waktu.

### BlurText (Text Animations)
- Props: `text`, `animateBy` ('words'|'letters', default 'words'),
  `direction` ('top'|'bottom', default 'top'), `delay` antar segmen (ms),
  `stepDuration` (detik per langkah), `threshold` IntersectionObserver
  (default 0.1), `animationFrom/animationTo` kustom [LIKELY].
- Keyframes bawaan: dari `{filter:'blur(10px)', opacity:0, y:-50}` (direction
  top) lewat `{filter:'blur(5px)', opacity:0.5, y:5}` ke
  `{filter:'blur(0px)', opacity:1, y:0}` [LIKELY].
- Nilai delay/stepDuration default berbeda antar versi yang terindeks
  (200ms/0.35s vs 50ms/0.06s) [VERIFIED bahwa sumber-sumbernya berbeda];
  demo memakai 200ms/0.35s dan mencatatnya sebagai pilihan, bukan kepastian.

## Lisensi per komponen

- Seluruh katalog gratis React Bits: MIT + Commons Clause [VERIFIED badge +
  README repo]. Boleh dipakai di produk pribadi/komersial; **tidak boleh
  menjual, mensublisensikan, atau mendistribusikan ulang komponennya
  sendiri**, termasuk sebagai port ke framework lain [LIKELY redaksi persis
  LICENSE.md tidak dibuka baris-per-baris].
- Konsekuensi untuk repo publik ini: source komponen React Bits tidak boleh
  disalin ke sini. Demo adalah implementasi clean-room dari perilaku +
  parameter terdokumentasi, dengan atribusi dan tautan ke sumber asli.
- React Bits Pro: berbayar, tidak dipakai, tidak ditiru isinya [VERIFIED
  keberadaannya dari repo].

## Deviasi dari 1:1 + alasan

1. Shader Aurora ditulis ulang (noise prosedural orisinal), bukan shader
   mereka; yang dipertahankan: colorStops/amplitude/blend/speed dan peran
   visual tirai cahaya. Alasan: Commons Clause + anti menyalin.
2. BlurText dianimasikan dengan Web Animations API, bukan Motion; keyframes,
   delay, dan stepDuration dipertahankan. Demo berjalan di React 18.3.1 asli
   via CDN (tanpa JSX/bundler) agar bahan React-nya nyata.
3. Kontrol slider/tombol adalah alat ukur demo, bukan bagian komponen asli.

## Yang tidak terverifikasi

- Default persis delay/stepDuration BlurText pada versi registry hari ini,
  daftar/default props Aurora kini, dan dependensi resmi kini
  (OGL/Motion) — semuanya menunggu tab Code resmi terbaca.
- Harga/isi React Bits Pro — tidak dikutip.

## Pembangunan ulang 2026-12-16 (web-ui 1:1)

- Sumber dibuka live + screenshot 1440x900: situs sudah redesign —
  hitam-putih restrained, nav `React Bits / Docs Tools Pro Sponsors`,
  pill GitHub 53.7K + tombol putih `Get React Bits Pro`, pill `New …`
  berotasi, H1 "Animated React components for memorable websites.",
  sub "237 free React components", panel editor radius 24 margin-x 82px
  (Hero.jsx + Terminal + Presets Ocean/Dune/Dusk/Silk/Aurora) di atas
  gradien oranye, section "What's inside" [VERIFIED screenshot].
- Token terukur dari piksel sumber: bg `#0b0b0c`, kartu editor
  `#171717`/isi `#0e0e0f`, tombol putih `#fafafa` h44 radius 12, tombol
  gelap `#1b1b1c`, panel top y≈569 di 1440x900.
- Nilai demo lama: **generik/AI-slop** — kicker monospace ungu, aksen
  ungu di semua kontrol, kartu template, Aurora jadi blob ungu datar,
  headline tertangkap blur di screenshot. Dibuang seluruhnya.
- Demo baru meniru komposisi itu; komponen khas clean-room: BlurText
  (judul hero, klik untuk putar ulang), Aurora WebGL di panel
  (preset/slider mengubah shader + kode Hero.jsx sekaligus, mengikuti
  kursor), CountUp 237, SpotlightCard + ShinyText, daftar kategori,
  tombol Copy terminal. Preset Aurora memakai colorStops terdokumentasi
  `['#5227FF','#7cff67','#5227FF']`; preset lain pilihan demo.
- Verifikasi: screenshot hasil 1440x900 + mobile 390 + tall; klik preset
  Aurora terbukti mengubah canvas jadi tirai ungu-hijau (SwiftShader —
  headless shell tanpa flag itu tidak punya WebGL dan jatuh ke fallback
  gradien CSS); CountUp mencapai 237; tanpa error DOM.
- Deviasi jujur: (1) panel sumber memamerkan GradientWaves, demo
  memamerkan Aurora (komponen khas terdokumentasi di dossier ini) dengan
  preset Dune oranye agar rasa visual panel sama; (2) font sistem, bukan
  font situs aslinya — H1 sedikit lebih lebar; (3) ikon GitHub diganti
  bintang teks, logo atom digambar sendiri; (4) tautan Tools/Pro/
  Sponsors menunjuk root reactbits.dev (path persisnya tidak diverifikasi);
  (5) BlurText demo memakai delay 110ms/kata (bukan 200ms) agar selesai
  sebelum screenshot; keyframes blur/y dipertahankan; (6) angka kategori
  33/38/63/48/34 dari riset 2026-12-15, total kini 237 menurut situs.
