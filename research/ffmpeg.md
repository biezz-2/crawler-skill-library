# Deep Dive — FFmpeg

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **1:1 dengan deviasi tercatat**
(demo adalah builder filtergraph + perintah asli yang terverifikasi jalan, bukan
menjalankan FFmpeg di browser).

## Sumber yang benar-benar dibuka
- https://github.com/FFmpeg/FFmpeg — README mirror git.ffmpeg.org, commit
  `39c3d594c46c49de66defc41c7c44d585a2742ae` [VERIFIED via browser.open].
- https://ffmpeg.org/doxygen/trunk/md_LICENSE.html — LICENSE.md resmi
  [VERIFIED via pencarian + ringkasan hasil].
- Dokumentasi filtergraph `ffmpeg-filters(1)` (manpage Ubuntu/FreeBSD)
  [VERIFIED via pencarian]: sintaks `[label]filter=args[label]`, rantai dipisah
  koma, chain dipisah titik koma, argumen dipisah titik dua.
- Binary lokal VM: `ffmpeg version 8.1.2`, konfigurasi `--enable-gpl
  --enable-libx264 --enable-libx265 ...` [VERIFIED, dijalankan langsung].
  Filter `scale/crop/pad/xfade/loudnorm/concat/subtitles/aresample/atempo/
  afade/fps/format` dan encoder `libx264/libvpx-vp9/aac/libmp3lame/libopus`
  ada di build ini [VERIFIED via `ffmpeg -filters/-encoders`].

## Bahan persis
- Pustaka: `libavcodec` (codec), `libavformat` (container/protokol/IO),
  `libavfilter` (graf filter terarah), `libavdevice` (capture/playback),
  `libswresample` (mixing/resampling audio), `libswscale` (konversi warna/
  scaling), `libavutil` [VERIFIED README].
- Tools: `ffmpeg` (manipulasi/konversi/stream), `ffprobe` (inspeksi),
  `ffplay` (player minimal) [VERIFIED README].
- Codec/filter yang dipakai demo: `libx264` (H.264, GPL), encoder `aac`
  bawaan, `scale=…:force_original_aspect_ratio=increase`, `crop`, `fps`,
  `format=yuv420p`, `loudnorm` (EBU R128; opsi `I` −70..−5 default −24,
  `TP` −9..0 default −2, `LRA` 1..50 default 7 [VERIFIED `ffmpeg -h
  filter=loudnorm`]), `aresample`, `subtitles` (libass), concat demuxer.

## Verifikasi perintah demo [VERIFIED dijalankan 2026-12-15]
Input sintetis `testsrc2` 1920×1080@30 + sine 440 Hz, lalu preset vertikal
demo persis: hasil `ffprobe` = h264 1080×1920 r_frame_rate 30/1, aac
48000 Hz, durasi 4.100 s. Preset thumbnail (`-ss 1 -frames:v 1 -q:v 3`)
menghasilkan JPG 95.429 byte. Preset lain dijalankan 2026-12-15 (audit 1:1, ffmpeg 8.1.2, input
sintetis): bakar subtitle h264 640×360 + aac, concat demuxer 2,000 dtk,
loudnorm audio m4a aac 48000 Hz 2,000 dtk — label demo naik dari
template ke terverifikasi. Varian vertikal tanpa audio (`-an`) juga
jalan (1080×1920@30); tanpa `-an`, `-af loudnorm` pada input tanpa
stream audio diam-diam tidak diterapkan (exit 0, output video saja).

## Lisensi — nuansa yang menentukan
- Default: sebagian besar LGPL v2.1+ (sebagian file MIT/X11/BSD); kombinasi
  = LGPL v2.1+ [VERIFIED LICENSE.md].
- `--enable-gpl`: bagian opsional GPL v2+ aktif (termasuk libpostproc,
  sebagian optimasi x86 libswscale) dan **lisensi FFmpeg berubah jadi
  GPL v2+**. Pustaka eksternal GPL (libx264, libx265, libxvid, frei0r,
  librubberband, libvidstab, avisynth, dll.) mewajibkan flag ini
  [VERIFIED LICENSE.md].
- `--enable-version3`: naik ke (L)GPL v3; wajib untuk pustaka LGPLv3/
  Apache-2.0 tertentu (gmp, libaribb24, liblensfun, mbedTLS, OpenCORE…)
  [VERIFIED].
- `--enable-nonfree`: pustaka tak kompatibel (Fraunhofer FDK AAC, OpenSSL)
  → binary **unredistributable**, tidak boleh didistribusikan [VERIFIED].
- Konsekuensi praktis: build populer dengan libx264 = GPL; encoder AAC
  bawaan adalah jalur redistributable tanpa FDK [LIKELY, konsisten dengan
  LICENSE.md]. Ini bukan nasihat hukum.

## Parameter terukur di demo
CRF libx264 (0–51, demo 14–28, default 18), preset x264
(ultrafast…veryslow), target loudnorm I (−23..−12 LUFS, default −16),
TP −1.5 dB, LRA 11, fps 24/25/30/60, bitrate AAC 128/192/256k,
`-movflags +faststart` untuk MP4 web.

## Deviasi dari 1:1 + alasan
- Tidak ada eksekusi FFmpeg di browser (ffmpeg.wasm tidak dipakai: core
  populer-nya GPL/nonfree dan berat; demo menghasilkan perintah asli yang
  disalin ke terminal). Perintah vertikal+thumbnail terverifikasi jalan.
- Nama file contoh generik (`masuk.mp4`), bukan aset pengguna.

## Tidak terverifikasi
- Versi rilis stabil terbaru di ffmpeg.org saat ini [GUESS tidak disebut].
- (Selesai 2026-12-15: preset subtitle/concat/loudnorm-audio dijalankan, lihat di atas.)

Atribusi: FFmpeg project — https://ffmpeg.org · repo mirror
https://github.com/FFmpeg/FFmpeg (kontribusi ke Forgejo/mailing list,
bukan PR GitHub [VERIFIED README]).

## Gelombang 1 video (2026-12-16)
- Sumber dibuka ulang: ffmpeg.org, rilis terbaru FFmpeg 9.1 "Gauss" (20 Nov 2026); mirror GitHub commit 2a475454. Demo kini membuka dengan permukaan ffmpeg.org (tagline + contoh perintah + kabar rilis).
- Kelima preset dijalankan ulang lokal ffmpeg 8.1.2 input sintetis: vertikal h264 1080x1920@30+aac48k 4,1dtk 1.077.198 byte (demos/ffmpeg/example.mp4, diputar di demo), thumbnail JPG 1280x720, subtitle libass, concat 4,02dtk, audio loudnorm m4a 48k. Bukti frame di docs/screenshots/video-gelombang1/ffmpeg/.
- Vonis: demo lama kuat teknis, lemah permukaan sumber; kini permukaan + bukti output nyata. Fidelitas tetap 1:1 dengan deviasi tercatat (CLI tanpa UI; tanpa encode browser; binary lokal 8.1.2 vs rilis 9.1).
