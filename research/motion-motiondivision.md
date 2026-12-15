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
