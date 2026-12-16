# Bukti banding gelombang 4 — suno-mcp-lyric-video (2026-12-16)

## Sumber yang benar-benar dicek hari ini

- Audit frame sumber 2026-12-15 dibaca ulang + screenshot frame sumber
  dibuka dan dibandingkan visual: kartu judul 5 potongan kertas
  tumpang-tindih krem/teal di atas vermilion, karakter rambut keriting +
  kacamata + sweter mustard duduk kursi merah di bawah kartu, adegan CRT
  mint dengan teks mengetik, sticky-note "karya 01–05" di dinding teal,
  pill karaoke hitam bawah-tengah dengan **satu karakter kuning**
  berjalan, sisanya putih [VERIFIED dari frame audit di repo].
- `suno.com/mcp` fetch teks ditolak kebijakan domain dan
  `gpt6-3-library.vercel.app/data.json` menjawab 402 pada 2026-12-16 —
  tidak diulang, tidak dibypass. Fakta Suno MCP resmi (endpoint
  `https://api.suno.com/mcp`, OAuth tanpa API key, kredit plan, lagu ke
  library, panduan Claude/ChatGPT/Gemini/Claude Code/Cursor) berasal dari
  halaman resmi yang dibuka 2026-12-15 dan dikuatkan liputan pihak ketiga
  2026-12-16 [LIKELY untuk detail di luar halaman resmi: beta
  2026-10-28, terbuka 2026-11-18, jumlah tool tidak diterbitkan Suno].
- OAuth/paket Suno **tidak** dihubungkan/dibeli; endpoint MCP tidak
  dipanggil. Tool persis hanya terlihat sesudah sign-in — tidak dikarang.

## Vonis demo lama: palet benar, adegannya slop

Identitas warna hasil audit sudah benar, tetapi panggungnya bukit+rumah
SVG yang sama di semua bar (hanya warna latar berganti), tengah frame
kosong, tanpa karakter/CRT/sticky-note, sapuan karaoke per potongan kata,
dan waveform + tombol + slider mengotori frame video yang di sumber
bersih 16:9.

## Perbaikan gelombang 4

| Aspek | Sumber asli | Demo lama | Demo gelombang 4 |
|---|---|---|---|
| Frame | video 16:9 bersih, hanya adegan + pill | kontrol di dalam panggung | panggung 16:9 bersih, kontrol di bawah frame |
| Judul | 5 kartu kertas besar krem/teal tumpang-tindih + karakter kursi merah | 3 kartu kata kecil di atas bukit | 5 kartu suku kata "KE-TU-KAN-PA-GI" + karakter felt orisinal |
| Adegan | potongan sering: CRT, sticky-note, diorama felt | 1 adegan bukit/rumah ×8 warna | 8 adegan beda: judul, CRT mengetik, sticky-note muncul per beat, bukit felt, kota malam, panggung tirai, kolase chorus, kartu akhir |
| Karaoke | satu karakter kuning berjalan di pill hitam | kata menyala per beat | satu karakter kuning per progres bar kontinu (jam audio) |
| Gerak | stop-motion felt | jitter tipis | bob/jitter terkuantisasi 12fps + grain + filter felt SVG |
| Pipeline | agen lirik/animasi/edit/sync, Suno MCP musik+vokal, ChatGPT gambar | panel 5 tahap | tab Pipeline (lompat bar) + tab Suno MCP (panduan 5 klien, tombol OAuth nonaktif berlabel gated) + tab Lirik & timing (editor + tabel timing per bar) |
| Ekspor | 1280×720@24, 196,8 dtk | tidak ada | `example.mp4` lokal 1280×720@24 H.264+AAC, 17,125 dtk, dari 128 frame panggung demo ini + audio prosedural |

Cacat visual yang ditemukan dan diperbaiki selama verifikasi: teks kartu
judul terpotong tumpang-tindih, rambut menutup kacamata, sweter tanpa
lengan, tirai oval, sticky-note masa depan terlihat hantu, kartu tengah
kartu-akhir teal-di-atas-teal, kartu krem kolase tak terlihat di latar
krem, kata "KETUKAN" terpotong kartu sebelah.

## Deviasi yang tetap (jujur)

1. Lirik orisinal Indonesia 8 baris, melodi prosedural WebAudio, karakter
   dan adegan SVG orisinal — lagu/video/gambar penulis berhak cipta;
   Suno/ChatGPT berbayar/kredit dan tidak dijalankan.
2. Durasi loop 32 beat ±17,1 dtk @112 BPM vs 196,8 dtk sumber; 8 adegan
   vs ratusan potongan sumber.
3. Timing karakter merata di dalam bar (grid demo), bukan timing vokal
   hasil analisis audio lagu sungguhan.
4. MP4 dirender dari frame demo 4 per beat yang diduplikasi ke 24fps —
   gerak stop-motion kasar disengaja, bukan animasi halus 24fps.
5. Tool persis Suno MCP belum terverifikasi (butuh OAuth akun).
6. Klaim model galeri "GPT-6.3 Astra" tetap belum terverifikasi.

Vonis: **1:1 dengan deviasi tercatat** — pipeline, identitas visual, dan
mekanika karaoke per karakter mengikuti bukti frame; isi lagu/adegan
rekonstruksi berlabel.

## Berkas bukti di folder ini

`sumber-frame-judul.png`, `sumber-sekuens-karaoke.png` (salinan audit
2026-12-15), `sebelum-*`, `sesudah-desktop-1440x900.png`,
`sesudah-mobile-390x844.png`, `frame-{judul,crt,sticky,bukit,kota,
panggung,kolase,akhir}.png`, `banding-sumber-vs-hasil.png`,
`banding-sebelum-sesudah.png`, `frame-mp4-8-adegan.png`.
