# Dossier: clone-website

Tanggal riset: 2026-12-15, demo dibangun ulang gelombang 4 web-ui
2026-12-16. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/clone-website —
  dibuka 2026-12-15 (clone dangkal, HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f`)
  dan di-fetch ulang 2026-12-16 dari raw GitHub
  `skills/clone-website/SKILL.md` (4.248 kata, 30.312 byte, SHA256
  `65305b74…e3c06`) [VERIFIED]. Isi dibaca penuh untuk gelombang 4.
- Struktur SKILL.md sumber (judul bagian): Clone Website; Scope Defaults;
  Pre-Flight; Guiding Principles (9 prinsip); Phase 1: Reconnaissance
  (screenshots 1440/390, global extraction, mandatory interaction sweep
  scroll/klik/hover/responsif 1440/768/390, page topology); Phase 2:
  Foundation Build; Phase 3: Component Specification & Dispatch (extract →
  spec file → dispatch builder worktree → merge); Phase 4: Page Assembly;
  Phase 5: Visual QA Diff; Pre-Dispatch Checklist (10 butir); What NOT to
  Do; Completion.
- Berkas di folder sumber (1): `SKILL.md`. Tidak ada skrip/aset pendukung.

## Parameter kunci skill [VERIFIED dari SKILL.md asli]

| Parameter | Nilai sumber |
|---|---|
| Fidelitas default | pixel-perfect; tanpa kustomisasi |
| Di luar cakupan | backend nyata, autentikasi, real-time, SEO, audit aksesibilitas |
| Screenshot recon | full-page desktop 1440px + mobile 390px |
| Sapuan responsif | 1440 / 768 / 390 |
| Budget kompleksitas | prompt builder > ~150 baris spec = pecah seksi |
| Spec | wajib per komponen sebelum dispatch, isi inline ke builder |
| Verifikasi builder | `npx tsc --noEmit`; merge: `npm run build` |
| Stack asumsi | Next.js + shadcn/ui + Tailwind v4, browser MCP wajib |
| Artefak | `docs/research/PAGE_TOPOLOGY.md`, `BEHAVIORS.md`, `components/<nama>.spec.md`, `docs/design-references/` |

## Ringkasan isi (orisinal, bukan salinan)

Reverse-engineer dan mengkloning situs per seksi: ekstrak aset, CSS, dan
konten, tulis spec per komponen, lalu dispatch builder paralel di worktree.
Bukan dua fase inspect-lalu-build: foreman berjalan mengelilingi lokasi,
menulis spec tiap seksi, dan menyerahkannya ke builder spesialis selagi
ekstraksi seksi berikutnya jalan. Prinsipnya kelengkapan mengalahkan
kecepatan, tugas kecil hasilnya presisi, ekstrak tampilan DAN perilaku,
identifikasi model interaksi sebelum membangun (scroll dulu, jangan klik
dulu), ekstrak semua state bukan hanya default, spec adalah sumber
kebenaran, dan build harus selalu ter-compile.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED] — entri
ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `clone-website` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills). Karena lisensi tidak eksplisit,
entri perpustakaan ini berupa ringkasan orisinal berbahasa Indonesia + demo
implementasi sendiri; tidak ada teks panjang, kode, atau aset sumber yang
disalin ke repo publik ini.

## Demo gelombang 4 (`demos/clone-website/index.html`)

Demo satu berkas yang mewujudkan workflow skill secara nyata di browser,
bukan visualisasi statis:

- **Target mock orisinal** (3 preset: kopi-senja.contoh editorial serif,
  nebula-console.contoh SaaS gelap, arsip-kota.contoh mono-brutalist)
  dirender di iframe: nav sticky menyusut saat scroll, hero berlapis
  (gradient + SVG inline + kartu mock overlay), tab 3 state, kartu hover,
  CTA, footer — 6 seksi, 88 node DOM.
- **Pre-flight**: input URL divalidasi; URL kustom valid ditolak jujur
  (CORS + hak aset), URL invalid diminta diperbaiki — sesuai perilaku
  skill. Scope defaults ditampilkan persis.
- **Recon nyata**: topologi + model interaksi diinferensi dari DOM
  (sticky→scroll-driven, `[role=tab]`→klik-driven, kartu→hover-driven),
  token warna/font/radius dari `getComputedStyle()` seluruh halaman,
  aturan `:hover` dan breakpoint dibaca dari stylesheet target, trigger
  scroll nav dibaca dari handler target (`scrollY > 50px`), state A/B nav
  ditangkap sebagai diff properti.
- **Sapuan interaksi wajib** yang benar-benar dijalankan ke target: scroll
  sweep, klik tiap tab (3/3 state), hover sweep, responsif 768/390/1440
  dengan tinggi seksi terukur per viewport.
- **Spec per komponen** digenerate mengikuti struktur spec skill
  (overview, DOM, computed styles persis, states & behaviors, konten per
  state, aset, teks verbatim, responsif) dengan meter budget ~150 baris;
  spec terpanjang terukur 129 baris.
- **Checklist pra-dispatch 10 butir** skill; tiap kotak hanya tercentang
  oleh bukti ekstraksi/sapuan/pengukuran, dan tombol dispatch builder
  terkunci sampai 10/10.
- **Builder per seksi** (worktree/<seksi>) menyusun clone dari nilai hasil
  ekstraksi — computed style diserialisasi per elemen, perilaku tab dan
  nav-scroll dibangun ulang dari state/trigger terekstrak, aturan hover
  hasil ekstraksi disuntikkan. Ganti viewport 1440/768/390 membangun ulang
  clone pada lebar itu agar diff jujur.
- **Perbandingan before-after**: mode geser wipe (default, divider +
  label TARGET/CLONE, scroll tersinkron) dan berdampingan.
- **QA diff terhitung**: 7 elemen kunci × 8 properti computed style
  dibandingkan target vs clone + uji perilaku tab dan nav-scroll clone.

Bukti terukur 2026-12-16 (Chromium headless shell, `#qa` menjalankan
seluruh pipeline): QA **100% (56/56 properti identik)** di 1440px untuk
ketiga preset dan di 390px untuk preset kopi; perilaku tab clone ✓ panel
berganti; nav clone paddingTop 10px = state B target. Skor sempat
berfluktuasi 96–100% karena transisi tertangkap di tengah jalan;
pengukuran kini membekukan transisi agar membaca state akhir, stabil
100% pada 3 run berurutan.

Screenshot: `docs/screenshots/web-ui-gelombang4/clone-desktop-1440.png`,
`clone-mobile-390.png` (QA @390), `clone-nebula-1440.png`,
`clone-full-1440.png`, `clone-mobile-full-390.png` — semua dilihat;
cacat yang ditemukan dan diperbaiki dari screenshot: latar clone salah
warna, gradient hero hilang, footer clone hilang, underline tombol clone,
label wipe menimpa logo, frame 1440 tak terbaca di mobile (default
viewport kini mengikuti lebar perangkat).

## Deviasi dari 1:1 + alasan

1. Demo tidak mengkloning situs nyata; target adalah mock orisinal lokal.
   Ekstraksi lintas origin terhalang CORS dan aset/konten situs nyata
   adalah hak pemiliknya. URL kustom divalidasi lalu ditolak terbuka.
2. Stack skill (Next.js + shadcn/ui + Tailwind v4, browser MCP, worktree
   git, `npx tsc --noEmit`, `npm run build`) diganti padanan
   dalam-browser: iframe + DOM sebagai browser automation, builder per
   seksi yang menyerialisasi computed style, verifikasi render + diff.
   Label "tsc bersih" pada kartu builder adalah padanan yang dinyatakan,
   bukan typecheck sungguhan.
3. Clone dibangun dari serialisasi computed style pada viewport aktif,
   bukan dari komponen React hasil tulisan builder; breakpoint diterapkan
   dengan membangun ulang clone per viewport, bukan media query di clone.
4. Teks SKILL.md sumber diringkas orisinal berbahasa Indonesia, bukan
   verbatim, kecuali istilah teknis, nama artefak, dan angka parameter
   yang memang harus persis. Struktur spec mengikuti judul bagian sumber.

## Yang tidak terverifikasi

- Perilaku skill pada situs nyata kompleks (smooth-scroll library, video,
  canvas, state server-generated) tidak dijalankan; demo hanya membuktikan
  pipeline pada target mock dengan perilaku scroll/klik/hover/responsif.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada (tidak ada LICENSE).

## Status fidelitas

**1:1 dengan deviasi tercatat** — alur 5 fase, scope defaults, parameter
(1440/768/390, budget ~150 baris, checklist 10 butir), artefak, dan
prinsip skill direplikasi dan dijalankan nyata pada target mock;
runtime/stack sumber diganti padanan dalam-browser yang dinyatakan
terbuka di demo dan dossier ini.
