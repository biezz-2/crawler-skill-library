# Dossier: Rekreasi Blender MMG

Sumber dibuka 2026-12-15: blender-mmg-recreate/ANALISIS_FRAME_BY_FRAME.md, REFERENSI_DETAIL.md, FINAL_RENDER_PROGRESS.md, v31_sheet.jpg dilihat, hitung file (407 file/34M, 63 script Python, 113 JPG).

## Bahan persis
Referensi: rekaman layar 1920x1080 30fps 51,62 dtk, panel video final 49,958 dtk 1.199 frame @24fps; frame diekstrak tiap 0,5 dtk (103) + scene-score ffmpeg. 5 scene: S01 Payphone Alley f0-317, S02 Car Tunnel 318-671, S03 Chrome DJ/Neon Rings 672-937, S04 Rooftop City/Heli 938-1115, S05 Ending 1116-1198. Palet hitam-biru malam, cyan #19d3da-ish vs magenta, merah hanya lampu belakang; teks 3D chrome extrude di ruang scene pop ±6-12 frame mengikuti lirik; kamera orbit/push/Dutch ±10-30°, whip-pan, flash putih transisi; motion blur shutter 0,5, DOF ±f/2,0.
Aset: Poly Haven CC0 (korean_public_payphone_01, boombox, HDRI shanghai_bund) via API publik; mobil/heli/robot/gedung/terowongan/teks prosedural bpy di v1, mobil Lambo kemudian. File .blend di biezz-pc `C:\Users\attab\Documents\MMG_Recreate\` (v11 sumber final).

## Parameter render final (tercatat, biezz-pc)
1920x1080 60fps Eevee 64 samples, 2.998 frame PNG (6.035.318.749 B), segmen S01 1-795 ±65m, S02 796-1680 3j32m, S03 1681-2345 2j57m, S04 2346-2790 2j29m, S05 2791-2998 46m (13-14 Des 2026); encode MMG_final_1080p60.mp4 60.601.700 B 49,967 dtk AAC 44,1kHz stereo. Benchmark S03 ±12,5 dtk/frame.

## Lisensi
Render/preview milik Maringai; Poly Haven CC0; musik/lirik referensi milik penciptanya — jangan terbitkan final sebagai karya orisinal penuh.

## Tidak terverifikasi / deviasi
Final MP4 TIDAK ada di VM ini, hanya tercatat FINAL_RENDER_PROGRESS.md — status parsial jujur. Sinkron lirik penilaian telinga Maringai, bukan still. Demo kini memakai sheet render asli v31 kecil, bukan canvas prosedural.
Status fidelitas: partial terhalang (final di biezz-pc, belum dibandingkan di VM).

## Audit 1:1 2026-12-15
Artefak lokal diverifikasi ulang: 407 file / 34M, 63 script Python, 113 JPG
di akar (326 JPG rekursif). Sheet tertanam di demo 900x253 adalah perkecilan
v31_sheet.jpg asli 1280x360. Klaim demo "preview drift 60 fps terverifikasi
121 frame" tidak ditemukan buktinya di artefak dan diganti angka final
tercatat (2.998 frame); lirik canvas dilabeli teks contoh 2 dtk/baris.
Final MP4 tetap tidak ada di VM; perbandingan frame final-vs-referensi dan
sinkron lirik tetap terhalang (biezz-pc + telinga Maringai).

## Gelombang 3 histori 2026-12-16
Demo dibangun ulang jadi berkas bukti gelap neon: banner partial, preview render asli lokal S01–S04 tertanam, timeline 5 scene klik-able (S05 tanpa preview lokal terpisah dinyatakan), statistik final tercatat, alat geser timing −30 frame. Canvas siluet karangan dan templat krem dibuang. biezz-pc tidak disentuh; status tetap partial terhalang, sinkron lirik menunggu telinga Maringai.
