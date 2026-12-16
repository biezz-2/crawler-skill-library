# Banding referensi gelombang 1 — astra-gallery

Sumber https://gpt6-3-library.vercel.app/ dibuka ulang 2026-12-16: **mati**.
`curl -D -` → `HTTP/1.1 402 Payment Required`, `X-Vercel-Error: DEPLOYMENT_DISABLED`,
body 78 byte "Payment required / DEPLOYMENT_DISABLED"; `data.json` juga 402;
Wayback `archive.org/wayback/available` → `archived_snapshots: {}` (tanpa arsip).
Bukti visual: `sumber-402-deployment-disabled.png` (halaman kosong, respons text/plain).
Karena itu banding visual sumber-vs-hasil hari ini mustahil; acuan 1:1 adalah parameter
terukur saat situs hidup 2026-12-15 (`work/ASTRA-ANALYSIS.md`: HTML 23.320 B, data.json
346.357 B, 528 item) yang sudah diringkas di `research/astra-gallery.md`.

## Vonis demo lama (`00-sebelum-demo-lama.png`)

Bukan templat generik: header/hero/chip/grid/modal sudah mengikuti token terukur.
Tapi belum layak disebut selesai:

- Pratinjau canvas slop: gelombang sine yang sama menimpa semua tile + bola generik
  untuk 8 item (destruksi, ilusi optik, scene Three.js, RPG gotik, desa, Spider-Man,
  Pokemon, thread) — tidak mewakili isi item.
- Mosaik hero 9 tile (asli 15), batch 12 + tombol saja (asli 48 + sentinel scroll),
  judul tampil di kartu (asli tidak), brand "Codex · Astra Gallery" tidak netral,
  urutan toolbar baris 3 menyimpang, semua canvas dianimasikan sekaligus tanpa
  lazy viewport, `prefers-reduced-motion` tidak menghentikan gerak.
- Cacat nyata: badge durasi meleset keluar tile (`.tile` span inline) dan overflow
  horizontal mobile 2px (kartu grid 2 kolom tanpa `min-width:0`).

## Yang dibangun ulang (`demos/astra-gallery/index.html`, satu berkas)

- Adegan pratinjau khas per item (18/18, digambar kode, tanpa aset penulis/IP):
  orbit peluncuran, anjing ilusi optik memudar di cincin konsentris, balok destruksi
  runtuh, bukit bunga matahari + kastil melayang, kartu thread 7 bagian, terrain
  wireframe, pegunungan senja, equalizer + garis lirik, istana kaca berkubah,
  ombak + perahu, skyline + ayunan jaring generik, desa kaki gunung, dua trek balap
  perspektif, katedral gotik + ksatria berjubah, goresan pena + gelombang suara,
  plasma demoscene, padang rumput + bola tangkap generik.
- Mosaik 15 tile miring −4deg, batch `PAGE=48` + IntersectionObserver sentinel
  rootMargin 600px + tombol "Tampilkan lagi", judul kartu dihapus (aria-label tetap),
  brand netral "Astra Gallery · demo referensi CSL", toolbar baris 3 urut asli
  (hitungan → jeda pratinjau → sort), dialog inset 92vh/92vw.
- Animasi hanya tile terlihat (IO rootMargin 200px seperti asli), reduced-motion
  membekukan pratinjau, catatan jujur di hero bahwa situs referensi kini 402.
- Dipertahankan dari lama (sudah terukur benar): token warna/font/radius, chip
  kategori+tag berhitungan global, toggle dengan-prompt, search debounce 150ms +
  shortcut `/`, sort views/terbaru/likes, modal dua panel, salin prompt berprovenance
  + fallback seleksi, deep-link `#v{id}`, panah kiri/kanan, jeda pratinjau persisten.

## Verifikasi (headless Chromium, 2026-12-16)

- `hasil-desktop-1440x900.png`, `hasil-grid-1440x900.png`,
  `hasil-filter-prompt-1440x900.png`, `hasil-modal-prompt-1440x900.png`,
  `hasil-mobile-390x844.png` — dilihat manual, badge durasi di dalam tile,
  overflow mobile 0px.
- Interaksi terprogram: filter dengan-prompt → "2 video (sampel 18 dari 528)";
  klik kartu → hash `#v2131553197080576035`; tombol salin → fallback
  "Terpilih, tekan Ctrl+C" (clipboard headless ditolak; jalur clipboard asli tetap
  ada); ArrowRight → "2 dari 2"; search "blender" → 3 video. Tanpa error JS
  (hanya Google Fonts gagal lewat tunnel headless — screenshot memakai font
  fallback; di browser pengguna font Inter Tight/Inter/Geist Mono termuat).

## Deviasi jujur dari 1:1

1. Sampel 18/528 item; hitungan chip total galeri penuh, dinyatakan di hero.
2. Pratinjau adegan kode orisinal menggantikan poster sprite + video penulis
   (lisensi: video/thumbnail milik penulis X, belum terverifikasi).
3. Avatar inisial gradien menggantikan avatar asli; logo `>_` menggantikan logo Codex.
4. Teks UI Bahasa Indonesia; terminal + dua kutipan prompt pendek tetap bahasa asli.
5. Popup follow tidak direkreasi. Modal tidak memutar video X, menautkan postingan asli.
6. Sumber tidak bisa dibandingkan visual hari ini (402, tanpa arsip) — fidelitas
   bertumpu parameter terukur 2026-12-15, bukan screenshot berdampingan.

Status fidelitas usulan: **1:1 dengan deviasi tercatat** (deviasi di atas).
