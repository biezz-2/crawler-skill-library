# Dossier: premium-3d-website-recordmee

Status fidelitas: `1:1 dengan deviasi tercatat` — struktur, mekanik, dan teks kunci
dari pengamatan browser live 2026-12-15; kartu galeri prosedural, bukan katalog asli.

## Sumber yang benar-benar dibuka

- [VERIFIED] Browser live Maringai 2026-12-15 02:32–02:39 WIB (hanya baca):
  `3d.site.recordmee.com` **redirect ke recordmee.com** yang sama persis dengan `design.recordmee.com`.
  Tidak ada landing “premium” terpisah; beda positioning kedua entri katalog
  tidak tercermin di produk.
- [VERIFIED] Alat baca teks 2026-12-15: headline hero, harga $49 + countdown,
  dan “Works with” terbaca; isi galeri tidak terekstrak (SPA JS) — celah itu
  kini tertutup pengamatan live di atas.
- [VERIFIED] Konteks pihak ketiga: pos kurator (Instagram/Threads atas pos X)
  melabeli entri ini prompt website 3D / “premium”; label itu bukan dari situs.

## Bahan persis + bukti (live 2026-12-15)

- Galeri inspirasi desain + prompt AI website 3D; hero copy prompt 3D satu klik:
  “Copy 3D website prompts. Build yours in one click.”
- Agen disebut: Claude, Codex, Cursor, Windsurf, Lovable, Gemini CLI, Replit,
  v0, Bolt, MCP.
- Ratusan kartu “Get prompt” infinite scroll, kategori pil, `/sections/3d`.
- Modal kartu contoh “3D Character Studio”: video pratinjau,
  stack Next.js/Tailwind/HTML, lisensi komersial/resale **menurut teks modal**
  (klaim situs).
- Harga tampil $49 label “60% off” + hitung mundur; klik membuka dialog masuk.
  FAQ menyebut refund 34 hari. About menyebut kredit/paket (tidak konsisten
  dengan harga tampil). Semua angka = **klaim pemasaran situs, belum
  terverifikasi**.
- Tidak ada library 3D spesifik yang disebut publik. Jangan mengarang
  three.js/React tertentu atas nama Recordmee.
- Prompt penulis tidak disalin ke repo (berbayar/terkunci dialog masuk).

## Parameter desain teramati

- Gelap nyaris hitam, aksen biru, sans tebal rapat (letter-spacing negatif).
- Grid/masonry kartu video sudut ±16px, overlay gradasi di kaki kartu.
- Modal kartu dengan backdrop blur; FAQ akordeon.
- Hex/font persis tidak terukur dari pengamatan; demo memakai token gelap/biru
  setara secara visual, dicatat sebagai deviasi token.

## Lisensi

- Lisensi komersial/resale hanya menurut teks modal kartu contoh — klaim situs,
  bukan verifikasi hukum. Baca ketentuan asli sebelum pemakaian komersial.
- Jangan salin prompt/video/aset Recordmee ke repo publik.

## Deviasi dari 1:1 + alasan

- Demo entri ini dan entri pasangannya sengaja sama isi (karena situsnya sama),
  dibedakan hanya label entri asal `3d.site.recordmee.com` + catatan redirect dan
  “tidak ada beda produk”.
- Kartu galeri prosedural canvas (animasi halus, sudut 16px, overlay gradasi),
  bukan video curian; hanya “3D Character Studio” yang nyata dari modal situs,
  kartu lain berlabel contoh prosedural.
- Contoh prompt di modal orisinal berbahasa Indonesia, bukan prompt Recordmee.
- Harga/diskon/refund ditampilkan dengan label klaim; countdown 1 jam fungsional
  meniru pola penawaran, bukan bukti harga.
- Token warna/font persis tidak terukur; tidak dikarang sebagai token asli.

## Yang tidak terverifikasi

- Isi katalog prompt lengkap, isi/periode paket $49, syarat refund 34 hari,
  cakupan lisensi sebenarnya, stack/library 3D di balik prompt.

## Gelombang 2 — cek ulang 2026-12-16 08:51 WIB

- [VERIFIED] Sumber **mati saat dicek**: `3d.site.recordmee.com` dan
  `design.recordmee.com` membalas HTTP 402 (deployment Vercel nonaktif,
  `X-Vercel-Error: DEPLOYMENT_DISABLED`); `recordmee.com` ter-crawl
  2026-12-15 18:46 UTC sebagai halaman 404 berjudul
  “Recordmee - Design Inspiration & Resources”. Tidak ada pembelian,
  pendaftaran, atau bypass yang dilakukan/dicoba.
- [VERIFIED] Pencarian web 2026-12-16 tidak menemukan halaman publik
  Recordmee yang hidup maupun bukti beda positioning “premium” vs entri
  pasangan; label premium tetap hanya dari pos kurator. Hasil pencarian
  layanan prompt lain berharga mirip ($49) adalah produk berbeda dan
  **tidak** diklaim sebagai rebrand Recordmee tanpa bukti.
- Screenshot sumber 1440x900 tidak bisa diambil dari VM ini: headless
  Chromium lokal gagal lewat proxy (`ERR_TUNNEL_CONNECTION_FAILED` /
  `ERR_NO_SUPPORTED_PROXIES`) untuk host sumber. Bukti status di atas dari
  alat baca browser (402) + crawl root (404). Screenshot sumber perlu
  browser live induk bila diinginkan; jangan mengarang gambar sumber.
- Demo dibangun ulang: banner status mati di atas, kartu orb gradasi
  generik diganti wireframe 3D prosedural bergeometri nyata dan berbeda
  per kartu (torus knot, terrain, sphere, icosahedron, helix, tunnel,
  dll; monokrom biru/putih), panel “Audit klaim premium” sebagai pembeda
  entri ini dari pasangan `3d-website-dev-recordmee` (pembeda sudut
  pandang, bukan produk — produknya memang sama dan kini sama-sama mati).
- Screenshot: `docs/screenshots/webui-gelombang2/premium-3d-website-recordmee/`
  (`demo-before-1440x900.png`, `demo-after-1440x900.png`,
  `demo-after-full-1440x2600.png`, `demo-after-mobile-390x844.png`,
  `comparison-before-after.png`); `demos/.../screenshot.png` diperbarui
  dari hasil 1440x900. Visual dicek desktop + mobile, tanpa overflow.
- Usulan fidelitas: turun ke `partial terhalang` — rekreasi setia pada
  keadaan terakhir terverifikasi live 2026-12-15, tetapi sumber mati
  2026-12-16 sehingga perbandingan 1:1 segar (termasuk screenshot sumber
  1440x900) terhalang. Naik lagi hanya bila situs hidup dan dibandingkan
  ulang. Katalog tidak diubah oleh tugas ini.
