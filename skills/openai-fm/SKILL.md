---
name: openai-fm
description: Demo web OpenAI Speech API untuk mencoba suara dan gaya penyampaian narasi [LIKELY dari repo pendamping yang menyebut openai.fm demo Speech API].
---

# openai.fm

## Kapan dipakai

Demo web OpenAI Speech API untuk mencoba suara dan gaya penyampaian narasi [LIKELY dari repo pendamping yang menyebut openai.fm demo Speech API]. Saat dicek, halaman mengembalikan 429 Vercel Security Checkpoint sehingga isi langsung tidak terverifikasi. Gunakan repo pendamping untuk memahami implementasinya.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Memilih suara narator video: uji kalimat pembuka yang sama pada beberapa suara sebelum rekam batch.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- Browser dan akses internet
- Teks contoh dan arahan gaya
- Akun/kunci API bila lanjut ke produksi

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Buka https://openai.fm/ di browser biasa (checkpoint anti-bot mungkin muncul)
2. Pilih suara bawaan yang tersedia
3. Tulis teks contoh pendek dan arahan gaya (nada, tempo, emosi)
4. Generate dan dengarkan; bandingkan 2-3 suara dengan teks sama
5. Catat kombinasi suara+gaya terbaik untuk produksi
6. Reproduksi lewat API/skill speech, bukan mengandalkan demo web

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Audio contoh untuk perbandingan suara
- Catatan suara dan gaya terpilih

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

- Status 429 checkpoint bukan bukti situs mati; coba browser interaktif
- Demo web bukan jaminan ketersediaan/kuota API produksi
- Jangan masukkan naskah rahasia ke demo publik
- Lisensi situs demo belum terverifikasi

## Sumber + catatan lisensi

- URL asli: https://t.co/RSAVdahVrx
- URL tujuan: https://openai.fm/
- Status HTTP akhir saat dicek: 429
- Tingkat verifikasi: partial
- Lisensi: Belum terverifikasi

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
