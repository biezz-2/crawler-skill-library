---
name: ffmpeg
description: Pustaka dan CLI pemrosesan multimedia untuk encoding, transcoding, penggabungan, pemotongan, filter, dan muxing audio/video.
---

# FFmpeg

## Kapan dipakai

Pustaka dan CLI pemrosesan multimedia untuk encoding, transcoding, penggabungan, pemotongan, filter, dan muxing audio/video. Repo GitHub adalah mirror dari git.ffmpeg.org [VERIFIED]. Ini fondasi hampir semua pipeline video, termasuk render dan QA file.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Menggabungkan intro, isi, dan outro lalu encode H.264/AAC 1080x1920 untuk unggahan vertikal.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- File video/audio/gambar sumber
- Target format, resolusi, codec, bitrate
- Build FFmpeg yang sesuai lisensi kebutuhan

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Cek versi dan codec: ffmpeg -version dan ffmpeg -encoders
2. Probe input: ffprobe untuk durasi, stream, fps, sample rate
3. Susun perintah eksplisit (input, filter, codec, bitrate/CRF, output)
4. Uji pada klip pendek atau -t 5 sebelum proses penuh
5. Jalankan proses, simpan log stderr
6. Verifikasi output dengan ffprobe dan putar contoh frame/audio

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Video/audio hasil transcode atau gabungan
- Thumbnail/frame ekstrak
- Log proses untuk audit

Standar penyerahan:

- Nama file jelas: proyek, versi, resolusi/durasi bila relevan.
- Sertakan sumber proyek/prompt agar bisa diedit ulang.
- Laporkan batasan jujur: bagian belum terverifikasi dan risiko lisensi.

## QA/verifikasi

- Buka/putar output final, bukan hanya pratinjau editor.
- Cek durasi, resolusi, fps, dan stream audio dengan ffprobe bila video/audio.
- Periksa awal, tengah, akhir: teks terbaca, tidak terpotong, sinkron.
- Dengarkan audio penuh untuk pelafalan, jeda, dan level suara.
- Bandingkan klaim/fakta dalam naskah dengan sumbernya.
- Pastikan label AI/kredit aset ditambahkan bila diwajibkan platform.

## Jebakan umum

- Build dengan --enable-gpl mengubah kewajiban lisensi distribusi
- Stream copy (-c copy) gagal bila codec/container tidak cocok
- Filter urutan salah mengubah aspect ratio atau audio sync
- Menimpa file sumber tanpa -n/backup

## Sumber + catatan lisensi

- URL asli: https://t.co/D9ikkqi8bc
- URL tujuan: https://github.com/FFmpeg/FFmpeg
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: LGPL v2.1+ untuk sebagian besar; bagian opsional GPL v2+ bila --enable-gpl [VERIFIED dari LICENSE.md repo]

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
