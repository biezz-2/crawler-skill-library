# Audit 1:1 — suno-mcp-lyric-video

Tanggal: 2026-12-15 (WIB). Vonis: **deviasi-tercatat** (identitas video
sumber kini diaudit frame-nya dan diikuti; lagu/adegan orisinal pengganti
layanan berbayar).

## Bukti sumber vs hasil

- Item galeri diverifikasi ulang dari `data.json` (528 item, updated
  2026-12-13): id `2131595702426071546`, @shotatykr, 196,8 dtk, 1280×720.
  Berkas video publiknya diunduh ke `/tmp` hanya untuk audit frame
  (23.111.182 byte; tidak disalin ke repo): H.264 1280×720@24fps, AAC
  48kHz stereo, durasi 196,833 dtk, loudness terintegrasi **−16,14 LUFS**,
  true peak −3,68 dBTP [VERIFIED ffprobe/ffmpeg].
- Frame sumber t=5/30/60/90/130/170 + sekuens karaoke t=28,0–30,5 langkah
  0,5 dtk: identitasnya **diorama felt stop-motion** — vermilion, teal
  gelap, mustard, krem kertas; kartu judul potongan kertas miring; lirik
  **pill hitam bawah-tengah, teks putih, sapuan kuning per karakter**
  mengikuti vokal; potongan adegan sering (214 deteksi scene >0,4).
- Screenshot: `suno-mcp-lyric-video-sumber.png` (frame t=5),
  `suno-mcp-lyric-video-sumber-frame.png` (sekuens karaoke 6 frame),
  `suno-mcp-lyric-video-hasil.png`, `suno-mcp-lyric-video-hasil-frame.png`
  (4 frame hasil saat diputar: sapuan kuning maju per beat, adegan berganti
  per bar).

## Perbedaan yang ditemukan + perbaikan

1. **Demo lama ungu neon generik** — tidak ada hubungannya dengan identitas
   felt sumber. Panggung ditulis ulang: adegan SVG prosedural per bar
   (bukit felt, rumah, awan, not mustard) dengan palet vermilion/teal/
   mustard/krem, kartu kata potongan kertas miring, grain overlay, jitter
   stop-motion, dan lirik pill hitam bawah-tengah sapuan kuning per kata.
2. **Bug penjadwal ditemukan**: variabel `beat` dipakai bersama oleh
   scheduler dan render sehingga visual membeku di beat 1 (frame hasil
   identik). Diperbaiki dengan `schedBeat` terpisah; uji putar headless
   kini maju sampai Bar 3 Beat 3 dalam ±5,2 dtk pada 112 BPM, 0 error.
3. Panel pipeline + audio WebAudio prosedural dipertahankan, diganti kulit
   teal gelap/krem agar satu identitas.

## Deviasi + sebab

- Lirik orisinal Indonesia 8 baris, melodi prosedural, adegan SVG — sebab:
  lagu/video/gambar penulis berhak cipta dan Suno/ChatGPT berbayar/kredit.
- Sapuan per kata (bukan per karakter seperti sumber) karena grid demo
  4 beat/bar; durasi loop ±17 dtk vs 196,8 dtk sumber.
- Tool persis Suno MCP tetap belum terverifikasi (butuh OAuth akun; aturan
  jangan daftar/login). Klaim model galeri tetap klaim.

## Vonis

**deviasi-tercatat.** Pipeline dan identitas visual mengikuti bukti frame;
isi lagu/adegan rekonstruksi berlabel.
