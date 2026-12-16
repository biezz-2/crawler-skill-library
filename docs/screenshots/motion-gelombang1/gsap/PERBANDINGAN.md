# Bukti banding motion gelombang 1 — gsap (2026-12-16)

## Sumber yang benar-benar dipakai

- `research/gsap.md` + `skills/gsap/SKILL.md` (riset/audit 2026-12-15): repo
  greensock/GSAP HEAD `5e6c35f`, versi 3.15.1, default `duration:0.5` +
  `ease:"power1.out"`, lisensi Standard "no charge" [VERIFIED dari riset lama].
- Vendor lokal yang sudah ada di repo dipakai apa adanya, tidak diunduh ulang:
  `demos/gsap/vendor/{gsap,ScrollTrigger,MotionPathPlugin}.min.js`, header versi
  3.15.1 utuh, sha256 `3d1bea37…` / `b5bb3606…` / `695284c7…` [VERIFIED hari ini].
- Permukaan gsap.com: fetch langsung gagal (browser-service error, tidak diulang).
  Token diambil dari ekstraktor pihak ketiga hasil pencarian web hari ini
  (sitepeel.dev, emblematic.dev, designmd.me; ekstraksi 2026-11-05 s.d. 2026-11-12):
  latar `#0e100f` (`--color-just-black`), teks `#fffce1` (`--color-surface-white`),
  aksen `#0ae448` (`--color-shockingly-green`), oranye `#ff8709`, pink `#fec5fb`,
  muted `#7c7c6f`, outline `#42433d`, font Mori, tombol pill, nav
  Tools/Showcase/Community/Learn/Docs/Demos + "Get GSAP", hero "Animate Anything"
  [LIKELY — bukan pengukuran sendiri dari gsap.com].

## Vonis demo lama: mesin asli, permukaan template

`sebelum-desktop-1440x900.png`: GSAP-nya memang asli, tetapi halamannya kartu
templat generik (tiga kartu TIMELINE/STAGGER/SCRUB, hijau lama `#88ce02` yang
bukan token gsap.com sekarang, font sistem tanpa skala display, balapan ease
10 lane, rute kurir, batang scroll). Tidak ada permukaan gsap.com sama sekali;
fidelitas lama "1:1 dengan deviasi tercatat" hanya benar untuk mesinnya.

## Demo baru

| Aspek | gsap.com / GSAP asli | Demo lama | Demo gelombang 1 |
|---|---|---|---|
| Permukaan | `#0e100f`/`#fffce1`/`#0ae448`, pill, display raksasa, nav + Get GSAP [LIKELY] | kartu gelap generik, `#88ce02` | token + nav + pill sama, headline "Animate Anything" clamp s.d. 196px |
| Timeline | label + position parameter, scrub/reverse/timeScale | slider progress saja | editor timeline: klip dibaca dari `tl.getChildren()` (start/end asli), ruler detik, playhead, tombol label, transport + timeScale 0.25–2× |
| Ease | keluarga power/back/elastic/bounce/expo/sine/circ/steps | balapan 10 lane | lab ease: kurva disampel `gsap.parseEase()` 121 titik, bola vs ghost linear, nilai t=0.25/0.5/0.75 + maks terukur |
| ScrollTrigger | scrub/pin/markers | batang sticky | panel lengket scrub:1, huruf stagger + bentuk parallax/rotate, progress %, toggle `markers` asli |
| MotionPath | align + alignOrigin | rute kurir terpisah | dot mengikuti squiggle hero di dalam timeline utama, sinkron draw `strokeDashoffset` |

## Verifikasi gerak/frame [VERIFIED, Chromium headless CDP]

- `gsap.version` terbaca `3.15.1`; timeline total 2.57 dtk, label
  masuk 0 / bentuk 0.78 / path 1.42 / akhir 2.57; span klip terukur
  (chars 0–1.34, star 0.78–1.48, circle 0.90–1.95, dot 1.42–2.57, dst.).
- Frame progress 0 / 0.35 / 0.55 / 0.7 / 1.0 dilihat sebagai gambar: huruf
  naik dari mask, bentuk masuk berurutan, dot + squiggle baru muncul di label
  path, keadaan akhir utuh. Cacat yang ditemukan & diperbaiki sebelum final:
  squiggle menimpa CTA, dot/path bocor sebelum label, tick ruler 3.0s bocor
  keluar editor, readout scrub overflow mobile, bentuk ScrollTrigger membesar
  karena `clearProps:"all"` menghapus inline width.
- Ease `back.out(1.7)` terukur: t=0.25→0.817, t=0.5→1.087, t=0.75→1.064,
  maks 1.100 (overshoot nyata, cocok perilaku library).
- ScrollTrigger: scroll ke tengah zona → progress 69–77% terbaca, bentuk
  berpindah/berputar; toggle markers memunculkan 2 elemen marker GSAP.
- Overflow horizontal: desktop 1440 dan mobile 390 sama-sama nol
  (`scrollWidth == clientWidth`); error konsol nol.
- `demos/gsap/example.mp4`: 1280×720, 30 fps, 105 frame, 3.5 dtk, H.264,
  194.269 byte, sha256 `88694f56…` — frame di-step dari timeline asli
  (`seek(progress)` per frame + hold akhir), bukan rekaman layar bebas.
  Contact sheet: `sesudah-contact-sheet-mp4.jpg`.

## Deviasi jujur

1. Bukan replika halaman gsap.com: adegan orisinal berbahasa Indonesia yang
   mengikuti token/nav/hero gsap.com sejauh bukti ekstraktor pihak ketiga
   [LIKELY]; gsap.com sendiri gagal di-fetch hari ini, jadi tidak ada
   perbandingan pixel-per-pixel dengan sumber.
2. Font Mori (proprietary) diganti stack sistem grotesque; skala/tracking
   display mengikuti token terukur, bentuk huruf tidak identik.
3. SplitText/DrawSVG tidak divendor: huruf dipecah manual, draw squiggle
   manual `strokeDashoffset`. Yang divendor hanya core + ScrollTrigger +
   MotionPathPlugin 3.15.1 (lisensi Standard "no charge", `vendor/NOTICE.md`).
4. Logo tidak disalin; wordmark teks "GSAP®" + strip penanda demo di atas.
