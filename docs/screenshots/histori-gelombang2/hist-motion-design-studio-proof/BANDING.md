# Banding demo hist-motion-design-studio-proof — histori gelombang 2

Tanggal: 2026-12-16. Sumber: `~/workspace/motion-design-studio/` — proof.mp4
(2.154.725 byte, H.264 960×540 30fps, 10,000 dtk, AAC 48 kHz stereo,
SHA-256 `d0da072c6f4bad58b1b3728e66725561231a5635b9d727b82bd6f7dc2f2d5e66`),
5 frame QA PNG, contact-sheet.png (458.085 byte), INPUT-YANG-DIBUTUHKAN.md,
brand-template.json (336 byte). Diverifikasi ulang hari ini: ffprobe, sha256,
loudnorm (−16,71 LUFS, true peak −1,17 dBFS, LRA 7,90 LU) — cocok dossier.
Tanpa URL publik, tanpa nama WhatsApp asli, isi video contoh bawaan skill
(brand "Loopkit").

## Vonis demo lama: pemilih frame statis, geraknya tidak pernah diputar

- `00-sebelum-screenshot-lama.png` — demo lama (142.449 byte) menampilkan
  5 frame QA asli sebagai thumbnail; klik hanya menukar gambar besar.
  Untuk entri yang buktinya adalah *video motion*, demo tidak memutar
  gerak, timing, maupun suaranya sama sekali. Dossier lama sendiri
  mencatat deviasi "gerak tidak diputar di demo".
- Label adegan lama kurang tepat: 3,5 dtk disebut "produk", 5,0 dtk
  "checkout", 6,9 dtk "struk" — padahal 3,5 sudah kartu produk + tombol
  Buy now, 5,0 sudah "Sold." + struk turun, 6,9 stempel PAID + koin
  (dicek dari frame asli + frame tambahan t=0,2/2,2/3,0/4,2/5,8/7,8/8,6).

## Demo baru

Identitas krem/hijau demo lama dipertahankan. Demo kini menjalankan proof-nya:

1. **Pemutar proof asli** — salinan proof.mp4 dikompresi ulang 640×360
   H.264 CRF 30 + AAC 64 kbit/dtk (292.784 byte) dan ditempel base64
   (halaman total 455.103 byte) agar demo mandiri tanpa file samping.
   Dimuat sebagai Blob URL: seek pada data-URI mp4 di Chromium terbukti
   menghasilkan frame hitam saat pengujian, Blob URL seek-nya bersih.
   Kontrol: putar/jeda (klik video juga), scrub timeline, ±1 frame
   (1/30 dtk), ulang, bisu, kecepatan 0,25×/0,5×/1×, readout posisi
   detik + nomor frame /300 + nama adegan berjalan.
2. **Penanda + thumbnail adegan QA** — 5 titik QA asli (1,4/3,5/5,0/6,9/9,2)
   jadi garis oranye di timeline dan thumbnail dari frame PNG asli
   (diperkecil 320×180 JPEG). Klik thumbnail: video melompat ke detik itu
   dan berhenti; thumbnail aktif menyala mengikuti posisi putar.
3. **Banding piksel nyata** — tombol "Bekukan frame ini & bandingkan"
   menangkap frame video saat ini ke canvas, menampilkannya berdampingan
   dengan frame QA asli terdekat, dan menghitung selisih piksel rata-rata
   di browser. Terukur di 6,9 dtk: **3,18/255** (posisi sama persis;
   sisa dari kompresi ulang + perkecilan thumbnail).
4. **Formulir input brand** — langkah berikut yang dulu tertahan
   (INPUT-YANG-DIBUTUHKAN.md) dijalankan sebagai penyusun konfig:
   5 input wajib + teks video, progres kelengkapan, JSON persis format
   brand-template.json yang bisa disalin. Halaman tidak me-render dan
   tidak mengirim apa pun; dinyatakan eksplisit di halaman.
5. Tabel data proof diperbarui (SHA-256, bitrate, LRA, rentang ukuran
   frame QA, spesifikasi salinan putar) + peringatan dokumen basi +
   catatan brand-template.json bukan brand Maringai. Tautan dalam:
   `#t=6.9`, `#t=6.9&compare=1`, `#contoh=1`, `#putar=1`.

Verifikasi: screenshot desktop/mobile di folder ini; putar otomatis
terbukti maju (posisi 0,440 dtk di bawah virtual-time headless);
banding 6,9 dtk 3,18/255 terbaca dari DOM hasil render headless.

## Deviasi jujur

- Yang diputar **bukan file asli 960×540** melainkan salinan 640×360
  CRF 30 (292.784 dari 2.154.725 byte): gerak, timing 300 frame, dan
  suara sama; detail piksel turun (terukur 3,18/255 di titik QA 6,9).
  File asli tetap di `~/workspace/motion-design-studio/proof.mp4`.
- Thumbnail adegan adalah frame QA asli yang diperkecil ke JPEG 320×180,
  bukan PNG aslinya.
- Aksen default formulir FF4D00 hanya pendekatan warna oranye proof;
  konfig asli proof tidak tersimpan di folder artefak, jadi nilai aksen
  persisnya tidak diketahui. Contoh `#contoh=1` memakai teks bawaan
  proof (Loopkit dst), berlabel contoh, bukan brand Maringai.
- Render wide 1920×1080 + tall 1080×1920 60fps tetap belum dibuat;
  formulir hanya menyusun konfig, render tetap pekerjaan skill-nya.
- Isi video contoh bawaan skill pihak ketiga; jangan diterbitkan
  sebagai brand sendiri.

Status fidelitas usulan: **1:1 dengan deviasi tercatat** (proof asli
diputar utuh 10 dtk dengan suara; deviasi hanya resolusi/kompresi
salinan putar + thumbnail perkecilan, keduanya terukur dan dinyatakan).

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama (pemilih frame statis).
- `01-desktop-6,9-banding-qa.png` — berhenti di 6,900 dtk frame 207,
  frame beku vs frame QA asli berdampingan, selisih 3,18/255.
- `02-desktop-konfig-contoh.png` — formulir contoh bawaan 5/5 terisi,
  JSON konfig tersusun.
- `03-mobile-390.png` — mobile 390px di 3,500 dtk, tanpa overflow.
- `demos/hist-motion-design-studio-proof/screenshot.png` diperbarui
  1200×800 via `scripts/demo_screenshots.py hist-motion-design-studio-proof`
  (91 KB).
