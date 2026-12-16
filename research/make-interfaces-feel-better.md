# Dossier: make-interfaces-feel-better

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/make-interfaces-feel-better — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/make-interfaces-feel-better/SKILL.md`
  (1190 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Details that make interfaces feel better; Quick Reference; Core Principles; Common Mistakes; Review Output Format; Review Checklist; Reference Files.
- Berkas di folder sumber (5): `SKILL.md`, `animations.md`, `performance.md`, `surfaces.md`, `typography.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| animations.md, performance.md, surfaces.md, typography.md | bahan/alat skill | inventaris clone [VERIFIED] |
| Checklist review 16 prinsip | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Prinsip design engineering agar antarmuka terasa polished: radius konsentris, alignment optik, bayangan di atas border, animasi terinterupsi, stagger enter, exit halus, ikon kontekstual, font smoothing, angka tabular, dan 16 prinsip total dengan checklist review. [VERIFIED frontmatter + daftar prinsip sumber]

Alur inti: Audit permukaan: radius, bayangan, outline gambar → Periksa tipografi: smoothing, tabular, wrapping → Atur animasi: stagger, exit, interupsi → Cek hit area dan skala tekan → Laporkan review dengan format temuan.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `make-interfaces-feel-better` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/make-interfaces-feel-better/index.html`)

Dibangun ulang 2026-12-16 (gelombang anti-slop). Demo lama dinilai generik:
template stage gelap + 6 kartu teks dari 16 prinsip, dengan CSS template
tak terpakai — prinsipnya hanya *disebut*, tidak *diwujudkan*. Sumber asli
(SKILL.md di GitHub, dibaca ulang 2026-12-16) adalah skill teks tanpa
visual situs, jadi fidelitas diukur dari kelengkapan prinsip + nilai
parameter persisnya, bukan kemiripan pixel dengan halaman sumber.

Demo baru satu berkas: lab interaktif 8 spesimen yang mewujudkan 16/16
prinsip, dengan toggle Kasar/Polished untuk perbandingan langsung —
(01·03) radius konsentris 24=16+8 + bayangan berlapis vs border keras;
(02·16) segitiga play geometris vs optik +2px, hit area 40×40 dari visual
28px; (07·12) ikon play/pause cross-fade scale .25→1, blur 4px→0,
cubic-bezier(.2,0,0,1), tekan scale(.96) vs .90; (05·06) stagger masuk
~100ms, exit translateY(6px); (08·09·10) antialiased, timer tabular-nums
berjalan, text-wrap balance/pretty; (11) outline gambar 1px
rgba(0,0,0,.1)/rgba(255,255,255,.1) vs tint slate; (04) transisi yang bisa
diinterupsi di tengah jalan vs keyframe yang mengulang; (13·14·15) diff
kode initial={false}, transition-property spesifik, will-change hemat.
Halaman demo sendiri menerapkan prinsipnya (tanpa animasi load, tanpa
transition: all, hit area ≥40px). Screenshot
`demos/make-interfaces-feel-better/screenshot.png` (1200×800, mode
Polished) diambil dari demo lokal dengan Chromium headless; mode Kasar dan
tampilan mobile 390px juga dirender dan diperiksa visual saat pembangunan.

## Deviasi dari 1:1 + alasan

1. 16/16 prinsip terwujud, tetapi font smoothing (efek macOS) dan
   `initial={false}` (React/AnimatePresence) ditampilkan sebagai
   nilai/kode, bukan diverifikasi runtime di demo HTML ini.
2. Teks SKILL.md sumber diringkas orisinal berbahasa Indonesia, bukan
   verbatim, kecuali nama prinsip dan angka parameter yang memang harus
   persis (lisensi sumber tidak eksplisit).
3. Berkas pendukung sumber (animations/surfaces/typography/performance.md)
   tidak disalin ke perpustakaan; tautan sumber di atas adalah rujukan
   resminya. Format laporan review Before/After sumber tidak dijadikan
   spesimen tersendiri; toggle Kasar/Polished adalah padanan interaktifnya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
