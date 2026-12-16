# Audit 1:1 — blender-lost-architecture

Tanggal: 2026-12-15. Vonis: **partial terhalang** (tetap) — sumber
penulis hanya metadata galeri; demo prosedural orisinal dari fakta
sejarah publik, bukan rekreasi scene Blender @Dimillian.

## Bukti
- Sumber sah dibuka ulang: https://gpt6-3-library.vercel.app/data.json
  (item @Dimillian persis: 2026-12-11 21:16, Blender, 60,0 dtk,
  3840×1608, prompt kosong) dan
  https://en.wikipedia.org/wiki/The_Crystal_Palace (denah
  1.848×456 kaki = grid 77×19 modul 24 kaki, 293.000 pane Chance
  Brothers 10×49 inci, 39 minggu, lengkung transept 72 kaki lebar
  puncak 168 kaki/51 m, 16 rusuk transept dipasang terakhir).
  Video penulis tidak disalin/ditonton; tidak beli/daftar/gated.
- Screenshot: [sumber](../screenshots/audit-1-1/blender-lost-architecture-sumber.png)
  (kartu bukti berlabel jujur; screenshot live gagal
  `ERR_TUNNEL_CONNECTION_FAILED` di Chromium headless VM) ·
  [hasil](../screenshots/audit-1-1/blender-lost-architecture-hasil.png)
  1280×900 via HTTP lokal · [mobile](../screenshots/audit-1-1/blender-lost-architecture-hasil-mobile.png)
  390×844. Hasil disalin ke `demos/blender-lost-architecture/screenshot.png`.
- Uji: DOM headless readout `77 / 77 bay`; `node --check` skrip
  inline OK.

## Perbedaan ditemukan
1. Demo/skill lama salah label transept: "33 m tinggi transept /
   transept 108 kaki". Sumber: lengkung 72 kaki lebar, puncak
   168 kaki (51 m); 108 kaki adalah angka Britannica lain konteks.
2. Atap ridge-and-furrow digambar gerigi seperti pagar; label
   transept menabrak matahari dan terpotong di kanan canvas.
3. Transept muncul di 30 bay, padahal rusuknya komponen besar
   terakhir; teks panel mengklaim urutan yang tidak terjadi.

## Perbaikan (slug ini saja)
- Statistik/label/skill: 51 m puncak lengkung 168 kaki, denah
  77×19 modul, lebar 408 vs 456 kaki dicatat keduanya.
- Canvas: atap jadi pita segitiga prism terang/gelap, pantulan
  diagonal kaca mode render, garis dimensi bertanda, label bebas
  tabrakan, transept naik terakhir (≥62 bay), tombol putar
  menghormati `prefers-reduced-motion`.
- Dossier diberi catatan audit. `data/catalog.json` tidak diedit,
  tidak commit.

## Deviasi tersisa
- Canvas 2D prosedural, bukan Blender; panel per bay, bukan
  293.000 pane; proporsi disederhanakan agar terbaca.
- Klaim model "GPT-6.3 Astra" dan isi video 60 dtk belum
  terverifikasi. Screenshot sumber live belum ada (tunnel gagal).

## Vonis
**Partial terhalang**, jujur dan sekarang akurat secara sejarah.
Naik kelas hanya bila video/file penulis bisa dibandingkan frame
per frame secara sah.

## Addendum audit ulang 2026-12-16

Koreksi di atas soal transept 168 kaki/51 m **keliru untuk Hyde
Park**: Britannica dan sumber arsitektur lain memberi transept
Hyde Park 108 kaki (33 m), lebar badan 408 kaki; 168 kaki adalah
transept Sydenham yang diperbesar. Demo, dossier, dan skill sudah
diperbaiki ke 108/408 kaki, demo dibangun ulang jadi berkas bukti
(tabel klaim/bukti/status) + prosedural berlabel distorsi
(vertikal ±5×, lebar transept ±4×), screenshot.png diperbarui
1280×900. Post asli teridentifikasi
x.com/Dimillian/status/2131468152685121921; workflow kreator
(Persistent mode, referensi video untuk konduktor/crowd, build
±4 jam, render Cycles 4K 10+ jam) hanya dari sumber sekunder
[LIKELY]. Video tetap tidak ditonton — vonis **partial terhalang**
tetap. Detail: `research/blender-lost-architecture.md`.
