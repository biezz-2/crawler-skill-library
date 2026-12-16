# Banding demo hist-blender-3d-engineering-audit — histori gelombang 2

Tanggal: 2026-12-16. Sumber dibaca utuh ulang: `~/workspace/blender-3d-engineering-video/`
AUDIT_SKILL.md (13.356 B, SHA256 `2994f76a…e15`), ENV_CHECK.md (8.688 B, `0491b50f…f2b3b`),
PLAN_OPTIONS.md (19.622 B, `132e509f…92be4`) — ukuran cocok katalog. Artefak hilir:
`jobs/kulkas/preview/stills_v2_jpg/S01–S15.jpg` (540×960) + `assets/ATTRIBUTION_PRODUKSI.md`.
biezz-pc tidak disentuh; tidak ada kode zip dijalankan; tidak ada kredit dibelanjakan.

## Vonis demo lama: interaktif, tapi hero placeholder dan gerbang cuma teks

- `00-sebelum-screenshot-lama.png` — demo lama (12.202 B) hero-nya kotak diagram
  kosong bertuliskan "SUBJEK 3D / zona 15–60%", bukan frame asli, padahal still
  asli job adaptasi ada di disk. Label ruler "67–70%" tertimpa pill caption
  (terlihat bertumpuk di screenshot lama).
- Gerbang kredit ±1,6× hanya banner: tidak ada hitungan, tidak ada keadaan
  terblokir/lolos yang ditegakkan. Tabel tiga contoh statis tanpa perbandingan
  estimasi vs nyata. Temuan keamanan tanpa file:baris. Matriks ENV_CHECK dan
  checklist keputusan PLAN §3 tidak ada sebagai alur.

## Demo baru

Identitas teal/kuning demo lama dipertahankan. `index.html` (±29 KB) +
`frames/S01–S15.jpg` (688 KB total, still asli).

1. **Frame asli bisa digeser** — scrubber S01–S15 still preview bersih job
   kulkas (opsi B, entri hist-kulkas-video) dengan baris skrip + label persis
   PLAN_OPTIONS.md §2 per still dan overlay zona terukur kit (subjek 15–60%,
   caption 67–70%) yang bisa dimatikan. Dilabeli jujur: still tanpa caption
   terbakar, zona = target kit bukan klaim lolos, model hero Kenney
   Furniture/Food Kit CC0, kode hanya pipa/label/caption.
2. **Kalkulator gerbang kredit ditegakkan** — rumus kit persis (menit box =
   frame÷fps÷60+15; L40S 71 kredit/jam; suara 0,47/100 karakter/take; batas
   ±1,6×), preset opsi A/B/C. Tombol "Mulai produksi berbayar" nonaktif selama
   Higgsfield tidak terhubung (keadaan nyata cek 2026-12-13) atau batas belum
   disetujui; tiga keadaan status berbeda (terblokir / berhenti di gerbang /
   lolos simulasi).
3. **Contoh bawaan dihitung** — rasio estimasi-rumus vs kredit nyata: septic
   74,89 vs 48,09 (0,64×), kolam 89,10 vs 148,95 (1,67×, melewati gerbang
   karena rework), CR-V 99,04 vs 117,34 (1,18× pada 0,60 fps bake).
4. **Cek lingkungan bisa disaring** — 7 prasyarat ENV_CHECK per status
   (terblokir/belum terbukti/lolos) dengan bukti cek, termasuk timeout Blender
   live ±47 dtk yang tidak di-retry.
5. **Pipeline asli vs adaptasi** diperdalam: cue `T('S06','Pompa')`, still
   berlapis 270×480@4spp→540×960@12spp, bottleneck CPU box L40S, larangan
   render panjang lewat invoke.
6. **Keamanan zip file:baris** — `exec(open(...).read())` di
   `pool_video.py:12-13`/`scene_template.py:17-18`/`scene_check.py:16`,
   pipe-to-shell `setup.sh:8`, URL presigned `up.sh:3`, clone repo penulis,
   `rm -rf` terbatas, kematangan + GPL-3.0-or-later © 2026 David Alfa Sunarna.
7. **Checklist keputusan PLAN §3** — 9 poin, progres, ringkasan keputusan
   tersusun otomatis (opsi + estimasi + batas + poin belum diputuskan) yang
   bisa disalin.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama (kotak "SUBJEK 3D", ruler tertimpa).
- `01-desktop-awal-frame-s08.png` — still asli S08 PIPA KAPILER + zona terukur.
- `02-desktop-gerbang-terblokir.png` — opsi B: 2.010 frame, 60,3 mnt, 82,62
  kredit, batas 132,19, status TERBLOKIR, tombol nonaktif; tabel contoh 1,67×.
- `03-desktop-gerbang-lolos-simulasi.png` — Higgsfield+persetujuan dicentang
  (simulasi berlabel), gerbang lolos.
- `04-desktop-opsi-a-pipeline-adaptasi.png` — preset A (84,44 kredit, batas
  135,11), filter lingkungan "terblokir" (3 baris), pipeline adaptasi, tabel
  keamanan file:baris.
- `05-mobile-390-awal.png`, `06-mobile-390-kalkulator.png` — mobile 390px.
- `demos/hist-blender-3d-engineering-audit/screenshot.png` diperbarui 1200×800
  (279.156 B) via chrome-headless-shell lokal.

## Verifikasi

- Hitungan kalkulator cocok hitungan independen Python: B = (2.010 frame;
  60,3 mnt; GPU 71,32; suara 11,30; total 82,62; batas 132,19), A = (2.052;
  61,2; 72,44; 12,00; 84,44; 135,11); rasio contoh 0,64×/1,67×/1,18×.
- DOM hasil render headless memuat angka yang sama + status terblokir +
  checklist 9/9 saat `?cek=semua`; tanpa error JS (stderr hanya dbus headless).
- Screenshot desktop + mobile diperiksa visual sendiri: tidak ada teks
  tenggelam/terpotong, ruler lama yang bertumpuk sudah hilang, tidak ada
  overflow horizontal pada 1440px dan 390px.
- Cacat ditemukan dan diperbaiki sebelum klaim: still ternyata master bersih
  tanpa caption terbakar (contact sheet lama menempelkan caption) — label
  demo diperbaiki menyebut itu persis, screenshot diambil ulang.

## Deviasi

1. Frame still milik job kulkas hilir (hist-kulkas-video), bukan artefak audit
   itu sendiri — audit tidak menghasilkan render. Dilabeli di halaman; angka
   hasil job kulkas tidak diklaim sebagai fakta slug ini.
2. Karakter preset opsi A (1.277) turunan dari ±6 kredit/take di PLAN;
   opsi C contoh tengah rentang 60–75 dtk. Keduanya dilabeli di demo/research.
3. Gerbang "lolos" hanya simulasi centang; di histori nyata tidak ada kredit
   Higgsfield dibelanjakan. Harga kredit Nov 2026 belum dicek ulang.
4. Eevee ≠ Cycles tetap deviasi adaptasi tercatat; kit GPL tidak
   diredistribusi, hanya diringkas.

Status fidelitas: **1:1 dengan deviasi tercatat**.
`data/catalog.json` tidak diedit; tidak commit/push/deploy.
