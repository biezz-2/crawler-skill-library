# Audit 1:1 — nb3-pixel-character-craft (2026-12-15)

## Bukti
- Sumber sah dibuka ulang: github.com/cayden970207/nb3-pixel-character-craft
  via crawl, commit `3a37fe5` (sama dossier), V2 v2.0.0 [VERIFIED]:
  12 Style Starter kartu 512×512 `#FF00FF`, 28 sheet manekin IK CC0
  1.184 frame, iso8 5 kanonik gold + 3 cermin mint (hemat 37,5%),
  studio_64 sel 64 tinggi 54–59px ~2,7 kepala, side2 180 ms/frame
  bounce 1px outline `#000000`, anggaran pilot 2 / topdown4 3 /
  iso8 5 / side2 1 panggilan.
- Screenshot GitHub GAGAL: `ERR_TUNNEL_CONNECTION_FAILED`.
  `nb3-pixel-character-craft-sumber.png` = kartu bukti berlabel.
- Hasil: `-hasil.png` (S frame 1/8), `-frame-ne.png`,
  `-frame-nw-cermin.png`, `-strip.png` (strip 8 frame
  Contact-Down-Passing-Up ×2, 1200×1500).
- Timing sprite: walk default 150 ms/frame (slider 60–320),
  bob gait [0,1,0,−1]×2, ayunan kaki ±4,8 unit, angkat tumit
  per frame; side2 180 ms/frame dicatat sebagai parameter repo.

## Perbedaan ditemukan
- **Bug arah**: NE ditandai cermin (mint) di data demo padahal NE
  kanonik gold — kompas menampilkan "Arah NE — cermin otomatis".
- Arah cermin digambar ulang aproksimasi, bukan flip kanoniknya.
- Arketipe hanya mengubah label/skala: proporsi kepala
  1,8/2,2/2,7/3,7 tidak benar-benar digambar.
- Karakter lama kotak kasar, kaki tertutup robe, gait strip nyaris
  tak terbaca; karakter terpotong di viewport 800px; hint keyboard
  WASD/QEZC tidak tertulis.

## Perbaikan (slug ini saja)
- NE = kanonik gold; NW/W/SW digambar flip sejati NE/E/SE
  (aturan auto-mirror `assemble_sheet.py`).
- Proporsi kepala per arketipe digambar nyata; sprite digambar
  ulang: outline, poni berlapis+highlight, mata jewel, sabuk/rok,
  lengan siku menekuk, sepatu + heel-lift, bayangan.
- Canvas 640×400, karakter utuh di 1200×800; lantai/grid diredam;
  hint keyboard tertulis; deep-link `?dir=&arch=&frame=&magenta=1`.
- `screenshot.png` diregenerasi; validator 0 error.

## Deviasi tersisa
Karakter prosedural kami, bukan starter/manikin CC0 repo dan bukan
hasil restyle NB3 (tanpa panggilan model berbayar); gait pendekatan
bob+scissor, bukan mesin IK V5.2; viewer WASD sandbox + extractor
tidak direkreasi. Klaim leak 0,00%/head-boil <1% tetap klaim penulis.

## Vonis
**Parameter/alur/kompas 1:1 terverifikasi** (termasuk perbaikan bug
NE); **visual karakter orisinal**, bukan pixel-identik aset repo.
Label katalog sah dengan pengertian itu.
