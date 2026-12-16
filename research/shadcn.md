# Dossier: shadcn

Tanggal riset: 2026-12-15, diperbarui gelombang 7 pada 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

Entri ini adalah skill `shadcn` dari koleksi julianromli/ai-skills — panduan
agent mengelola proyek shadcn/ui. Beda dari entri `shadcn-ui` gelombang 2
yang mereplikasi landing shadcn/ui; demo entri ini mewujudkan workflow
agent-nya, bukan halaman marketing-nya.

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/shadcn — clone
  sparse dangkal repo pada 2026-12-16, HEAD
  `ea6d477e82ecfd65e6cf857b62cb47f3aca1e9de` (2026-12-15) [VERIFIED].
  HEAD sebelumnya saat riset awal: `b5f7deb` (2026-12-14).
- Dibaca sebagai teks seluruhnya: `skills/shadcn/SKILL.md` (1.991 kata),
  `cli.md`, `customization.md`, `mcp.md`, kelima berkas `rules/`
  (`styling.md`, `forms.md`, `composition.md`, `icons.md`,
  `base-vs-radix.md`), `evals/evals.json` (3 skenario), dan
  `agents/openai.yml`. Kode/skrip sumber tidak dijalankan.
- Struktur SKILL.md sumber (judul bagian): shadcn/ui; Current Project
  Context; Principles; Critical Rules; Key Patterns; Component Selection;
  Key Fields; Component Docs, Examples, and Usage; Workflow; Updating
  Components; Quick Reference; Detailed References.
- Berkas di folder sumber (13): `SKILL.md`, `agents/openai.yml`,
  `assets/shadcn-small.png`, `assets/shadcn.png`, `cli.md`,
  `customization.md`, `evals/evals.json`, `mcp.md`,
  `rules/base-vs-radix.md`, `rules/composition.md`, `rules/forms.md`,
  `rules/icons.md`, `rules/styling.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| 4 prinsip + aturan kritis (styling/forms/composition/icons/CLI) | inti skill | SKILL.md dibaca penuh [VERIFIED] |
| Workflow 9 langkah + smart merge `--dry-run`/`--diff` | alur agent | SKILL.md + cli.md [VERIFIED] |
| Perintah CLI init/add/search/view/docs/info/build + flag-nya | permukaan CLI | cli.md [VERIFIED] |
| Preset bernama `base-nova`/`radix-nova`, kode base62 awalan `a`, template next/vite/start/react-router/astro/laravel | parameter init | SKILL.md + cli.md [VERIFIED] |
| Token semantik oklch `--primary: oklch(0.205 0 0)`, pasangan nama/foreground, `--radius` | theming | customization.md [VERIFIED] |
| 7 tool MCP `shadcn:*` | permukaan MCP | mcp.md [VERIFIED] |
| 3 skenario eval (form settings, dialog profil, dashboard statistik) | contoh uji | evals/evals.json [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mengelola komponen dan proyek shadcn: menambah, mencari, memperbaiki,
men-debug, menata, dan menyusun UI, dengan konteks proyek, dokumentasi
komponen, registry, dan preset. Berlaku untuk proyek dengan
`components.json`; `user-invocable: false`, allowed-tools hanya tiga runner
CLI (`npx`/`pnpm dlx`/`bunx --bun shadcn@latest`). Komponen ditambah sebagai
source code ke proyek user lewat CLI, bukan diimpor dari library.
[VERIFIED frontmatter + isi sumber]

Alur inti: Baca konteks proyek dari `info --json` → Cek komponen terpasang
→ Cari di registry (`search`) → Ambil docs & contoh (`docs`) → Pasang/
perbarui (`add`, smart merge `--dry-run`/`--diff`, `--overwrite` hanya
dengan persetujuan eksplisit) → Perbaiki import pihak ketiga (alias +
iconLibrary) → Review file yang ditambahkan → Registry tidak pernah
ditebak → Ganti preset ditanyakan dulu (reinstall/merge/skip), kode preset
tidak pernah didekode manual.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone
ea6d477, dicek ulang 2026-12-16] — entri ini ringkasan orisinal +
atribusi; teks sumber tidak disalin.

Atribusi: skill `shadcn` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana
tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik
ini. Istilah teknis, nama komponen, flag CLI, dan nilai token yang memang
harus persis dipertahankan apa adanya.

## Demo yang dibangun (`demos/shadcn/index.html`)

Penilaian demo lama (gelombang awal): template generik CSL krem/oranye
Georgia dengan 6 kartu yang hanya menyorot urutan — tidak memakai token
shadcn, tidak menjalankan workflow skill, dan tidak membedakan entri ini
dari entri lain. Dibangun ulang penuh pada gelombang 7.

Demo satu berkas (~106 KB) adalah konsol operator skill dengan token
semantik oklch shadcn asli (`:root` terang + `.dark` gelap, `--radius:
0.625rem`, pasangan nama/foreground, `--chart-*`, `--sidebar-*`):

1. **Konteks proyek** — panel konfigurasi (base radix/base, style,
   packageManager, framework, iconLibrary, tailwindVersion, aliases.ui,
   preset, isRSC, monorepo) yang menghitung ulang JSON `info --json`,
   runner CLI, peringatan ketidakkonsistenan (preset vs base, laravel +
   monorepo), dan semua perintah di halaman.
2. **Workflow & registry** — stepper 9 langkah workflow sumber; pencarian
   fuzzy 27 item dari registry `@shadcn`/`@magicui`/`@tailark`/`@acme`
   (termasuk peringatan "registry belum disebut" sesuai aturan #8); detail
   komponen dengan tab `docs`/`add --dry-run`/`add --diff`/`view`;
   pemasangan simulasi yang memperbarui daftar terpasang, audit checklist
   pasca-pasang (setara `shadcn:get_audit_checklist`), dan toast sonner;
   gerbang persetujuan eksplisit sebelum `--overwrite`.
3. **Komposisi + theming** — dashboard 4 kartu statistik (Card utuh +
   Badge, Skeleton saat loading, Empty state), halaman settings
   (Tabs + FieldGroup/Field + InputGroup + Select/SelectGroup +
   Avatar/AvatarFallback + Dialog ber-DialogTitle + Switch notifikasi +
   ToggleGroup tema + Slider + Checkbox) dengan validasi
   `data-invalid`/`aria-invalid` nyata, Spinner + `data-icon` saat
   menyimpan; panel theming (5 preset warna primary oklch, slider
   `--radius`, tabel token aktif, mode gelap `.dark`) yang benar-benar
   menata ulang seluruh komponen halaman.
4. **Audit aturan kritis** — pemeriksa TSX lokal menerapkan 20 aturan dari
   kelima berkas `rules/` sumber (space-*, warna mentah, dark: manual,
   varian bawaan, size-*, cn(), z-index overlay, FieldGroup, InputGroup,
   pasangan data-invalid/aria-invalid, Item-di-Group, Title overlay,
   komposisi Card, isLoading, AvatarFallback, TabsList, markup kustom,
   data-icon, paket iconLibrary, asChild vs render) dengan skor dan
   perbaikan per pelanggaran. Contoh bawaan: satu contoh salah (13
   pelanggaran) dan tiga skenario eval sumber yang menyesuaikan diri
   dengan base + iconLibrary proyek.
5. **Base vs Radix + ganti preset + referensi CLI/MCP** — cuplikan API
   yang berganti mengikuti field `base`; pilihan reinstall/merge/skip
   dengan perintah persisnya; referensi 8 perintah CLI yang bisa disaring
   beserta flag terdokumentasinya; 7 tool MCP yang bisa diklik; urutan
   kustomisasi customization.md (varian → className layout → cva →
   wrapper) dan warna kustom Tailwind v4 vs v3.

Screenshot: `demos/shadcn/screenshot.png` (1200×800) dan
`docs/screenshots/web-ui-gelombang7/shadcn/` (desktop, desktop-registry,
desktop-audit, desktop-dark, mobile, mobile-registry, mobile-playground),
diambil dari demo lokal dengan Chromium headless. Overflow-x terukur 0
pada lebar 390 dan 1440; interaksi terverifikasi via CDP (pencarian
"sidebar" → pasang → audit checklist 71% + toast; contoh eval form 100%
20/20; contoh dialog base 100% 19/19; tema biru gelap
`--primary: oklch(.623 .214 259.815)`).

## Deviasi dari 1:1 + alasan

1. Tidak ada proyek shadcn/React/Tailwind yang benar-benar dijalankan dan
   tidak ada CLI `shadcn@latest` yang dieksekusi: registry (27 item),
   pemasangan, diff, dan audit checklist adalah simulasi lokal
   deterministik di browser, dinyatakan terbuka di halaman. Nama/deskripsi
   item registry diringkas orisinal; dependensi per komponen adalah
   pengetahuan umum shadcn/ui, bukan salinan metadata registry live
   [LIKELY, tidak diverifikasi ke registry live].
2. Komponen direplikasi dengan CSS orisinal dari token oklch semantik
   shadcn (nilai token terang/gelap standar shadcn/ui; yang disebut
   eksplisit di customization.md sumber adalah format oklch dan
   `--primary: oklch(0.205 0 0)`), bukan kode komponen React/Radix/Base
   UI asli. Perilaku overlay/fokus disederhanakan (Dialog modal dasar,
   Select dropdown dasar) tanpa focus-trap penuh.
3. Audit aturan memakai regex, bukan parser TSX: cukup untuk pola
   Incorrect/Correct di berkas rules sumber, tetapi bisa luput pada kode
   yang sangat berbeda bentuknya. Aturan `field` hanya dinilai bila ada
   `<form>`.
4. Teks SKILL.md dan berkas pendukung sumber diringkas orisinal berbahasa
   Indonesia, bukan verbatim, kecuali istilah teknis, nama komponen/flag/
   tool, dan angka parameter yang memang harus persis. Aset gambar sumber
   (`assets/shadcn*.png`) tidak disalin; logo di demo adalah mark garis
   orisinal.
5. Font Inter + JetBrains Mono dimuat dari Google Fonts CDN; tanpa
   jaringan halaman jatuh ke font sistem.
6. Entri `shadcn-ui` lama di katalog tetap terpisah dan tidak diubah;
   demo ini sengaja berbentuk konsol workflow agent agar tidak menduplikasi
   replika landing-nya.

## Yang tidak terverifikasi

- Perilaku runtime CLI shadcn dan server MCP-nya tidak dijalankan dalam
  riset ini; flag/perintah mengikuti cli.md/mcp.md sumber apa adanya.
- Metadata registry live (dependensi persis per komponen, URL contoh)
  tidak diambil dari ui.shadcn.com.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada (tidak ada).

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi, workflow, aturan, dan parameter
kunci setia pada SKILL.md + berkas pendukung yang dibaca penuh;
runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
