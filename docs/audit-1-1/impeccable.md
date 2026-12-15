# Audit 1:1 — impeccable

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat**
(token, 24 perintah, contoh typeset, dan katalog slop persis
sumber resmi; antarmuka contoh buatan sendiri berbahasa Indonesia).

## Bukti
- Sumber sah dibuka ulang: https://impeccable.style/ ("Detects
  and removes AI slop", 63 checks, typeset + refine fader + tiga
  temuan, 4 tells berakhir 0 detector findings),
  https://impeccable.style/docs, dan
  https://github.com/pbakaus/impeccable (HEAD `92667ef`,
  Apache-2.0). Pro/Team berbayar tidak dibuka; detector asli
  tidak dijalankan (butuh instalasi engine).
- Screenshot: [sumber](../screenshots/audit-1-1/impeccable-sumber.png)
  (kartu bukti; live gagal `ERR_TUNNEL_CONNECTION_FAILED`) ·
  [hasil](../screenshots/audit-1-1/impeccable-hasil.png) 1280×900
  dengan `?fader=100` (keadaan bersih) ·
  [mobile](../screenshots/audit-1-1/impeccable-hasil-mobile.png).
  Hasil disalin ke `demos/impeccable/screenshot.png`.
- Uji: DOM headless `?fader=100` menampilkan "0 temuan";
  `node --check` OK.

## Perbedaan ditemukan
1. Meta header terpotong di kanan pada 1200 px dan 390 px
   (tautan GitHub tidak utuh); titik wordmark mepet tepi.
2. Repo sudah bergerak dari `f62fb69` ke `92667ef` (197 rilis);
   versi paket terbaru tidak terverifikasi dari sumber primer
   pada audit ini, jadi label 4.13.8 harus dibaca sebagai versi
   dossier, bukan versi terkini.
3. Dua taksonomi resmi: README Steer/Review/Finish/Iterate
   live/Plan (23 + `craft` deprecated = 24, diikuti demo) vs
   docs Create 2 / Evaluate 2 / Refine 8 / Simplify 3 /
   Harden 4 / System 5. Bukan kesalahan demo, tapi wajib dicatat.
4. Katalog (tidak boleh diedit di tugas ini): `license` masih
   "Belum terverifikasi" dan deskripsi menyebut lisensi belum
   terverifikasi, padahal Apache-2.0 terverifikasi.
   **Perlu diperbaiki pemilik katalog.**

## Perbaikan (slug ini saja)
- Header membungkus rapi di desktop/mobile; kata "rilis" emas
  kinpaku-deep (token resmi, emas sebagai perhiasan); specimen
  lebih tinggi agar daftar status tidak mepet; fader menerima
  `?fader=0..100` untuk QA/screenshot.
- Dossier mencatat HEAD baru + dua taksonomi. Katalog tidak
  diedit, tidak commit.

## Deviasi tersisa
- Bukan salinan halaman impeccable.style; fader crossfade,
  bukan interpolasi specimen asli; font Avenir Next diganti
  stack + Albert Sans; detector asli belum dijalankan pada demo.
- Screenshot sumber live belum ada (tunnel gagal).

## Vonis
**1:1 dengan deviasi tercatat.** Sistem "Paper and Instruments"
terasa utuh dan anti-slop-nya ditunjukkan, bukan diklaim.
Blocker naik kelas: jalankan detector asli pada demo dan
perbaiki lisensi katalog.
