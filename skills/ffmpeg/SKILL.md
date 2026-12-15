---
name: ffmpeg
description: Pustaka dan CLI pemrosesan multimedia (libavcodec/libavformat/libavfilter) untuk transcode, filtergraph, loudnorm, muxing, dan probe audio/video, dengan nuansa lisensi LGPL/GPL/nonfree per build.
---

# FFmpeg

## Kapan dipakai
Fondasi pipeline video/audio: konversi format, crop/scale vertikal,
normalisasi loudness, bakar subtitle, gabung klip, ekstrak thumbnail,
probe/QA file. Repo GitHub adalah mirror git.ffmpeg.org [VERIFIED];
kontribusi lewat Forgejo/mailing list, bukan PR GitHub.

## Bahan persis
- Pustaka: `libavcodec`, `libavformat`, `libavfilter` (graf filter
  terarah), `libavdevice`, `libswresample`, `libswscale`, `libavutil`.
- Tools inti: `ffmpeg`, `ffprobe` (inspeksi), `ffplay`. Tool tambahan
  di repo sumber: `aviocat`, `ismindex`, `qt-faststart`.
- Sintaks filtergraph: `[label]filter=arg1:arg2[label]`, rantai linear
  dipisah koma, chain dipisah titik koma; `-vf`/`-af` untuk rantai
  tunggal, `-filter_complex` untuk multi-input/multi-output.

## Workflow
1. `ffmpeg -version` — catat konfigurasi build (flag `--enable-*`
   menentukan lisensi + codec tersedia). `ffmpeg -encoders/-filters`
   bila ragu.
2. `ffprobe -show_streams -show_format masuk.mp4` sebelum menyusun
   perintah: codec, resolusi, fps, sample rate, durasi.
3. Susun perintah eksplisit. Contoh vertikal 1080×1920 terverifikasi
   jalan di ffmpeg 8.1.2:
   `ffmpeg -i masuk.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p" -af "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000" -c:v libx264 -preset medium -crf 18 -profile:v high -c:a aac -b:a 192k -movflags +faststart keluar.mp4`
   Syarat contoh ini: input punya stream audio. Tanpa audio, `-af`
   diam-diam tidak diterapkan (teruji 8.1.2: exit 0, video saja) —
   pakai varian eksplisit: buang `-af` dan `-c:a`/`-b:a`, tambah `-an`.
4. Uji potongan dulu (`-t 5`) sebelum proses penuh; simpan log stderr.
5. Verifikasi output dengan ffprobe + dengar/lihat awal-tengah-akhir.

## Parameter yang sering menentukan hasil
- CRF libx264 0–51 (18 ≈ nyaris lossless untuk unggahan; naik = file
  lebih kecil, kualitas turun). Preset x264 menukar kecepatan vs ukuran.
- `loudnorm` EBU R128: `I` target LUFS terintegrasi (−16 umum untuk
  video sosial, −23 broadcast), `TP` true peak maks (−1.5 aman),
  `LRA` rentang loudness. Satu pass cukup untuk kebanyakan kasus;
  dua pass (ukur lalu `measured_*`) untuk presisi.
- `-c copy` stream-copy: tanpa re-encode, hanya bila codec/container
  cocok dan titik potong di keyframe.
- `format=yuv420p` + `-profile:v high` untuk kompatibilitas pemutar.
- `-movflags +faststart` memindah moov ke depan untuk streaming web.

## Lisensi — baca sebelum mendistribusikan binary
- Default LGPL v2.1+ [VERIFIED LICENSE.md].
- `--enable-gpl` (wajib untuk libx264/libx265 dll.) → keseluruhan jadi
  GPL v2+. Build populer umumnya GPL.
- `--enable-version3` → (L)GPL v3 (untuk pustaka LGPLv3/Apache-2.0).
- `--enable-nonfree` (mis. FDK AAC) → binary **unredistributable**.
  Encoder `aac` bawaan adalah jalur aman redistribusi.
- Menghasilkan file video dengan FFmpeg tidak mewariskan lisensi ke
  file-nya; kewajiban muncul saat mendistribusikan binary/pustaka.

## Jebakan umum
- Urutan filter salah mengubah aspect ratio/sync; scale dulu baru crop.
- Menimpa input tanpa backup; pakai nama output berversi.
- Menganggap semua build sama: codec/filter bergantung flag build.
- Bakar subtitle (`subtitles=…`) butuh libass di build.
- `-ss` sebelum `-i` (input seeking) di FFmpeg modern akurat untuk
  format umum dan cepat; bukan sekadar lompat keyframe.

## Sumber
- https://github.com/FFmpeg/FFmpeg · https://ffmpeg.org ·
  LICENSE: https://ffmpeg.org/doxygen/trunk/md_LICENSE.html
- Dossier: `research/ffmpeg.md`. Demo builder filtergraph:
  `demos/ffmpeg/index.html`.
