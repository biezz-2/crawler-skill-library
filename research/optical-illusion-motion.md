# Deep Dive — Ilusi Optik Gerak (@Elizaveta_ai)

Status fidelitas: **partial terhalang** — mekanisme kini teridentifikasi
(form-from-motion) dari liputan sekunder yang sepakat, tetapi video/frame
penulis tidak ditonton dan tidak disalin; siluet dan parameter demo
buatan sendiri, bukan rekonstruksi 1:1.

## Sumber yang benar-benar dibuka

- [VERIFIED 2026-12-15] https://gpt6-3-library.vercel.app/data.json
  (updated 2026-12-13). Item @Elizaveta_ai (Elizaveta Zabrodskaya),
  2026-12-12 21:58, motion/other, judul "This is wild.", deskripsi
  terpotong: "GPT-6.3 Astra shotted this viral optical illusion.
  Pause the video. The dog disappears", prompt kosong, durasi
  14,1 dtk, 1206×1106, views 9.209.259, likes 49.321 (angka situs).
  Cek ulang langsung 2026-12-16 gagal di sisi tool browser
  (browser-service error) — bukan bukti situs mati; metadata di atas
  dari pembukaan 2026-12-15 + audit docs/audit-1-1/.
- [VERIFIED via pencarian 2026-12-16, liputan sekunder sepakat]
  Mekanismenya **form-from-motion / motion-defined form**: anjing
  (dilaporkan berlari) hanya terlihat saat video berjalan, tersusun
  dari ribuan bentuk/garis warna-warni yang bergerak; saat jeda,
  garis-garis itu menyatu jadi noise dan anjing hilang. Warna/terang
  bukan pembeda — perbedaan gerak figur vs latar yang bekerja.
  Sumber: vibetools.net/posts/gpt-6-3-astra-video ("dog visible only
  in motion"), worldattention.com (2026-12-13, "motion-defined
  perception", "thousands of moving colored shapes"),
  gogi.co.in (2026-12-13, "shape made from randomly distributed
  dots can become recognizable when those dots move together"),
  colaskill.com/posts/x-2131841074440118479 ("running dog",
  "trick lives in the difference between frames"), deskripsi
  youtube.com/watch?v=fGyd5TCk8xc (garis pembentuk anjing berorientasi/
  bergerak sedikit berbeda dari latar). Angka views/likes antar
  liputan berbeda (snapshot waktu berbeda) — tidak dipakai.
- [VERIFIED via hasil pencarian 2026-12-15] Mekanisme pendukung:
  rotating snakes / peripheral drift
  (opticalwonderful.com illusions/motion), Kitaoka & Ashida 2003,
  Fraser & Wilcox 1979, Faubert & Herbert 1999, mikrosakade
  Otero-Millan dkk. 2012; Backus & Oruç, Journal of Vision 2005;
  motion aftereffect (adaptasi neuron arah).
- [GUESS — tidak terverifikasi] Prompt persis, pose/ras anjing
  penulis, palet, jumlah elemen, dan pola gerak persisnya (apakah
  siluetnya ikut berlari, apakah latar diam/bergerak).

## Bahan persis

Metadata item + deskripsi mekanisme liputan sekunder di atas.
Tidak ada frame, gambar, atau prompt penulis yang diambil/disalin.

## Parameter demo (terukur dari demo sendiri, 2026-12-16)

- Canvas 920×560 prosedural offline, 4 ilusi; ilusi utama baru:
  **anjing form-from-motion**.
- Anjing: siluet gabungan 9 poligon buatan sendiri (badan, kepala,
  moncong, telinga runcing, ekor, 4 kaki menekuk), 2.800 segmen
  garis (panjang 10–20 px, lebar 4–6,5 px, palet 10 warna, seed
  mulberry32 20261216) ditabur merata; warna/sudut/ukuran tidak
  bergantung posisi dalam/luar siluet. Segmen dalam siluet bergeser
  sinus horizontal serempak (amplitudo 18 px, periode 1,6 dtk);
  segmen latar amplitudo+periode sama, arah+fase acak. Kontrol:
  Jeda/Putar, Tampilkan siluet, Bukti warnai arah gerak, slider
  kecepatan 0,4–2,2×. prefers-reduced-motion: mulai terjeda.
- Bukti terukur: frame diam tidak menunjukkan anjing (inspeksi
  visual frame deterministik ?embed=1&frame=400); mode warnai arah
  gerak memunculkan siluet utuh satu warna (frame=200); prototipe
  Python algoritma sama: cakupan piksel terang dalam siluet 0,337
  vs luar 0,318 (setara = kamuflase statis), 405/2.800 segmen di
  dalam siluet. Selisih dua frame sengaja tidak mengungkap anjing
  (latar bergerak sama besar) — yang membedakan koherensi arah.
- MP4 `demos/optical-illusion-motion/example.mp4`: 920×560, 20 fps,
  160 frame, 8,0 dtk, 5,48 MB — capture frame deterministik demo
  sendiri: 0–4 dtk bergerak, 4–6 dtk jeda (frame jeda identik
  md5), 6–8 dtk bergerak lagi.
- Pendukung (tetap dari versi sebelumnya): drift 6 cincin × 3 gelang
  × 28 segmen ramp sawtooth 7 langkah + slider kontras 15–100% +
  balik/simetris; 4 nada 12 cakram × 3 gelang × 16 segmen nada
  #111111/#2e4a8a/#ffffff/#f2e39a; aftereffect 6 gelang × 24 sektor
  adaptasi 15,0 dtk + tombol Berhenti.
- Peringatan fotosensitivitas tampil sebelum canvas.
- screenshot.png disegarkan via scripts/demo_screenshots.py
  (1200×800, 182 KB); cek mobile 390×844 bersih tanpa overflow.

## Lisensi

Karya @Elizaveta_ai dan rotating snakes asli Akiyoshi Kitaoka tidak
disalin; siluet, palet, dan susunan digambar sendiri dari prinsip
form-from-motion + literatur publik, dengan atribusi.

## Yang tidak terverifikasi

- Frame/pose/palet/pola gerak persis video penulis.
- Kekuatan efek per penonton (bergantung mata, ukuran, jarak);
  persepsi anjing saat bergerak belum diuji ke mata manusia lain
  selain inspeksi mode bukti arah gerak.

## Deviasi dari 1:1 + alasan

1. Siluet anjing diam, garisnya yang bergerak serempak; anjing
   penulis dilaporkan berlari — pose/animasi persisnya tidak
   diketahui tanpa menyalin karyanya.
2. Palet/jumlah garis/amplitudo buatan sendiri mengikuti deskripsi
   "ribuan garis warna-warni", bukan pengukuran frame penulis.
3. Tiga mekanisme pendukung bukan bagian video penulis; dipertahankan
   sebagai konteks persepsi, dinyatakan terbuka di demo.
4. Adaptasi aftereffect 15 dtk (literatur sering 20–30 dtk).

## Status fidelitas

**partial terhalang** — sebab persis: sumber primer hanya metadata
terpotong tanpa prompt; mekanisme terkorroborasi liputan sekunder,
tetapi frame penulis tidak terjangkau dibandingkan tanpa menyalin
karyanya. Katalog (description_id/flow/materials) masih menyebut
versi tiga mekanisme — perlu diperbarui parent, tidak diedit di sini.
