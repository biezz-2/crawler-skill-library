---
name: remotion-for-codex
description: Plugin Codex berisi 12 skill Remotion: best-practices, captions, create, docs, interactivity, maps, markup, multimedia, render, saas, studio, dan upgrade [VERIFIED dari daftar folder skills].
---

# Remotion for Codex

## Kapan dipakai

Plugin Codex berisi 12 skill Remotion: best-practices, captions, create, docs, interactivity, maps, markup, multimedia, render, saas, studio, dan upgrade [VERIFIED dari daftar folder skills]. Paket ini memandu agen dari pembuatan komposisi sampai render, bukan mesin render tersendiri. README plugin menyebutnya paket internal tanpa dokumentasi.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Meminta Codex membuat video explainer vertikal 30 detik, lalu memakai skill captions dan render dalam satu alur.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- Codex dengan plugin aktif
- Brief video, aset, dan data template
- Node.js untuk menjalankan proyek Remotion

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Pasang/aktifkan plugin remotion dari repo openai/plugins di Codex
2. Pilih skill sesuai tahap: remotion-create untuk proyek baru, remotion-markup untuk komposisi
3. Minta agen menulis scene React dengan durasi/fps eksplisit
4. Gunakan remotion-captions bila perlu caption, remotion-studio untuk pratinjau
5. Render lewat remotion-render dan simpan log perintahnya
6. Verifikasi file keluaran dan catat versi Remotion yang dipakai

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- Proyek Remotion yang dibuat/diedit agen
- Video hasil render
- Caption bila skill captions dipakai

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

- Repo openai/plugins tidak punya field lisensi di GitHub API; jangan klaim MIT
- README minim, jadi perilaku skill harus dibaca dari folder skills masing-masing
- Skill tidak menggantikan lisensi Remotion itu sendiri
- Hasil agen tetap perlu QA visual per frame

## Sumber + catatan lisensi

- URL asli: https://t.co/IwK6mLvZE7
- URL tujuan: https://github.com/openai/plugins/tree/main/plugins/remotion
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: Belum terverifikasi

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
