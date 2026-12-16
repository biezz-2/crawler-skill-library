# Dossier: scrollbar-gutter

Tanggal riset: 2026-12-15; dibangun ulang gelombang 7 pada 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (parameter, pohon keputusan,
resep, guardrail, dan verifikasi wajib skill direplikasi dalam demo interaktif
orisinal; teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/scrollbar-gutter —
  dibaca ulang 2026-12-16 via halaman GitHub, HEAD repo
  `ea6d477e82ecfd65e6cf857b62cb47f3aca1e9de` [VERIFIED]. (Riset awal
  2026-12-15: clone dangkal HEAD `b5f7deb`.)
- Folder sumber berisi 1 berkas: `SKILL.md`. Root repo hanya `skills/`,
  `.gitignore`, `README.md` — tanpa `LICENSE` [VERIFIED 2026-12-16].
- Struktur SKILL.md: Scrollbar Gutter; Decision Tree; Exact Recipes;
  Guardrails (4); Verification (Mandatory); Sources (2 post X).

## Parameter persis skill

- Lompatan yang dicegah: 12–15px horizontal saat scrollbar klasik
  muncul/hilang (Windows, macOS mode "Always").
- Kontainer scroll (list/tabel/antrian/feed/sidebar/popover):
  `overflow-y: auto; scrollbar-gutter: stable;` di kontainer itu, bukan di
  `html`. Tailwind: `overflow-y-auto [scrollbar-gutter:stable]`.
- Modal/drawer/sheet mengunci scroll halaman dan dokumen benar-benar
  di-scroll: `html { scrollbar-gutter: stable; }` → lompatan 0px.
- App shell fixed-viewport (`h-screen overflow-hidden` / `100dvh`): jangan di
  `html` (strip mati), hanya panel dalam yang scroll.
- Konten tengah sempit yang terlihat miring: `stable both-edges` hanya di
  kontainer itu; tidak pernah di tabel data/list padat/sidebar.
- Guardrail: (1) jangan kompensasi dobel dengan library scroll-lock
  (Radix `react-remove-scroll`, Headless UI, MUI menyuntik
  `padding-right`/`margin-right` di `body` — periksa computed style saat
  modal terbuka, pilih satu mekanisme); (2) halaman non-scroll menyisakan
  strip mati; (3) wajib kontainer scroll (`overflow-y: auto/scroll` atau
  root `html`; `visible`/`hidden` tanpa efek); (4) bar fixed/sticky
  `width: 100%`, bukan `100vw`.
- Verifikasi wajib: jangan sign-off dari scrollbar overlay macOS; aktifkan
  klasik (System Settings → Appearance → Show scroll bars → Always, atau
  Windows/Linux desktop). Kontainer melewati ambang overflow → nilai rata
  kanan bergerak 0px; modal buka-tutup → halaman/header 0px tanpa celah
  ganda; halaman pendek/shell → tanpa strip mati.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED
2026-12-16] — entri ini ringkasan orisinal berbahasa Indonesia + atribusi
ke skill `scrollbar-gutter` dari julianromli/ai-skills
(https://github.com/julianromli/ai-skills); teks sumber tidak disalin,
istilah teknis dan angka parameter dipertahankan persis.

## Penilaian demo lama (gelombang sebelum 7)

Demo lama tidak membuktikan apa pun: dua kotak statis 8 baris yang selalu
overflow sehingga lompatan tidak pernah terjadi, tombol "Putar urutan" mati
(tidak ada elemen `.item`/`.frame` yang dicari skripnya), tanpa
`both-edges`, tanpa modal scroll-lock, tanpa pengukuran px, tanpa pohon
keputusan/guardrail/verifikasi. Dibangun ulang penuh.

## Demo gelombang 7 (`demos/scrollbar-gutter/index.html`)

Satu berkas, tanpa aset eksternal, semua angka diukur hidup dari DOM:

1. **Lab 1 kontainer**: slider/tombol jumlah baris (3–16) melewati ambang
   overflow pada tiga kotak identik — A tanpa gutter, B `stable`,
   C `stable both-edges` (kolom tengah). Garis referensi tepi kanan,
   lebar konten, lebar gutter/scrollbar, dan Δ px per kotak diukur dari
   `getBoundingClientRect`.
2. **Lab 2 modal scroll-lock**: simulasi viewport halaman scrollable
   (header sticky `width:100%`), toggle resep `html stable` dan toggle
   kompensasi library; Δ tepi kanan header diukur saat modal buka,
   termasuk celah ganda guardrail 1.
3. **Pohon keputusan** 4 skenario → resep kode persis; **4 guardrail**;
   **checklist verifikasi wajib** yang dua item pertamanya tercentang
   otomatis hanya bila lab membuktikan Δ=0px.
4. Halaman demo sendiri memakai `html { scrollbar-gutter: stable }`.

### Bukti ukur (Chromium headless shell 160, 2026-12-16)

Platform uji scrollbar overlay (probe terukur 0px), jadi lebar klasik 15px
disimulasikan (lihat Deviasi 2). Hasil terukur:

- Lab 1, 5→14 baris: A Δ **-15px** "MELOMPAT", B Δ **0px**, C offset tengah
  **0px** (gutter 15px kiri + 15px kanan).
- Lab 2 modal: tanpa resep **+15px**; `stable` **0px**; `stable` +
  kompensasi library **-15px** (celah ganda); kompensasi library saja
  **0px** (satu mekanisme sah).
- Mobile 390×844: `scrollWidth - innerWidth = 0` (overflow-x 0), Δ sama.
- Screenshot: `docs/screenshots/web-ui-gelombang7/scrollbar-gutter/`
  desktop 1440×1000 + mobile 390×844 (keadaan 14 baris, lompatan A
  terlihat); `demos/scrollbar-gutter/screenshot.png` = desktop yang sama.
  Desktop, Lab 2, dan mobile diperiksa visual.

## Deviasi dari 1:1 + alasan

1. Teks SKILL.md diringkas orisinal berbahasa Indonesia, bukan verbatim
   (tanpa lisensi eksplisit); istilah teknis, resep CSS, dan angka
   12–15px/0px persis.
2. Kotak demo memaksa scrollbar klasik 15px via `::-webkit-scrollbar`;
   bila platform tetap overlay (probe 0px, mis. macOS bawaan/headless),
   lebar klasik 15px disimulasikan sebagai padding kanan hanya di kotak A
   dan simulasi Lab 2, diungkap terbuka di halaman. Tanpa ini lompatan
   tak terlihat di platform overlay — persis jebakan verifikasi skill.
   Di scrollbar klasik asli simulasi tidak aktif dan Δ terukur nyata.
   Produksi tidak boleh menata scrollbar demi ini (dinyatakan di demo).
3. Lab 2 adalah simulasi viewport di dalam `div`, bukan dokumen asli;
   resep yang ditoggle tetap `html { scrollbar-gutter: stable }` dan
   mekanik ukurnya sama (scrollbar hilang saat lock). Halaman demo
   sendiri benar-benar memakai resep itu di `html`.
4. Kompensasi library disimulasikan sebagai `padding-right` selebar
   scrollbar; Radix/Headless UI/MUI asli tidak dijalankan.
5. Sumber X (@uiwithjay, @nexvyn) disebut di SKILL.md tidak dibuka;
   tidak ada berkas pendukung sumber selain SKILL.md untuk disalin.

## Yang tidak terverifikasi

- Perilaku di scrollbar klasik asli Windows/macOS Always belum diuji di
  mesin fisik; bukti di sini Chromium headless overlay + simulasi 15px
  yang diungkap, ditambah gutter `stable`/`both-edges` asli terukur
  15px/15+15px dari mesin layout Chromium.
- Library scroll-lock asli (Radix/Headless UI/MUI) tidak dijalankan.

## Status fidelitas

**1:1 dengan deviasi tercatat** — pohon keputusan, kedua resep,
`both-edges`, 4 guardrail, dan verifikasi wajib setia pada SKILL.md yang
dibaca; deviasi simulasi overlay dan viewport dinyatakan terbuka di atas
dan di halaman demo.
