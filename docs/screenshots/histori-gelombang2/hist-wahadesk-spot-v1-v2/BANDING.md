# Banding demo hist-wahadesk-spot-v1-v2 — histori gelombang 2

Tanggal: 2026-12-16. Sumber: `~/workspace/your_files/motion-design-test/`
(`wahadesk_10s.mp4`, `wahadesk_10s_v2.mp4`, `README.md`, `render.py`,
`render_v2.py`, `stills/`, `stills_v2/`). RADS tidak disentuh.

Verifikasi ulang artefak hari ini: v1 836.453 byte SHA-256
`f20d1aef3ce9c20ddcdd0156a02b4602375e21fa23c7c553964849942103d459`,
v2 5.287.007 byte SHA-256
`190cab9fd5a7bc8d678207f3b932f4ec5b1aed7dfc463a6ee918f78362affe12` —
keduanya cocok README, 1920×1080 60fps 600 frame 10,000 dtk, decode
penuh bersih. Frame diekstrak dari file final dan diperiksa visual
(v1 0,5/2,5/3,8/5,5/6,4/9,2; v2 0,4/2,3/4,0/7,0/7,9/8,6/9,6).

Provenance nama: semua nama di frame berasal dari konstanta hardcoded
`render.py:179-182` / `render_v2.py:209-212` — Grup Demo Komunitas,
Andi Contoh, Rani Contoh, Grup Pengembang Demo. Berlabel Demo/Contoh,
tanpa nomor telepon, bukan kontak asli. Jendela chat kedua spot memang
prosedural Pillow; UI WahaDesk asli headless baru masuk v5/v7 sehingga
memakainya di entri ini justru menyimpang dari artefak histori.

## Vonis demo lama: mock generik yang salah isi

- `00-sebelum-screenshot-lama.png` — screenshot lama menangkap transisi
  setengah: jendela ghost di belakang bubble "Halo! 👋" (aslinya bubble
  hijau titik tiga tanpa teks/emoji).
- V1 digambar di panggung gelap padahal aslinya terang krem dot-grid;
  headline asli "WhatsApp di desktop, tanpa terasa berat." tidak ada.
- Nama/pesan karangan: "Sari Contoh", "Grup Demo", "Halo! Aplikasi chat
  desktop-nya sudah jadi?" — tidak ada di artefak (asli: "Sudah coba
  versi desktopnya?" / "Baru saja kupasang." / "Sudah. Jauh lebih
  ringan.").
- End card hijau polos "Ringan. Native. Gratis." (asli gelap, bubble +
  centang tergambar, "Ringan. Native. Siap dipakai." + URL). Bento v2
  salah bentuk/posisi (asli tiga kartu bertumpuk di kiri). Timing kasar
  bukan beat sheet; frame asli hanya dua gambar kecil di bawah; tidak
  ada scrub, banding, atau bukti hash/probe.

## Demo baru

Pemutar canvas 1280×720 (ruang desain 1920×1080) yang menjalankan ulang
beat kedua spot mengikuti beat sheet README artefak, identitas
krem/hijau halaman dipertahankan.

1. **V1 terang** — dot grid + lingkaran garis, bubble titik tiga pop
   overshoot, morph jadi jendela chat prosedural (header teal Grup Demo
   Komunitas, sidebar 4 kontak generik ber-ellipsis, pesan persis),
   headline terungkap mask, ketik per karakter di composer, kursor
   quintic klik 3,80 (frame 228) + ripple, bubble terbang melengkung,
   mendarat squash, centang abu→biru, chip fitur stagger
   (Engine whatsmeow tertanam / WAHA Local / Remote / Native Windows ·
   Rust), wipe diagonal 4 bidang hijau 7,30–8,19, end card gelap
   bubble+centang tergambar + wordmark per huruf.
2. **V2 gelap + kamera** — pull-back pembuka, follow-zoom ke tombol
   kirim, klik tepat 4,00, pull-back + slow push, badge unread "3",
   typing indicator, kartu bento hidup (pulse ring engine, toggle WAHA
   Local/Remote bergeser, odometer 25 MB), wipe 7,50–8,30.
3. **Banding v1|v2** — belah layar pada detik yang sama, pembelah
   digeser; terang vs gelap terlihat berdampingan.
4. **Transport nyata** — putar/jeda, dari awal, scrub 0–10 dtk dengan
   hitungan frame (t×60), kecepatan 0,25/0,5/1×, chip beat klik-lompat
   per versi, suara WebAudio sintetis (v1 SFX pop/tap/klik/stamp/chime;
   v2 musik bed 120 BPM Am-F-C-G, klik di beat 4,00) dengan tombol mute.
5. **Strip frame asli** — 10 frame diekstrak dari MP4 final (480px,
   tertanam base64), klik melompat ke detik+versi itu untuk membanding
   rekonstruksi vs asli. Panel bukti hash/probe, provenance nama, vonis
   slop v2, dan deviasi jujur di halaman.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama (bubble "Halo!", jendela ghost).
- `01-desktop-v1-terkirim.png` — v1 5,60 dtk frame 336, chip fitur, centang biru.
- `02-desktop-v2-bento.png` — v2 7,00 dtk, kartu bento + badge unread.
- `03-desktop-banding.png` — banding split 50% pada 5,60 dtk.
- `04-desktop-v2-zoom-klik.png` — v2 4,05 dtk follow-zoom klik.
- `05-mobile-390-v1.png` — mobile 390px.
- `06-desktop-endcard-v1.png` — end card 9,40 dtk.
- `demos/hist-wahadesk-spot-v1-v2/screenshot.png` diperbarui 1200×800 via
  `scripts/demo_screenshots.py hist-wahadesk-spot-v1-v2` (50 KB, bubble
  titik tiga v1).

## Verifikasi (Chromium headless shell, CDP, simulasi klik penuh)

- Putar 1,6 dtk → waktu maju ke 1,68/frame 100; jeda berhenti.
- Ganti v2 → info berubah; klik chip beat "4,00 klik di beat" → 4,01
  frame 240.
- Banding aktif (class panggung), pembelah digeser ke 30% → garis di 30%.
- Klik frame strip v2 7,00 → lompat 7,00 frame 420 mode v2; scrub 920 →
  9,20 frame 552.
- Overflow horizontal 1440px = −15 (selisih scrollbar); konsol bersih,
  tanpa error/exception.
- Screenshot desktop + mobile diperiksa visual sendiri; cacat pertama
  (headline tertutup jendela, nama sidebar terpotong tanpa ellipsis,
  centang menimpa teks) ditemukan dan diperbaiki sebelum final.

## Deviasi

1. Canvas rekonstruksi beat, bukan MP4 asli: partikel/grain/vignette v2
   disederhanakan, font Segoe UI/Roboto menggantikan Noto Sans.
2. Suara WebAudio pendekatan, bukan trek AAC asli; rasa timing/suara di
   telinga manusia tetap belum terverifikasi.
3. Timing v2 selain klik 4,00 dan stamp 4,75 (dari README) dibaca dari
   frame final (morph/stagger/wipe), bukan dari kode render_v2.py baris
   demi baris.
4. UI asli WahaDesk headless sengaja tidak dipakai: artefak v1/v2
   prosedural, UI asli baru v5/v7 di luar entri ini. RADS tidak disentuh.
5. V2 dipertahankan apa adanya termasuk gaya yang dinilai Maringai AI
   slop — histori, bukan acuan gaya.

Status fidelitas: **1:1 dengan deviasi tercatat** — beat, teks, nama
generik, warna panggung, dan end card mengikuti frame final; sisanya
deviasi di atas. `data/catalog.json` tidak diedit; tidak commit/push/deploy.
