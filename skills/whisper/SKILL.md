---
name: whisper
description: Model pengenalan suara OpenAI untuk transkripsi audio, dilatih dengan supervisi skala besar [VERIFIED dari deskripsi repo].
---

# Whisper

## Kapan dipakai

Model pengenalan suara OpenAI untuk transkripsi audio, dilatih dengan supervisi skala besar [VERIFIED dari deskripsi repo]. Dipakai membuat transkrip dan bahan subtitle; timing per kata bergantung mode/implementasi yang dipakai. Kualitas dipengaruhi bahasa, noise, dan ukuran model.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Membuat subtitle Indonesia untuk video explainer 70 detik, lalu mengoreksi istilah teknis sebelum render final.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- File audio/video dengan suara jelas
- Pilihan model dan bahasa
- GPU/CPU yang memadai untuk ukuran model

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Siapkan audio bersih (mono, sample rate sesuai kebutuhan) dengan FFmpeg bila perlu
2. Pilih ukuran model sesuai akurasi vs kecepatan dan bahasa target
3. Jalankan transkripsi, simpan JSON/SRT/VTT
4. Periksa kata kunci, nama, dan angka terhadap audio asli
5. Rapikan segmentasi caption: panjang baris dan durasi tampil
6. Mux/bakar subtitle dengan FFmpeg atau impor ke editor

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Transkrip teks
- File subtitle SRT/VTT/JSON bertiming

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

- Menganggap timing segmen sama dengan timing per kata
- Nama merek/istilah sering salah dengar; wajib dengar ulang
- Model besar lambat di CPU; benchmark dulu
- Audio musik keras menurunkan akurasi

## Sumber + catatan lisensi

- URL asli: https://t.co/DzZlL487k3
- URL tujuan: https://github.com/openai/whisper
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: MIT [VERIFIED via GitHub API]

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
