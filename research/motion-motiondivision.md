# Deep Dive — Motion (motiondivision)

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** — library
asli dipakai via CDN ESM; demo memakai API JavaScript vanilla (`animate`, `inView`,
`scroll`), bukan komponen React `motion/react`, dan belum dibandingkan screenshot
sumber.

## Sumber yang benar-benar dibuka [VERIFIED]

- https://github.com/motiondivision/motion — clone dangkal sparse ke `/tmp/dd-motion`
  (clone penuh gagal: `/tmp` tmpfs 512MB penuh oleh pekerjaan lain; sparse
  `packages/motion-dom` + `packages/framer-motion`), HEAD `9d1c2fb` (2026-12-14).
  Dibaca: `README.md`, `package.json` root, `packages/framer-motion/package.json`.
- Docs resmi via pencarian: motion.dev/docs/animate dan motion.dev/docs/spring
  (parameter spring + default) [VERIFIED dari cuplikan docs].
- CDN dicek 2026-12-15: `cdn.jsdelivr.net/npm/motion@12/+esm` → membungkus
  `framer-motion@12.43.0/dom/+esm` dengan ekspor persis `animate, animateMini,
  createScopedAnimate, delay, distance, distance2D, inView, scroll, scrollInfo`
  [VERIFIED dari isi bundle CDN].

## Bahan persis

| Bahan | Versi | Peran | Bukti |
|---|---|---|---|
| Repo motiondivision/motion (monorepo) | HEAD 9d1c2fb | Sumber | clone sparse |
| Paket `framer-motion` di repo | 15.0.2 | Inti React+DOM, deps motion-dom 15.0.2, motion-utils 15.0.0 | package.json |
| Paket npm `motion` terbit | 12.43.0 (resolusi `motion@12`) | Yang benar-benar dimuat demo via CDN ESM | header bundle jsDelivr |
| `motion-v` | — | Paket Vue terpisah | README |
| Motion+ | berbayar | Contoh/API premium (mis. animateView alpha) | README — tidak dipakai |

Catatan versi: repo main sudah 15.0.2 sedangkan npm `motion@12` terbit 12.43.0;
demo memaku `motion@12.43.0` agar reproduksibel [VERIFIED keduanya, selisih dicatat].

API dari README [VERIFIED]: React `import { motion } from "motion/react"`,
JS `import { animate } from "motion"; animate("#box", { x: 100 })`,
Vue `import { motion } from "motion-v"`. Hybrid engine JS + API native browser,
gestur, spring, layout transition, scroll-linked, timeline.

## Parameter terukur [VERIFIED dari motion.dev/docs/animate + /spring]

- Spring fisik: `stiffness` default 100, `damping` default 10, `mass` default 1,
  `velocity` default kecepatan nilai saat ini, `restSpeed` 0.1, `restDelta` 0.01.
- Spring berbasis durasi: `duration` default 0.3s (0.8s bila banyak keyframe),
  `bounce` default 0.25, rentang -1..1 (0 = critically damped tanpa overshoot,
  negatif = overdamped). `bounce`/`duration` diabaikan bila stiffness/damping/mass
  diset.
- Contoh docs: `animate(".box", {rotate:90}, {type:"spring", stiffness:100,
  damping:10, mass:1})`, `repeat: Infinity`, `repeatDelay: 0.4`.
- `spring()` generator: keyframes wajib dua angka; durasi visual default 800ms.
- Transisi React: `type` default dinamis (spring untuk transform, tween untuk
  opacity [LIKELY]), `bounceStiffness` 500, `bounceDamping` 10 [VERIFIED cuplikan].
- Ekspor vanilla persis: `animate, inView, scroll, scrollInfo, delay, distance,
  distance2D, animateMini, createScopedAnimate` [VERIFIED bundle]. Tidak ada ekspor
  `stagger` di entry DOM; stagger vanilla dilakukan lewat `delay` per elemen
  [VERIFIED dari daftar ekspor].

## Lisensi

MIT [VERIFIED README + package.json]. Motion+ berbayar dan contohnya tidak disalin.
Demo memuat dari CDN, atribusi Matt Perry / motiondivision.

## Yang tidak terverifikasi

- Isi `packages/motion-dom` tidak dibaca mendalam (sparse clone, fokus API publik).
- Perilaku layout/AnimatePresence React tidak didemokan (butuh React); diklaim hanya
  dari README [LIKELY untuk detailnya].
- Warna merek Motion (biru `#0368FF`, ungu `#8D30FF`, pink `#FF2B6E` dari badge
  README) [VERIFIED sebagai warna badge, LIKELY sebagai palet merek] — dipakai
  sebagai aksen demo.

## Deviasi dari 1:1 + alasan

1. Demo vanilla JS, bukan React: `motion/react` butuh React+JSX build; API `animate`
   adalah jalur JS resmi yang sama-sama didokumentasikan README.
2. Drag diimplementasikan pointer events + `animate` spring saat lepas (gestur drag
   bawaan adalah fitur komponen React); velocity lepas diteruskan ke spring sesuai
   perilaku yang didokumentasikan.
3. Versi demo 12.43.0 (npm terbit) vs repo 15.0.2 — dicatat di atas.
4. Bila CDN ESM gagal (offline/headless tanpa jaringan), demo menampilkan fallback
   dan konten tetap terbaca.

## Fidelitas

1:1 dengan deviasi tercatat: spring yang terasa adalah solver Motion asli dengan
parameter persis docs (default 100/10/1 dan preset yang dilabeli), termasuk
interupsi dan velocity dari gestur.

Catatan verifikasi 2026-12-15: CDN ESM HTTP 200 via curl [VERIFIED], tetapi Chromium headless di VM ini tidak bisa autentikasi proxy egress sehingga import gagal headless dan fallback tampil; logika demo diverifikasi dengan mirror bundle CDN yang sama (motion-dom/motion-utils) di /tmp — spring/inView/scroll terpasang tanpa error [VERIFIED].

## Audit 1:1 2026-12-15

Repo dibuka ulang: HEAD tetap `9d1c2fb`, MIT. Homepage motion.dev:
contoh spring `useSpring` 200/18/1 — ditambah sebagai preset
berlabel sumber di demo. Cacat lama: screenshot demo menampilkan
banner fallback karena diambil lewat `file://` (modul ES lokal
terblokir); velocity lepas drag digabung `Math.hypot` sehingga
arah hilang — kini per sumbu x/y/rotate. Reduced-motion kini juga
mematikan animasi inView. Screenshot audit diambil lewat HTTP
lokal agar vendor benar-benar termuat.

## Gelombang 1 anti-slop 2026-12-16

Vonis demo lama: spring/gestur drag/inView/scroll sudah nyata dari vendor
Motion 12.43.0 yang sama, tetapi (a) layout transition yang diklaim katalog
tidak didemokan sama sekali, (b) kurva spring tanpa metrik numerik dan di
screenshot lama kurvanya nyaris kosong, (c) velocity lepas tidak ditampilkan,
(d) kicker tiket wrap dua baris, outline posisi asal tertutup tiket.

Demo dibangun ulang (vendor tidak disentuh) [VERIFIED headless Chromium
lokal via HTTP, 0 error halaman]:

- Metrik spring terukur dari `animate` objek 0→100 yang sama: default docs
  100/10/1 puncak 115.7, overshoot 15.7%, masuk pita ±1 setelah 0.87 dtk;
  Bouncy 400/15 puncak 126.8, overshoot 26.8%, 0.59 dtk. Mode kedua spring
  durasi+bounce docs: duration 0.80/bounce 0.25 puncak 102.8, overshoot
  2.8%, 0.57 dtk.
- Layout: FLIP eksplisit (First/Last/Invert diukur `getBoundingClientRect`,
  diputar ke nol oleh spring aktif) untuk acak urutan, grid↔list, dan kartu
  melebar; delta per kartu ditampilkan, mis. acak urutan Δ sampai (724,0) px.
  Interupsi di tengah animasi mulai dari rect visual terakhir.
- Gestur: drag tiket menampilkan velocity tangan/lepas per sumbu (uji:
  lepas vx 118, vy 47 px/s diteruskan ke spring); pad hover/tap meniru
  `whileHover` 1.03 / `whileTap` 0.97 spring 300/24.
- Scroll-linked: jarum 0→360° + persen dari callback `scroll()` yang sama
  dengan progress bar (uji 83.7%/301°, akhir 100%/360°); inView empat baris
  opacity akhir 1 semua. Mobile 390px overflow nol.
- `example.mp4` lokal 1100×820, 24fps, 13.75 dtk: drag+spring pulang,
  preset Bouncy, acak urutan, grid→list, scroll. Direkam frame-stepping jam
  virtual 1/24 dtk di harness uji (headless mentok ~5fps screencast), solver
  Motion-nya tetap yang asli; metrik plot di harness itu tidak dipakai.
- Screenshot banding: `docs/screenshots/motion-gelombang1/motion-motiondivision/`
  (lama-desktop, baru-desktop, baru-layout-bergerak, baru-bawah, baru-mobile);
  `demos/motion-motiondivision/screenshot.png` diperbarui ke baru-desktop.

Deviasi tambahan: layout bukan prop React `layout`/`layoutId` dan tidak ada
`AnimatePresence`/exit (entry DOM vanilla tidak mengekspornya); yang
didemokan teknik FLIP yang sama secara eksplisit dan dilabeli begitu di
halaman. Hover/tap juga tiruan vanilla dari `whileHover`/`whileTap`, bukan
komponen React. Fidelitas tetap **1:1 dengan deviasi tercatat**.
