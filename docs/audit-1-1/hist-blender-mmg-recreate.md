# Audit 1:1 — hist-blender-mmg-recreate (2026-12-15)

## Bukti
- Sumber artefak lokal `~/workspace/blender-mmg-recreate`: 407 file / 34M,
  63 script Python, 113 JPG di akar (326 rekursif) [VERIFIED hitung ulang].
- `FINAL_RENDER_PROGRESS.md`: final 1920x1080 60fps, 2.998 frame, 49,967 dtk,
  60.601.700 byte di biezz-pc — file MP4 TIDAK ada di VM ini.
- Sheet tertanam demo 900x253 = perkecilan `v31_sheet.jpg` asli 1280x360
  (salinan audit: `docs/screenshots/audit-1-1/hist-blender-mmg-recreate-sumber-artefak.jpg`).
- Hasil: `docs/screenshots/audit-1-1/hist-blender-mmg-recreate-hasil.png` (1200x800).
- Frame referensi video asli tidak disalin ke repo (lisensi musik/lirik).

## Perbedaan
- Layout/teks: demo = halaman histori + sheet asli + canvas alat timing;
  bukan pemutar 5 scene final. Canvas mobil siluet kode, bukan render Blender.
- Warna: cyan `#22d3ee`/magenta `#ec4899` di atas ungu gelap mendekati palet
  dossier (hitam-biru, cyan vs magenta), tetapi jauh lebih datar dari sheet.
- Interaksi/timing: slider offset -60..+60 frame (default -30 = -0,50 dtk,
  sesuai geser v11); lirik contoh 2 dtk/baris, loop 8 dtk — bukan timing
  final 49,967 dtk / 5 scene, dan bukan lirik asli.
- Klaim demo "preview drift 60 fps terverifikasi 121 frame" tidak ditemukan
  buktinya di artefak lokal.

## Perbaikan (slug ini saja)
- Klaim drift diganti angka final tercatat; lirik canvas dilabeli teks contoh
  + loop 8 dtk vs final 49,967 dtk. Dossier ditambah catatan audit.
  Screenshot demo diregenerasi (validator 0 error).

## Deviasi tersisa
Final di biezz-pc belum dibandingkan frame-per-frame di VM; sinkron lirik
butuh telinga Maringai; canvas bukan adegan asli.

## Vonis
**Partial terhalang — bukan 1:1.** Yang terverifikasi: metadata artefak +
sheet asli. Naik kelas hanya setelah final MP4 dibandingkan dengan referensi.
