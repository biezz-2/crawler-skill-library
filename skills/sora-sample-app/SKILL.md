---
name: sora-sample-app
description: Aplikasi contoh resmi untuk mulai memakai Video API dengan Sora [VERIFIED dari deskripsi repo].
---

# Sora Sample App

## Kapan dipakai

Aplikasi contoh resmi untuk mulai memakai Video API dengan Sora [VERIFIED dari deskripsi repo]. Berguna sebagai titik awal integrasi generate/modifikasi klip, bukan produk jadi. Akses API, kuota, dan biaya mengikuti akun OpenAI pengguna.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Membuat prototipe internal: form prompt, kirim job Sora, tampilkan status, lalu unduh MP4 hasil.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- Akun dan kunci API OpenAI dengan akses Video API
- Prompt teks dan/atau aset referensi sesuai fitur API
- Runtime sesuai README repo

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Clone repo openai/openai-sora-sample-app dan baca README versi saat ini
2. Siapkan kunci API OpenAI di environment, jangan commit ke repo
3. Jalankan aplikasi contoh sesuai instruksi README
4. Uji satu prompt klip pendek, catat parameter dan status job
5. Unduh hasil, periksa durasi/resolusi/kesesuaian prompt
6. Adaptasi alur job/polling/unduh ke aplikasi sendiri dengan penanganan error

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Klip video hasil generate/modifikasi
- Contoh kode integrasi Video API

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

- Menganggap contoh ini menjamin akses/kuota Sora di akun Anda
- Menyimpan kunci API di kode frontend
- Tidak menangani job gagal/timeout dan biaya per generate
- Kebijakan konten API tetap berlaku meski kode contoh berlisensi MIT

## Sumber + catatan lisensi

- URL asli: https://t.co/4jNVmqHeTT
- URL tujuan: https://github.com/openai/openai-sora-sample-app
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: MIT [VERIFIED via GitHub API]

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
