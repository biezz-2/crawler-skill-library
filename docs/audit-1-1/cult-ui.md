# Audit 1:1 — cult-ui

Tanggal audit: 2026-12-15. Slug saja; `data/catalog.json` tidak disentuh,
tidak commit.

## Batasan screenshot sumber

`browser.open` ke sumber sah slug ini gagal 2026-12-15 dengan 429
*upstream browser service* (bukan bukti situs sumber mati/menolak), dan
instruksi sistem melarang mengulang permintaan yang sama lewat tool lain.
Subagent ini juga tidak punya live browser. Jadi screenshot **hasil**
ditangkap lokal hari ini (Chromium headless, file demo sendiri), sedangkan
screenshot **sumber** eksternal masih harus ditangkap parent/live-browser
agent pada URL + keadaan persis di bagian vonis. Tidak ada screenshot
sumber yang dipalsukan dari render dossier. Tidak ada beli/daftar/gated/
salin berbayar dalam audit ini.

## Bukti yang benar-benar dibuka

- `research/cult-ui.md` (homepage, llms.txt, docs Dynamic Island/Shift
  Card/Texture Button dibaca 2026-12-15), `skills/cult-ui/SKILL.md`,
  `demos/cult-ui/index.html` teks penuh, screenshot lama dan baru.
- Pencarian web 2026-12-15: repo github.com/nolly-studio/cult-ui
  menyebut “150+ free shadcn/ui components … 58 just added … MIT”,
  install `npx shadcn@latest add @cult-ui/shift-card`, Tailwind v4 +
  token shadcn + Motion; AI SDK Agents produk berbayar terpisah
  [VERIFIED dari snippet repo primer]. Jumlah komponen pihak ketiga
  bervariasi (78–307 tergantung cara hitung) — demo hanya memakai angka
  repo primer 150+/58.
- Hasil: `docs/screenshots/audit-1-1/cult-ui-hasil.png` (1440×1000)
  dan `cult-ui-hasil-mobile.png` (390×844); katalog
  `demos/cult-ui/screenshot.png` diperbarui.

## Perbedaan sumber vs hasil + perbaikan

1. **Preset Dynamic Island kurang 3.** Docs: 14 preset; demo lama 11
   (tanpa `massive`, `minimalTrailing`, `reset`). Ditambah ketiganya
   (dimensi px tetap pendekatan tercatat); skill dilengkapi
   `reset/empty`.
2. **Urutan scheduleAnimation salah.** Contoh docs:
   compact→large→tall→long→medium, jeda 800/1200/1400/1000ms.
   Demo lama melompat tall→medium. Diperbaiki persis siklus + jeda itu,
   teks penjelas disesuaikan.
3. **Logo Figma di Shift Card.** Dossier menyatakan gambar contoh
   diganti panel orisinal, tetapi demo memuat path logo Figma. Diganti
   ikon kamera generik. Konten pribadi/basi juga dibersihkan:
   “Studio Ngamprah”→fiktif, nama file video pribadi→generik, klaim
   “61 demo/61 skill” dihapus.
4. **Hero generik + klaim berlebih.** “Parameter persis” dilembutkan
   (island pendekatan disebut terang). Visual ditingkatkan dalam
   identitas Cult UI: collage Dynamic Island pill + mini Shift Card
   (38→194px circIn) + Texture/Halo, chip statistik repo primer.
5. **Dark mode tidak ada**, padahal token shadcn + Texture Button
   primary terbalik di dark adalah parameter docs. Ditambah toggle
   Dark/Light: token gelap + primary neutral-200→50 teks black/80 +
   Halo/Dock menyesuaikan.
6. **Kit Halo hanya button+badge.** Ditambah Halo Switch (thumb spring
   + gradient rim, role=switch) dan Halo Input frosted.
7. **Nav mobile overflow** (terlihat di screenshot 390px, diperparah
   tombol Dark): tautan nav disembunyikan ≤700px, logo nowrap.
8. **`example.svg` generik** diganti Shift Card + Texture Button +
   Dynamic Island + Halo + Dock di atas putih.
9. Parameter yang sudah cocok dipertahankan: Shift Card 280/300px,
   min-h 300, radius 12, shadow docs, hover/fokus scale 1,02, panel
   38→194px 0,3 dtk delay 0,1 circIn, thumb 78×100, dashed delay 0,35;
   Texture Button 6 varian × ukuran 6/4, 12/10px, transisi 300ms.
10. Katalog basi (untuk parent, tidak diedit): `license: Belum
    terverifikasi` + deskripsi “lisensi belum terverifikasi via GitHub
    API” bertentangan dengan MIT terverifikasi di dossier/skill.

## Deviasi yang tetap

Demo HTML/CSS/JS satu file, bukan React+Tailwind v4+Motion; dimensi px
preset Dynamic Island pendekatan [GUESS wajar, docs tanpa angka];
gambar Shift Card panel CSS orisinal; font sistem bukan Geist; Dock/
Halo parameter rinci tidak dibuka di dossier sehingga gerak spring-nya
pendekatan; AI SDK Agents berbayar tidak disalin/dibuka.

## Vonis

**1:1 dengan deviasi tercatat** untuk komponen khas + parameter docs;
bukan terverifikasi penuh. Parent masih wajib: screenshot sumber
https://www.cult-ui.com/ 1440×1000, docs Shift Card keadaan hover,
Texture Button, dan Dynamic Island, untuk perbandingan piksel.
Validator 0 error, 22 tes lulus.
