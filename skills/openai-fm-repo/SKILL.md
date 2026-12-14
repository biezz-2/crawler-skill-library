---
name: openai-fm-repo
description: Kode sumber openai.fm, demo OpenAI Speech API [VERIFIED dari deskripsi repo].
---

# Repositori Pendamping openai.fm

## Kapan dipakai

Kode sumber openai.fm, demo OpenAI Speech API [VERIFIED dari deskripsi repo]. Berguna mempelajari UI pemilihan suara/gaya dan integrasi API-nya untuk diadaptasi. Homepage repo menunjuk ke openai.fm.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Membangun halaman internal tim untuk audition suara narator sebelum produksi video.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- Node/runtime sesuai README repo
- Kunci API OpenAI
- Teks dan pilihan suara untuk uji

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Clone openai/openai-fm dan baca README/setup versi saat ini
2. Siapkan kunci API di environment server, bukan di klien
3. Jalankan dev server sesuai instruksi repo
4. Telusuri alur pilih suara, instruksi gaya, dan panggilan Speech API
5. Adaptasi komponen yang perlu, ganti branding/konten sendiri
6. Uji generate, error API, dan batas panjang teks

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Aplikasi demo TTS yang bisa dijalankan/diubah
- Referensi integrasi Speech API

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

- Lisensi MIT kode tidak menghapus biaya/ketentuan API OpenAI
- Kunci API terekspos bila dipindah ke frontend
- Demo bukan produk produksi; tambah auth/rate-limit sendiri
- Versi model/suara di repo bisa berubah; cek saat clone

## Sumber + catatan lisensi

- URL asli: https://t.co/jKTEaoZoKk
- URL tujuan: https://github.com/openai/openai-fm
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: MIT [VERIFIED via GitHub API]

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
