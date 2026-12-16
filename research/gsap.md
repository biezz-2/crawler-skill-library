# Deep Dive — GSAP (GreenSock Animation Platform)

Tanggal riset: 2026-12-15, demo dibangun ulang 2026-12-16 (motion gelombang 1).
Status fidelitas: **1:1 dengan deviasi tercatat** — mesin GSAP 3.15.1 asli
divendor lokal; permukaan mengikuti token gsap.com terukur pihak ketiga
[LIKELY], adegan orisinal, bukan replika/pixel-per-pixel gsap.com.

## Sumber yang benar-benar dibuka [VERIFIED]

- https://github.com/greensock/GSAP — clone dangkal ke `/tmp/dd-gsap`, HEAD `5e6c35f`
  (2026-11-03). Dibaca: `README.md`, `package.json`, daftar `dist/*.min.js`.
- CDN dicek HTTP 200 pada 2026-12-15: `cdn.jsdelivr.net/npm/gsap@3.15.1/dist/
  {gsap,ScrollTrigger,MotionPathPlugin,Flip}.min.js` [VERIFIED].
- Parameter ease default diverifikasi lewat pencarian docs/skill resmi GreenSock
  (duration default 0.5s, ease default `power1.out`) [VERIFIED via hasil pencarian
  tessl gsap-core dari greensock/gsap-skills].

## Bahan persis

| Bahan | Versi | Peran | Bukti |
|---|---|---|---|
| gsap core | 3.15.1 | Tween/timeline/ease/stagger | package.json `version` |
| ScrollTrigger | 3.15.1 (dist) | Animasi terikat scroll | dist/ScrollTrigger.min.js ada |
| MotionPathPlugin | 3.15.1 (dist) | Gerak mengikuti path SVG | dist/MotionPathPlugin.min.js ada |
| Flip, Draggable, SplitText, MorphSVG, DrawSVG, ScrambleText, TextPlugin, Observer, Physics2D, CustomEase/Bounce/Wiggle, EasePack, ScrollSmoother/To, Inertia, Pixi, Easel, CSSRule, GSDevTools, MotionPathHelper | 3.15.1 (dist) | Plugin resmi, semua gratis | daftar dist [VERIFIED] |
| Instalasi CDN resmi | `gsap@3.15/dist/gsap.min.js` | Jalur yang direkomendasikan README | README bagian CDN |
| NPM | `npm install gsap`, ESM `esm/index.js`, UMD `dist/` | Build produksi | package.json exports |

README: 100% gratis termasuk semua plugin dan penggunaan komersial sejak dukungan
Webflow; framework-agnostic; nol dependensi; plugin wajib `gsap.registerPlugin(...)`.

## Parameter terukur

- Tween: `duration` default 0.5 detik, `ease` default `power1.out` [VERIFIED].
- Keluarga ease bawaan: `power1`–`power4` (quad→quint, makin curam), `back`
  (overshoot, default `back.out(1.7)`), `elastic` (default `elastic.out(1,0.3)`),
  `bounce`, `circ`, `expo`, `sine`, `none` (linear); tiap keluarga punya
  `.in`/`.out`/`.inOut` [VERIFIED].
- Timeline: label + position parameter (`"-=0.3"`, `"<"`, label), `defaults`,
  scrub via `progress()`, `timeScale()`, `seek()`, `reverse()` [VERIFIED API inti].
- Stagger: angka detik antar target atau objek `{each, from, grid, axis}` [VERIFIED].
- ScrollTrigger: `trigger`, `start`/`end` (mis. `"top 80%"`), `scrub`, `pin`,
  `toggleActions` [LIKELY — API standar, tidak dibuka halaman docs-nya kali ini].
- MotionPath: `motionPath:{path, align, alignOrigin, autoRotate, start, end}`
  [LIKELY — API standar].
- `gsap.matchMedia()` untuk responsif + `prefers-reduced-motion` [VERIFIED README].
- Warna/font gsap.com tidak diekstrak dari repo; hijau `#88CE02` adalah warna merek
  GreenSock yang dikenal publik [LIKELY], dipakai sebagai aksen demo, bukan klaim
  token resmi.

## Lisensi

Standard "no charge" license (https://gsap.com/standard-license), bukan MIT
[VERIFIED package.json + README]. Demo memuat library dari CDN jsDelivr (tidak
menyalin berkas ke repo), dengan atribusi GreenSock/Webflow.

## Yang tidak terverifikasi

- Halaman docs gsap.com per plugin tidak dibuka satu-satu; detail ScrollTrigger/
  MotionPath ditandai [LIKELY] di atas.
- Ukuran bundle dan klaim "12 juta situs"/"20x jQuery" adalah klaim README, tidak
  diukur ulang [GUESS bila dijadikan fakta performa].

## Deviasi dari 1:1 + alasan

1. Adegan (headline, kartu harga, rute SVG, panel scroll) orisinal berbahasa Indonesia;
   yang 1:1 adalah mesinnya: GSAP 3.15.1 asli + plugin asli dari CDN.
2. SplitText tidak dipakai untuk memecah headline (manual per huruf) agar demo tetap
   jalan bila satu plugin gagal dimuat; dicatat sebagai deviasi kecil.
3. Bila CDN tidak terjangkau headless/offline, demo menampilkan pesan fallback dan
   konten tetap terbaca (keadaan akhir), bukan halaman kosong.

## Fidelitas

1:1 dengan deviasi tercatat: timing/ease/scrub yang terlihat adalah perilaku GSAP
asli (power1–4, back.out(1.7), elastic.out(1,0.3), bounce.out, expo.out, sine.inOut,
none) pada durasi sama 1 detik untuk perbandingan yang adil.

Catatan verifikasi 2026-12-15: CDN jsDelivr HTTP 200 via curl [VERIFIED], tetapi Chromium headless di VM ini tidak bisa autentikasi proxy egress sehingga CDN gagal dimuat headless dan fallback tampil; logika demo diverifikasi dengan salinan berkas CDN yang sama di /tmp (timeline berjalan, ease race bergerak, progress terbaca) [VERIFIED]. Di browser biasa tanpa proxy, CDN termuat normal [LIKELY].

## Audit 1:1 2026-12-15
Repo sumber di-crawl ulang: commit sama 5e6c35f, README sama (100% gratis,
CDN gsap@3.15, registerPlugin). Demo ternyata memvendor lokal 3 berkas
3.15.1 (bukan CDN seperti tertulis di atas): gsap.min.js sha256 3d1bea37…,
ScrollTrigger b5bb3606…, MotionPath 695284c7…; header versi 3.15.1 utuh.
Node: gsap.version=3.15.1, default duration 0.5, ease race terukur
(power3.out 0,5→0,9375; back.out(1.7) 0,5→1,0875 overshoot). Skill
diperbarui agar tidak lagi mengklaim CDN untuk demo. Visual gsap.com tidak
dibandingkan (screenshot sumber gagal proxy); adegan demo orisinal.


## Bangun ulang demo 2026-12-16 (motion gelombang 1)

Vonis lama: mesin asli, permukaan template — tiga kartu generik, hijau lama
`#88ce02`, balapan ease 10 lane; tidak ada permukaan gsap.com. Demo baru
`demos/gsap/index.html` mengikuti token gsap.com dari ekstraktor pihak ketiga
(sitepeel/emblematic/designmd, ekstraksi 2026-11-05 s.d. 2026-11-12) [LIKELY]:
latar `#0e100f` (`--color-just-black`), teks `#fffce1`
(`--color-surface-white`), aksen `#0ae448` (`--color-shockingly-green`),
oranye `#ff8709`, pink `#fec5fb`, muted `#7c7c6f`, outline `#42433d`, tombol
pill, nav Tools/Showcase/Community/Learn/Docs/Demos + "Get GSAP", hero
"Animate Anything". Fetch gsap.com langsung gagal hari ini (browser-service
error) dan tidak diulang, jadi token bukan pengukuran sendiri.

Isi demo: panggung kinetik satu timeline berlabel (masuk 0 / bentuk 0.78 /
path 1.42 / akhir 2.57 dtk) + editor timeline yang klipnya dibaca dari
`tl.getChildren()` (span terukur: chars 0–1.34, star 0.78–1.48, circle
0.90–1.95, ring 1.08–1.73, chip 1.33–1.88, draw/dot 1.42–2.57, ui
1.67–2.39), transport play/reverse/restart/timeScale/scrub + tombol label;
lab ease dengan kurva disampel `gsap.parseEase()` dan bola vs ghost linear
(`back.out(1.7)` terukur maks 1.100); ScrollTrigger scrub:1 panel lengket
dengan toggle `markers` asli; MotionPath dot mengikuti squiggle hero.
Vendor tidak berubah: core/ScrollTrigger/MotionPathPlugin 3.15.1 utuh,
sha256 `3d1bea37…`/`b5bb3606…`/`695284c7…`, lisensi Standard "no charge"
(`demos/gsap/vendor/NOTICE.md`) [VERIFIED].

Verifikasi Chromium headless (CDP): frame progress 0/0.35/0.55/0.7/1 dilihat,
scroll tengah zona progress 69–77%, markers memunculkan 2 elemen marker,
overflow desktop 1440 + mobile 390 nol, error konsol nol. Contoh video
`demos/gsap/example.mp4` 1280×720@30, 105 frame, 3.5 dtk, 194.269 byte,
sha256 `88694f56…`, di-step dari timeline asli. Bukti banding:
`docs/screenshots/motion-gelombang1/gsap/` (sebelum/sesudah desktop+mobile,
contact sheet MP4, PERBANDINGAN.md).

Deviasi tambahan gelombang 1: font Mori proprietary diganti stack sistem;
SplitText/DrawSVG tidak divendor (huruf manual, draw `strokeDashoffset`
manual); logo tidak disalin (wordmark teks + strip penanda demo); adegan
orisinal berbahasa Indonesia, bukan replika halaman gsap.com.
