# Audit 1:1 — video-understanding-handwriting (2026-12-15)

## Bukti
- Sumber galeri dibuka ulang: gpt6-3-library.vercel.app (Astra Gallery)
  terbaca 2026-12-15 08:56 UTC; `data.json` gagal 429 dan tidak diulang
  sesuai aturan rate-limit. Metadata item @_wangbooth (16,8 dtk, 1280x800)
  dari dossier riset pagi yang sama.
- Video penulis tidak ditonton ulang frame-per-frame dan tidak disalin
  (milik @_wangbooth); screenshot sumber item tidak dibuat.
- Hasil: `docs/screenshots/audit-1-1/video-understanding-handwriting-hasil.png`
  + frame 1200ms/7000ms (1200x800; frame headless hampir identik karena
  virtual-time + offset mulai -5,6 dtk di kode).

## Perbedaan
- Bug hitungan: demo/dossier mengaku 5 goresan, kode sebenarnya 6
  (P1+E2+N1+A2). Panel tebakan menampilkan huruf E/A setelah goresan
  pertama, sebelum huruf utuh.
- Layout/warna: kertas `#fffdf4`, tinta `#23201a`, aksen `#c2410c`/teal
  `#0f766e` orisinal; tampilan video sumber tidak dibandingkan.
- Timing: 1,5 dtk/goresan + jeda 0,42 dtk = total 11,52 dtk vs video item
  16,8 dtk; kata PENA + keyakinan 86/78/91/57% karangan berlabel.
- Angka benchmark (manusia >80%, model <10%; Pentelligence 78,4%/98,3%)
  sesuai dossier bersumber; klaim item + model galeri belum terverifikasi.

## Perbaikan (slug ini saja)
- Hitungan 5→6 goresan di demo + dossier; panel hanya menampilkan huruf
  setelah semua goresannya selesai. Screenshot diregenerasi (validator 0 error).

## Deviasi tersisa
Simulasi konsep, bukan rekaman/inferensi model; kata, transkrip, dan
kondisi rekaman sumber tidak diketahui.

## Vonis
**Bukan 1:1 dan bukan bukti kemampuan model** — rekonstruksi pola inferensi
+ batas verifikasi, sesuai label demo. Klaim sumber tetap belum terverifikasi.
