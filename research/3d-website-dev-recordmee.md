# Dossier: 3d-website-dev-recordmee

Status fidelitas: `1:1 dengan deviasi tercatat` — struktur, mekanik, dan teks kunci
dari pengamatan browser live 2026-12-15; kartu galeri prosedural, bukan katalog asli.

## Sumber yang benar-benar dibuka

- [VERIFIED] Browser live Maringai 2026-12-15 02:32–02:39 WIB (hanya baca):
  `design.recordmee.com` **redirect ke recordmee.com** yang sama persis dengan `3d.site.recordmee.com`.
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
  dibedakan hanya label entri asal `design.recordmee.com` + catatan redirect dan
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

## Gelombang 2 (2026-12-16)

- Cek ulang sumber via alat baca teks: `design.recordmee.com` **HTTP 402**,
  salinan crawler `recordmee.com` (2026-12-15 18:46 UTC) **404**. Screenshot
  sumber 1440x900 terhalang untuk subagent tanpa browser live; perlu cek
  ulang browser live untuk memastikan situs berubah/mati sejak 2026-12-15.
  Acuan rekreasi tetap observasi live 2026-12-15 di atas.
- Demo dibangun ulang: hero rapat (galeri masuk fold pertama 1440x900),
  kartu canvas prosedural per tema berbentuk thumbnail situs 3D (chrome UI
  mini + objek tema: karakter, orbital, gunung, galeri, sneaker, dashboard,
  krom, maskot, jam, monolit, misi, partikel), animasi hanya kartu terlihat,
  infinite scroll dibatasi 24 varian berlabel, klik harga membuka dialog
  masuk (meniru gerbang asli), modal berisi kotak prompt contoh orisinal.
- Bukti: `docs/screenshots/webui-gelombang2/3d-website-dev-recordmee/`
  (demo 1440x900, galeri 1440x2300, modal, mobile 390x844, BANDING.md).
- Deviasi tambahan: urutan masonry CSS columns per kolom; jumlah kartu
  dibatasi; token warna/font tetap belum terukur dari sumber.
- Fidelitas usulan tetap: `1:1 dengan deviasi tercatat` (permukaan publik
  terukur 2026-12-15; katalog/prompt asli berbayar tidak direkreasi).
