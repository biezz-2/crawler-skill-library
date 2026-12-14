---
name: remotion
description: Framework membuat video secara terprogram dengan React, di mana komposisi, animasi, dan timing ditulis sebagai komponen.
---

# Remotion

## Kapan dipakai

Framework membuat video secara terprogram dengan React, di mana komposisi, animasi, dan timing ditulis sebagai komponen. Cocok untuk video data-driven, template berulang, dan render otomatis dari parameter. [VERIFIED] Judul repo menyatakan pembuatan video terprogram dengan React.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Membuat 50 varian video promo 1080x1920 dari satu template React, hanya mengganti judul, harga, dan gambar produk lewat props.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- Node.js dan proyek React
- Script/storyboard, aset gambar/audio/font
- Data variabel (judul, angka, nama) bila template
- Lisensi perusahaan bila termasuk kategori wajib

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Scaffold proyek Remotion (mis. npx create-video) dan tentukan resolusi, fps, durasi komposisi
2. Tulis komponen React per scene; gunakan frame saat ini untuk animasi deterministik
3. Masukkan data lewat props/inputProps agar satu template menghasilkan banyak varian
4. Pratinjau di Remotion Studio, periksa timing per frame dan safe-area teks
5. Render lokal/CI dengan perintah render Remotion ke MP4/WebM
6. QA hasil: durasi, fps, audio sync, dan frame contoh di awal/tengah/akhir

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- File video MP4/WebM hasil render
- Komposisi React yang bisa dipakai ulang
- Still frame untuk thumbnail/QA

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

- Menganggap bebas untuk semua perusahaan; cek ambang lisensi perusahaan Remotion
- Animasi berbasis waktu nyata (Date.now/setTimeout) membuat render tidak deterministik
- Font/aset eksternal belum termuat saat frame pertama dirender
- Render resolusi penuh tanpa uji satu komposisi pendek dulu

## Sumber + catatan lisensi

- URL asli: https://t.co/4BjOo8c63q
- URL tujuan: https://github.com/remotion-dev/remotion
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: Remotion License (dua tingkat: gratis untuk individu/perusahaan kecil, lisensi perusahaan untuk organisasi for-profit ukuran tertentu) [VERIFIED dari LICENSE.md repo]

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
