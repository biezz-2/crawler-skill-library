# Crawler Skill Library — Maringai

Platform library untuk menyimpan semua hasil crawler Maringai: tautan video AI,
motion/3D, web/UI, referensi, dan aset histori workspace — masing-masing dengan
skill sendiri (`SKILL.md`), contoh visual (`example.svg`), **demo hidup**
(`demos/<slug>/index.html` — desain UI/animasi/web mini interaktif per entri,
plus `screenshot.png`-nya), flow, dan status verifikasi yang jujur. Statis, tanpa build step, tanpa CDN: HTML/CSS/JS vanilla
+ data JSON + script Python stdlib.

![Platform desktop](docs/screenshots/platform-desktop.png)

## Isi katalog saat ini

62 entri: **video 16 · motion-3d 10 · web-ui 18 · histori 17 · referensi 1**.
54 `verified`, 8 `partial`, 0 `unreachable` (link-check terakhir: 42/44 URL
tujuan HTTP 200; openai.fm 429 checkpoint, Apps SDK Examples 403 bot-block
tetapi repo terverifikasi via GitHub API).

Catatan hitungan: daftar awal user menyebut 40 tautan; hitungan uniknya **43**
(15 video + 10 motion/3D + 18 web) karena beberapa baris berisi 2–3 tautan
(openai.fm + repo pendamping; Codex CLI + Plugins + Apps SDK). Ditambah 1
referensi Astra Gallery, 17 entri histori, dan 1 entri kit unggahan gelombang dua (Zack 3D Explainer) = 62.

## Cara jalan lokal

```bash
cd crawler-skill-library
python3 -m http.server 8000
# buka http://localhost:8000
```

Harus lewat HTTP server (bukan `file://`) supaya `data/catalog.json` dan
`SKILL.md` bisa di-fetch untuk fitur copy/download skill.

## Fitur platform

- Search (shortcut `/` atau Ctrl/Cmd+K), filter kategori/tag/status verifikasi, sort.
- Kartu dengan cover screenshot demo per entri, badge kategori berwarna,
  badge verifikasi, badge **▶ Demo hidup**.
- Detail per entri (deep-link `#/entry/<slug>`): **preview demo hidup**
  (iframe lazy-load, bisa diklik/digeser langsung), screenshot demo, deskripsi,
  flow visual bernomor, input/output, contoh penggunaan, jebakan, metadata
  (lisensi, HTTP, sumber, path lokal).
- Tombol **Copy Skill**, **Download SKILL.md**, **Copy Prompt Pakai**,
  **▶ Demo hidup** (layar penuh), **Buka Sumber**.
- Form tambah entri hasil crawler (localStorage) + export/import JSON.
- Responsif desktop + mobile, `prefers-reduced-motion` dihormati.

## Struktur

```
index.html                  platform (UI)
assets/app.css, app.js      gaya + logika (vanilla, tanpa dependensi)
data/catalog.json           katalog 62 entri (sumber kebenaran)
skills/<slug>/SKILL.md      skill per entri (62)
skills/<slug>/example.svg   cover/contoh visual orisinal per entri (62)
demos/<slug>/index.html     demo hidup orisinal per entri (62, 1 file, offline)
demos/<slug>/screenshot.png screenshot demo 1200x800 per entri (62)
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
- QA visual demo: `docs/screenshots/demo-contact-sheet.jpg` (62 sel).
- Klaim model "GPT-6.3 Astra" pada referensi tidak diverifikasi; yang dipelajari
  hanya pola UI galerinya, dengan desain platform ini orisinal.

## Lisensi

MIT, Copyright (c) 2026 biezz-2. Konten pihak ketiga yang ditautkan tetap milik
pemiliknya masing-masing; repo ini hanya berisi ringkasan kata sendiri + tautan sumber.
