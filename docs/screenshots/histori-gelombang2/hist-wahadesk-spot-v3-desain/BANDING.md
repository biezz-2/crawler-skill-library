# Banding demo hist-wahadesk-spot-v3-desain — histori gelombang 2

Tanggal: 2026-12-16. Sumber: `~/workspace/your_files/motion-design-test/design_v3/`
(`DESAIN_V3.md`, `storyboard_v3.png`, `production/stills/contact.png`) dan
`~/workspace/your_files/motion-design-test/wahadesk_15s_v3.mp4`.
Dijauhi sesuai spek: `production/wahadesk_ui_asli.png` (provenance belum
terbukti) dan `reference/fuckscales_ref.mp4` (grammar ditiru, aset/brand tidak
disalin). RADS tidak disentuh.

Verifikasi ulang artefak hari ini: final 5.694.562 byte, 1920×1080@60,
900 frame, 15,000 dtk, AAC, SHA-256
`0e7b4d410056f9a413c18392ff5116fe9372bc3b1838873fed27ede067d98e0a` — cocok
dossier. Visual `production/wahadesk_v3_visual.mp4` SHA awalan `4d22bff4`.
Storyboard (1920×1740, 571.207 byte) dan contact stills diperiksa visual:
bersih, tanpa nama/nomor WhatsApp, semua teks generik produk
(WahaDesk/Klien native/Local/Remote/Rp0/Bukti kirim).

## Vonis demo lama

- `00-sebelum-screenshot-lama.png` — halaman krem generik template histori
  (`#f5efe3`/serif Georgia/hijau `#166534`), bukan palet v3 persis
  `#F2F1EE`/`#161616`/`#12B860` dan bukan grotesk tracking rapat.
- Adegan statis per beat (kartu `#16a34a`, resi, stempel) tanpa panggung
  16:9, tanpa fungsi waktu, tanpa play/scrub/readout frame, tanpa caption
  VO, tanpa tabel sinkron, tanpa strip pembanding frame asli.
- Tidak ada kritik v4 (transisi terlalu cepat, struk→UI chat, VO bukan
  Gemini) di halaman.

## Demo baru

Panggung canvas 16:9 (1280×720) frame fungsi murni `t` 0–15 dtk, palet dan
grammar v3 persis, satu kartu hijau terlacak berubah peran antar beat:

1. **0–2,5 hero** — kartu zoom dari dekat, headline "Ringan. Native."
   ter-mask naik, scribble aksen, orbit ring.
2. **2,5–4,5 fan** — Local `#B9C9FF` ("Engine tertanam") dan Remote
   `#C5F98A` ("WAHA server") menyebar di belakang hero.
3. **4,5–7 panel unduh** — panel putih, kartu mengecil masuk kiri,
   WahaDesk/Klien native/Rp0, tombol "Unduh gratis ↗" hitam→hijau,
   kursor klik ±6,3 + ripple.
4. **7–10 bukti kirim** — sapuan lingkaran aksen, headline "Terkirim.",
   struk tercetak dari celah (Bukti kirim, WahaDesk Rp0, barcode),
   stempel TERKIRIM mendarat overshoot ±9,15, confetti hemat.
5. **10–12,5 "25 MB."** — counter naik, dua baris bukti kecil.
6. **12,5–15 end card** — wipe hijau penuh, mark asterisk putih,
   wordmark, "Ringan. Native. Gratis.", github.com/biezz-2/wahadesk.

Transport: play/pause, awal, scrub 0–15 dtk, readout `t` + frame @60
(/900), deep-link `?t=`, tombol beat = seek. Caption VO karaoke per kata
mengikuti naskah ±30 kata `DESAIN_V3.md`; tabel sinkron visual/VO/SFX
menyorot baris beat aktif. Strip storyboard pembanding: 8 frame asli
diekstrak dari MP4 final (1,8/3,4/5,8/6,45/8,6/9,4/11,8/14,2 — titik
stills produksi), klik = lompat ke detik itu. Panel kritik v4 jujur dan
bukti terukur/deviasi di halaman.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama template krem generik.
- `01-desktop-hero.png` — 1,80 dtk frame 108.
- `02-desktop-fan.png` — 3,40 dtk frame 204, fan Local/Remote.
- `03-desktop-panel-klik.png` — 6,45 dtk frame 387, tombol hijau + kursor.
- `04-desktop-struk-stempel.png` — 9,40 dtk frame 564, stempel TERKIRIM.
- `05-desktop-25mb.png` — 11,80 dtk frame 708.
- `06-desktop-endcard.png` — 14,20 dtk frame 852.
- `07-mobile-390-hero.png` — mobile 390px.
- `08-desktop-tabel-strip-contact.png` — tabel sinkron (baris 7–10 aktif)
  + strip 8 frame asli.
- `demos/hist-wahadesk-spot-v3-desain/screenshot.png` diregenerasi
  1200×800 via `scripts/demo_screenshots.py hist-wahadesk-spot-v3-desain`
  (52 KB).

## Verifikasi (Chromium headless shell, CDP, simulasi klik penuh)

- Awal `?t=` default 1,80 frame 108; putar 1,6 dtk → 3,42 frame 204;
  jeda stabil.
- Klik beat 4 → 7,01 frame 420, baris tabel aktif indeks 3, caption VO
  beat 4 persis. Scrub 1180 → 11,80 frame 708. Klik frame strip 9,4 →
  9,40 frame 564.
- Overflow horizontal 1440px = −15 (selisih scrollbar); konsol bersih,
  tanpa error/exception.
- Screenshot desktop + mobile diperiksa visual sendiri; cacat pertama
  (scribble menimpa descender "g", stempel terlalu dekat barcode)
  ditemukan dan diperbaiki sebelum final.

## Deviasi

1. Rekonstruksi canvas, bukan MP4 asli: bubble chrome prosedural
   disederhanakan (gradien radial + arsir elips), font grotesk sistem
   menggantikan font render, timing intra-beat (klik 6,3, stempel 9,15)
   dibaca dari stills/beat sheet, bukan kode render baris demi baris.
2. Demo tanpa audio: caption karaoke teks saja; SFX asli sintesis kontak
   tanpa musik bed, VO final suara bawaan Muse (rute Gemini 9Router
   timeout 502/524, respons VO 0 byte) — dicatat sebagai kritik v4.
3. `wahadesk_ui_asli.png` sengaja tidak dipakai (provenance belum
   terbukti); file referensi grammar tidak dipakai sebagai aset.

Status fidelitas: **1:1 dengan deviasi tercatat** — tidak dinaikkan
gelombang ini. `data/catalog.json` tidak diedit; tidak commit/push/deploy.
