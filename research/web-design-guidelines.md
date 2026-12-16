# Dossier: web-design-guidelines

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/web-design-guidelines — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/web-design-guidelines/SKILL.md`
  (176 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Web Interface Guidelines; How It Works; Guidelines Source; Usage.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Web Interface Guidelines (sumber eksternal dirujuk) | bahan/alat skill | inventaris clone [VERIFIED] |
| metadata author vercel v1.0.0 | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Meninjau kode UI terhadap kepatuhan Web Interface Guidelines Vercel: untuk permintaan review UI, cek aksesibilitas, audit desain, atau periksa situs terhadap praktik terbaik. [VERIFIED frontmatter: author vercel]

Alur inti: Tentukan berkas/pola yang ditinjau → Rujuk sumber Web Interface Guidelines → Cocokkan UI terhadap tiap aturan → Laporkan temuan yang bisa ditindaklanjuti.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin; metadata author: vercel (tanpa field license).

Atribusi: skill `web-design-guidelines` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/web-design-guidelines/index.html`)

Dibangun ulang 2026-12-16 (gelombang 7 anti-slop). Demo lama dinilai generik:
template stage gelap + 4 kartu teks + tombol "Putar urutan", pedoman eksternal
tidak diambil dan tidak ada audit apa pun yang benar-benar berjalan.
Sumber dibaca ulang 2026-12-16: SKILL.md (49 baris, metadata author vercel
v1.0.0, argument-hint `<file-or-pattern>`) memerintahkan fetch pedoman segar
dari `https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`,
lalu cek berkas terhadap semua aturan dan output terse `file:line`.
`command.md` itu juga dibaca penuh 2026-12-16: **104 aturan, 17 kategori**
(Accessibility 12, Focus States 5, Forms 11, Animation 8, Typography 6,
Content Handling 4, Images 3, Performance 8, Navigation & State 4,
Touch & Interaction 7, Safe Areas & Layout 3, Dark Mode & Theming 3,
Locale & i18n 4, Hydration Safety 3, Hover & Interactive States 2,
Content & Copy 7, Anti-patterns 14).

Demo baru satu berkas: auditor interaktif nyata. Spesimen UI pengaturan hidup
(form email/API key, checkbox, daftar berkas, empty state, log, gambar,
tombol simpan/hapus) dipindai **live dari DOM** oleh 33 cek terukur —
atribut (`aria-label`, `alt`, `loading`, `translate`), asosiasi label
(`input.labels.length`), handler (`typeof onpaste`), tagName, teks
(`…` vs tiga titik, kutip lengkung, numeral, tanggal vs `Intl.DateTimeFormat`
id-ID), computed style (`transition-property`, `min-width`/`text-overflow`,
`font-variant-numeric`, `text-wrap`, `touch-action`, `overscroll-behavior`,
`color-scheme`, `content-visibility`, custom property ring fokus), dan isi
stylesheet spesimen (`:hover`, `@media prefers-reduced-motion` benar-benar
ada/hilang di DOM). Toggle pelanggaran per aturan menyuntik pelanggaran ke
DOM spesimen; auditor menemukan sendiri buktinya, memberi garis merah pada
elemen pelanggar, dan mengeluarkan temuan persis format sumber
(`## Berkas.tsx` + `Berkas.tsx:42 - icon button missing aria-label` +
`✓ pass`), bisa diklik untuk menyorot elemen dan disalin sebagai laporan.
Vonis + skor live: bawaan 23/33 (70%, PERLU PERBAIKAN, 10 pelanggaran aktif),
Bersihkan Semua 33/33 LULUS BERSIH, Langgar Semua 0/33 GAGAL AUDIT —
ketiganya terverifikasi headless Chromium 2026-12-16. Panel cakupan
mencantumkan 17/17 kategori dengan jumlah aturan dan jumlah cek live;
Navigation & State, Safe Areas & Layout, Hydration Safety jujur ditandai
manual. Halaman demo menerapkan pedomannya sendiri (skip link, label,
focus-visible, aria-live, tabular-nums, balance/pretty, touch-action,
overscroll contain, tanpa `transition: all`, reduced-motion).
Screenshot `demos/web-design-guidelines/screenshot.png` (1200x800) +
`docs/screenshots/web-ui-gelombang7/web-design-guidelines/{desktop,mobile}.png`;
overflow-x terukur 0 di 390px (scrollWidth-innerWidth = -15 karena
scrollbar-gutter stable) dan 1200px, termasuk keadaan Langgar Semua.

## Deviasi dari 1:1 + alasan

1. 33 dari 104 aturan dicek terukur live dari DOM; 71 aturan sisanya tidak
   dijadikan cek interaktif (Navigation & State, Safe Areas & Layout, dan
   Hydration Safety seluruhnya manual; kategori lain sebagian). Panel
   cakupan demo mencantumkan hitungan persisnya per kategori.
2. Pedoman tidak di-fetch lewat jaringan saat halaman dibuka (demo luring);
   aturan dan format output dibekukan dari `command.md` yang dibaca
   2026-12-16. Skill aslinya memerintahkan fetch segar sebelum tiap review.
3. Berkas yang ditinjau adalah spesimen orisinal perpustakaan, bukan berkas
   pengguna; nama berkas/baris temuan (`Header.tsx:42` dst.) adalah pemetaan
   spesimen itu, meniru format `file:line` sumber.
4. Teks SKILL.md/`command.md` diringkas orisinal berbahasa Indonesia, bukan
   verbatim, kecuali nama aturan, contoh label ("Save API Key"/"Continue",
   "8 deployments"), dan format output yang memang harus persis
   (lisensi koleksi sumber tidak eksplisit).

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
