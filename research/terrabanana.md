# Dossier: terrabanana

Penulis sumber: xikhar (Shikhar). Sumber: https://github.com/xikhar/terrabanana
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/xikhar/terrabanana | 2026-12-15 | README terbaca penuh: commit `baceade1312bd01b35d8603d64c758dc02891444`, 4 commit, dibuat 2026-12-10, branch main, live di xikhar.github.io/terrabanana. Root: `src/ public/ index.html package.json vite.config.js` — **tidak ada berkas LICENSE**. |
| Clone `git clone --depth 1` ke `/tmp/wave2` | 2026-12-15 | Tidak selesai dalam jendela riset (unduhan lambat, sampel terrain bawaan besar; proses dihentikan setelah >5 menit). Kode sumber tidak dibaca baris demi baris; struktur modul dari tabel Layout README. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #6 dari 16: sketsa layout → terrain 3D browser. |

## Bahan persis penulis

Aplikasi browser murni (tanpa server) yang mengubah lukisan layout warna datar menjadi terrain
3D yang bisa dijelajahi, memakai kunci fal milik pengguna sendiri.

Pipeline 6 langkah persis README:
1. **Paint** — warna datar dari legenda tetap menyatakan jenis tanah di tiap tempat
   (rock, snow, forest, water, …).
2. **Generate** — 4 panggilan fal (`src/fal/`): layout → citra satelit top-down tanpa bayangan
   (`google/nano-banana-3/edit`); citra itu → depth map, normal map, water mask
   (`google/nano-banana-3/dense-perception`).
3. **Rebuild height** — di worker (`src/pipeline/`): depth memberi bentuk lahan besar, normal
   memberi relief halus; skala depth dikalibrasi dari kemiringan normal, lalu difusi.
4. **Erode and measure** — erosi droplet + termal, lalu peta wear, deposit, flow, occlusion.
5. **Paint the terrain** — 6 material PBR tileable ditempatkan menurut slope, altitude, dan
   peta-peta tadi, ditinting warna satelit (`src/viewer/`, three.js + shader terrain).
6. **Export** — height 16-bit (PNG dan `.r16`, s.d. 8K dengan relief halus dari normal map),
   normal map, masker, warna, mesh GLB, screenshot.

- 4 sampel bawaan (`public/samples/`) terbuka tanpa kunci fal; generate butuh kunci fal sendiri.
- Terrain tersimpan di IndexedDB browser; kunci fal di local storage, hanya dikirim ke fal
  (klaim README).
- Jalan lokal: `npm install`, `npm run dev`, buka `http://localhost:5183`; build statis
  `npm run build` → `dist/` path relatif; deploy GitHub Pages via `.github/workflows/deploy.yml`
  tiap push main.
- Modul: `src/app.js` controller, `src/core/` model+preset+legenda, `src/fal/` klien+prompt tetap,
  `src/pipeline/` worker matematika, `src/viewer/` three.js, `src/paint/` pelukis,
  `src/export/` PNG/zip/GLB, `src/storage/` IndexedDB, `src/ui/` shell/sidebar/inspector,
  `public/materials/` material tanah.

## Parameter terukur

- 4 panggilan fal per generate; 6 material PBR; ekspor height 16-bit s.d. 8K; 4 sampel.
- Port dev 5183. Nama sampel persis tidak tercantum di README (demo memakai nama deskriptif
  lembah alpen/dataran tinggi/ngarai gurun/pulau vulkanik dari deskripsi publik; ditandai deviasi).
- Warna legenda persis (hex) ada di `src/core/` yang tidak terbaca karena clone gagal;
  demo memakai palet legenda sendiri yang masuk akal (salju/batu/padang alpen/hutan/rumput/
  pasir/batu merah/vulkanik/air/sungai) — bukan sampling dari kode asli.

## Lisensi

Tidak ada berkas LICENSE di root repo saat dibaca dan GitHub tidak menampilkan lisensi.
Artinya hak cipta penuh penulis secara default: jangan menyalin kode/aset sampelnya ke repo
publik lain. Demo ini menulis ulang konsepnya dari nol (canvas prosedural), tanpa kode,
material, atau sampel repo. Sumber pihak ketiga yang menyebut "MIT" tidak kami jadikan dasar
karena tidak terlihat di repo.

## Tidak terverifikasi (klaim penulis)

- Kualitas fusi depth+normal, erosi, dan ekspor 8K: tidak diuji (butuh kunci fal berbayar).
- "Kunci hanya dikirim ke fal" dan penyimpanan IndexedDB: klaim README, kode tidak diaudit.
- Harga per generate di fal tidak dicantumkan README.

## Deviasi dari 1:1 + alasan

- Langkah AI (4 panggilan fal/NB3) diganti pengangkatan prosedural lokal dari ketinggian dasar
  legenda + penghalusan; tidak ada satelit/depth/normal hasil model.
- Renderer canvas isometrik 2D, bukan three.js/WebGL; tanpa PBR, ray-marched shadow, GLB,
  atau ekspor 16-bit. Slider ketinggian/air/garis salju/matahari + erosi meniru kontrol
  inspector yang dideskripsikan publik.
- Alasan: satu berkas offline, tanpa kunci fal/kredit, dan lisensi repo tidak mengizinkan
  menyalin viewer/material aslinya.
- Yang dipertahankan: konsep legenda tetap, lukis→terrain langsung, 4 sampel, pipeline
  6 langkah, ekspor dan penyimpanan seperti README.

## Status fidelitas

**1:1 dengan deviasi tercatat** — alur, modul, dan angka mengikuti README yang dibuka;
mesin terrain demo adalah rekonstruksi prosedural, bukan keluaran NB3/fal/three.js asli.
