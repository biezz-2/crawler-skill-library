# Audit 1:1 — shap-e

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (parameter
notebook/kamera/prompt persis; model difusi asli tidak jalan di browser).

## Bukti yang diperiksa
- Dossier `research/shap-e.md`, skill, demo, entri katalog (baca saja).
- Sumber dibuka ulang 2026-12-15: github.com/openai/shap-e — HEAD
  `50131012ee11c9d2617f3886c10f000d3c7a3b43`, MIT, samples persis dossier
  (kursi alpukat, spaceship, cupcake, green boot, penguin, ube cone, dll).
- Screenshot: `docs/screenshots/audit-1-1/shap-e-{sumber,hasil-awal,hasil,hasil-mobile}.png`
  (panel sumber = panel parameter, bukan screenshot situs; Chromium terhalang
  ERR_TUNNEL_CONNECTION_FAILED, dinyatakan di panel).

## Perbedaan ditemukan + perbaikan (hanya slug ini)
1. **Demo rusak total dari file://**: Three.js dimuat sebagai modul ES dari
   `vendor/`; Chrome memblokir modul file:// (CORS), sehingga chip prompt,
   batch, dan panel kode kosong dan panggung jatuh ke poster SVG datar
   (screenshot awal). Diperbaiki: renderer point cloud canvas sendiri —
   proyeksi perspektif, painter depth-sort, fog kedalaman, bayangan kontak —
   tanpa modul ES, jalan offline dari file:// maupun http.
2. Kamera pan dipertahankan persis `create_pan_cameras`: 20 posisi, jarak 4,
   elevasi atan(0,5)=26,57° dari z=[sinθ,cosθ,-0.5], langkah 100 ms/frame
   persis gif_widget; seret orbit tetap bekerja.
3. Mode nerf = titik bulat lunak; stf = titik kotak keras (sebelumnya hanya
   ganti material Three.js). Denoising 64 langkah Karras, batch 4, guidance
   15,0 (gambar 3,0), ekspor .ply/.obj tetap.
4. `vendor/three.module.min.js` tidak lagi dirujuk demo (berkas dibiarkan,
   tidak dihapus); teks atribusi diperbarui jujur.

## Deviasi tersisa
- Bentuk point cloud prosedural per prompt resmi, bukan keluaran text300M;
  guidance memetakan kekasaran permukaan, bukan CFG sungguhan.
- Ekspor titik berwarna, bukan mesh segitiga tri_mesh() marching cubes.
- Prompt demo 6 dari 9 sorotan README (tanpa pesawat pisang, kursi pohon,
  bowl of vegetables) — tercatat, bukan diklaim lengkap.

## Verifikasi
- Screenshot hasil: kursi alpukat point cloud 11.040 titik, kamera pan 18/20,
  langkah denoising berjalan; mobile 390px utuh. JS node --check lolos.
- validate.py OK 0 error, 22 tests OK. catalog.json tidak diubah, tidak commit.
