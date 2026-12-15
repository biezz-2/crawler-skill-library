# Crawler Skill Library — Maringai

Platform library untuk menyimpan semua hasil crawler Maringai: tautan video AI,
motion/3D, web/UI, referensi, dan aset histori workspace — masing-masing dengan
skill sendiri (`SKILL.md`), contoh visual (`example.svg`), **demo hidup**
(`demos/<slug>/index.html` — desain UI/animasi/web mini interaktif per entri,
plus `screenshot.png`-nya), flow, dan status verifikasi yang jujur. Statis, tanpa build step, tanpa CDN: HTML/CSS/JS vanilla
+ data JSON + script Python stdlib.

![Platform desktop](docs/screenshots/platform-desktop.png)

## Isi katalog saat ini

127 entri: **web-ui 42 · video 23 · referensi 23 · motion-3d 22 · histori 17**.
113 `verified`, 14 `partial`; fidelitas 117 "1:1 dengan deviasi tercatat",
10 "partial terhalang", 0 terverifikasi 1:1 penuh.

Catatan hitungan: daftar awal user menyebut 40 tautan; hitungan uniknya **43**
(15 video + 10 motion/3D + 18 web) karena beberapa baris berisi 2–3 tautan
(openai.fm + repo pendamping; Codex CLI + Plugins + Apps SDK). Ditambah 1
referensi Astra Gallery, 17 entri histori, 1 entri kit unggahan (Zack 3D Explainer),
dan gelombang dua 22 entri (16 repo Antigravity dari pos Lunar + 6 kandidat Astra
Gallery yang layak) = 84.

## MCP

Server MCP aktif di `https://csl.biezz.my.id/mcp` (Streamable HTTP dual-era
2026-07-28 + legacy 2025-11-25/2025-06-18, baca publik tanpa akun):
6 tools (`search_skills`, `get_skill`, `get_skill_md`, `list_categories`,
`catalog_stats`, `recommend_skills`), resources `csl://catalog`,
`csl://skill/<slug>[/SKILL.md]`, prompts `use_skill`/`compare_skills`.
Pasang: `claude mcp add --transport http csl https://csl.biezz.my.id/mcp`.
Halaman integrasi: `mcp.html`; dokumen: `docs/MCP.md`, `docs/MCP-BUILD.md`,
benchmark: `docs/BENCH_MCP.md`.

## Cara jalan lokal

```bash
cd crawler-skill-library
python3 -m http.server 8000
# buka http://localhost:8000
```

Harus lewat HTTP server (bukan `file://`) supaya `data/catalog.json` dan
`SKILL.md` bisa di-fetch untuk fitur copy/download skill.

## Rute

- `#/` — **landing page dinamis**: typography variable-font yang stretch
  mengikuti cursor, objek 3D high-poly Three.js di hero, carousel kipas
  19 kartu demo asli yang bisa digeser (momentum + snap), 01 Kategori,
  slider interaktif contoh awal vs demo hidup, 02 Galeri masonry (klik =
  modal prompt + salin), 03 Cara pakai dengan jelajah angka katalog,
  FAQ, footer wordmark. Semua angka dibaca dari katalog saat runtime.
- `#/katalog` — **katalog (studio)**: pencarian, filter, favorit, palette.
  Filter hidup di query hash, mis. `#/katalog?cat=video&fid=deviasi`,
  jadi bisa di-bookmark dan dibagikan. Hash lama `#/?cat=...` dialihkan
  otomatis ke rute katalog baru.
- `#/entry/<slug>` — detail entri.

## Fitur platform

- **Command palette** (`Ctrl/Cmd+K`): cari entri/kategori/aksi dengan navigasi
  panah ↑↓, Enter, Esc; hasil terkelompok dengan thumbnail dan highlight.
- Search instan (`/`) dengan highlight kata kunci; filter chip kategori,
  fidelitas (1:1 deviasi tercatat / partial terhalang), favorit, tag, dan
  status verifikasi yang bisa digabung; sortir termasuk fidelitas dan favorit;
  semua filter hidup di URL hash (`#/katalog?q=..&cat=..&fid=..&fav=1`) sehingga bisa
  dibagikan; tombol atur ulang dan ringkasan filter aktif.
- **Tema terang/gelap** dengan toggle, menghormati `prefers-color-scheme`,
  pilihan tersimpan; topbar + toolbar sticky, back-to-top, skeleton loading,
  empty state yang menyebut filter aktif.
- Kartu dengan cover screenshot demo (hover zoom + tombol ▶ Demo cepat),
  badge kategori/verifikasi/fidelitas, dan **bintang favorit** tersimpan di
  localStorage; strip **Baru dilihat**; tampilan grid/daftar; render bertahap
  24 kartu per gelombang scroll agar 84 kartu tetap mulus.
- Detail per entri (deep-link `#/entry/<slug>`): breadcrumb, layout dua kolom
  dengan **demo hidup sticky** (iframe lazy-load), tab Ringkasan / Flow /
  Bahan / Skill & metadata, video contoh bila ada, navigasi entri
  sebelum/sesudah, entri terkait se-kategori, scroll restoration saat kembali.
- Tombol **Copy Skill**, **Download SKILL.md**, **Copy Prompt Pakai**,
  **Favoritkan**, **▶ Demo hidup** (layar penuh), **Buka Sumber**; toast
  konfirmasi untuk copy/download/favorit/tema.
- Form tambah entri hasil crawler (localStorage) + export/import JSON.
- Aksesibilitas: aria-label/role dialog palette/tablist, fokus keyboard
  terlihat dan terkelola, target sentuh mobile, `prefers-reduced-motion`
  dihormati, layout 390px tanpa overflow.
- Screenshot UI: `docs/screenshots/ui-v2/` dan landing di
  `docs/screenshots/landing/` (hero terang/gelap, slider, galeri, modal,
  cara pakai, footer, mobile).

## Struktur

```
index.html                  platform (UI)
assets/app.css, app.js      gaya + logika katalog/detail (vanilla)
assets/landing.css, .js     landing page di depan katalog
assets/landing-fx.css, .js  typography stretch, carousel drag, reveal/parallax
assets/hero3d.js           objek 3D hero Three.js high-poly (vendor demo three-js)
assets/fonts/              Archivo Variable (OFL 1.1, subset woff2)
data/catalog.json           katalog 84 entri (sumber kebenaran)
skills/<slug>/SKILL.md      skill per entri (84)
skills/<slug>/example.svg   cover/contoh visual orisinal per entri (84)
demos/<slug>/index.html     demo hidup orisinal per entri (84, 1 file, offline)
demos/<slug>/screenshot.png screenshot demo 1200x800 per entri (84)
scripts/ingest.py           crawler: URL -> entri katalog + scaffold skill
scripts/validate.py         validasi skema/slug/URL/berkas + hitungan
scripts/make_examples.py    generate example.svg massal
scripts/demo_screenshots.py screenshot demo massal + contact sheet QA
scripts/_common.py          modul bersama pipeline
tests/test_pipeline.py      22 unit test (stdlib, tanpa jaringan)
docs/FLOW.md                flow crawler -> skill -> library -> pakai ulang
docs/ANALISIS.md            analisis Astra Gallery + kategori + histori + prioritas
docs/screenshots/           screenshot QA platform
```

## Cara tambah hasil crawler

```bash
# 1. Ingest URL baru (resolve redirect, ambil title/meta, klasifikasi, scaffold)
python3 scripts/ingest.py https://contoh.com/tool-baru --tags video,render
python3 scripts/ingest.py https://contoh.com/tool-baru --dry-run   # pratinjau saja

# 2. Lengkapi workflow spesifik di skills/<slug>/SKILL.md (ganti TODO),
#    perbaiki deskripsi Indonesia + lisensi di data/catalog.json bila perlu.
#    Ingest juga membuat stub demos/<slug>/index.html + screenshot placeholder:
#    ganti stub itu dengan demo unik per entri, lalu foto ulang:
python3 scripts/demo_screenshots.py <slug> --contact-sheet

# 3. Validasi + test (validator mewajibkan demo + screenshot ada)
python3 scripts/validate.py
python3 -m unittest discover -s tests -v
```

Atau tambah cepat lewat form di UI (tersimpan di localStorage browser, bisa
export JSON lalu digabung manual ke `data/catalog.json`).

## Deploy

- **GitHub Pages**: Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
  Semua path relatif, jadi langsung jalan.
- **Vercel**: import repo, framework preset "Other", tanpa build command,
  output directory root.

## Kategori

| Kategori | Isi | Warna |
|---|---|---|
| `video` | Mesin render, workflow video AI/UGC, audio, subtitle | merah bata |
| `motion-3d` | Motion design, animasi, aset 3D/spritesheet, game scene | ungu |
| `web-ui` | Komponen UI, WebGL, referensi desain, infrastruktur agen | biru |
| `histori` | Aset hasil kerja Maringai yang sudah ada di workspace | hijau tua |
| `referensi` | Galeri/referensi pola yang dipelajari, bukan disalin | amber tua |

## Batas jujur

- Entri `partial` berarti halaman gerbang/isi di balik unduhan/artikel X belum
  diaudit penuh; rincian yang belum terbukti ditandai di entri dan skill-nya.
- Lisensi hanya ditulis bila terverifikasi (GitHub API / berkas LICENSE sumber);
  sisanya "Belum terverifikasi" — periksa sebelum pemakaian komersial.
- Video histori besar tidak disalin ke repo (cukup metadata + cover SVG);
  berkas asli tetap di path lokal yang tercatat di entri.
- Cover `example.svg` adalah mock orisinal buatan sendiri, bukan screenshot situs orang.
- Demo hidup adalah **konsep orisinal** yang meniru fungsi/gaya entri
  (animasi untuk motion, desain web mini untuk web-ui, UI workflow untuk
  video, artefak/rekonstruksi untuk histori), bukan produk aslinya dan bukan
  salinan aset/kode/screenshot pihak ketiga. Entri `partial` tetap partial:
  demonya hanya flow umum, isi kit/artikel yang belum diaudit tidak dikarang.
- QA visual demo: `docs/screenshots/demo-contact-sheet.jpg` (84 sel).
- Klaim model "GPT-6.3 Astra" pada referensi tidak diverifikasi; yang dipelajari
  hanya pola UI galerinya, dengan desain platform ini orisinal.

## Lisensi

MIT, Copyright (c) 2026 biezz-2. Konten pihak ketiga yang ditautkan tetap milik
pemiliknya masing-masing; repo ini hanya berisi ringkasan kata sendiri + tautan sumber.
