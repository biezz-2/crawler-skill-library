---
name: hyperframes
description: Plugin Codex untuk HyperFrames, framework render video dengan HTML sebagai sumber kebenaran [VERIFIED dari README plugin].
---

# HyperFrames

## Kapan dipakai

Plugin Codex untuk HyperFrames, framework render video dengan HTML sebagai sumber kebenaran [VERIFIED dari README plugin]. Berisi lima skill: authoring komposisi HTML/CSS/GSAP, CLI, registry komponen, GSAP, dan pipeline website-to-video. Mendukung caption dan visual reaktif audio menurut README tersebut.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Mengubah landing page produk menjadi video promo: tangkap URL, susun scene HTML/GSAP, render MP4.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- Node.js >=22, FFmpeg
- HTML/CSS/GSAP, aset, audio
- URL situs bila memakai website-to-hyperframes

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Siapkan Node.js >=22 dan FFmpeg di PATH [VERIFIED syarat README]
2. Inisialisasi proyek dengan npx hyperframes init
3. Tulis komposisi HTML/CSS dan animasi GSAP (tween/timeline/easing)
4. Tambahkan blok registry dengan hyperframes add bila perlu overlay/transisi
5. Lint dan pratinjau: hyperframes lint lalu preview
6. Render: hyperframes render, lalu cek caption/audio-reactive pada hasil

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Video MP4 hasil render HTML
- Komposisi HTML yang bisa diedit
- Transkrip/TTS bila perintah CLI terkait dipakai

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

- FFmpeg tidak di PATH membuat render gagal meski pratinjau jalan
- Animasi GSAP non-deterministik/acak menyulitkan render ulang identik
- Bedakan lisensi upstream Apache-2.0 dengan folder plugin tanpa lisensi eksplisit
- Caption perlu dicek timing-nya, bukan hanya keberadaannya

## Sumber + catatan lisensi

- URL asli: https://t.co/XznZzJMVoK
- URL tujuan: https://github.com/openai/plugins/tree/main/plugins/hyperframes
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: Apache-2.0 untuk repo upstream heygen-com/hyperframes [VERIFIED via GitHub API]; folder plugin di openai/plugins tanpa field lisensi

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
