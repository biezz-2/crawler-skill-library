---
name: speech-skill
description: Skill Codex untuk text-to-speech/voiceover lewat OpenAI Audio API dengan CLI terbundel scripts/text_to_speech.py [VERIFIED dari SKILL.md].
---

# $speech skill

## Kapan dipakai

Skill Codex untuk text-to-speech/voiceover lewat OpenAI Audio API dengan CLI terbundel scripts/text_to_speech.py [VERIFIED dari SKILL.md]. Mendukung klip tunggal dan batch, suara bawaan, dan arahan gaya penyampaian. Pembuatan suara kustom di luar cakupan menurut deskripsi skill.

Gunakan skill ini bila pekerjaan memang cocok dengan alat/workflow di atas,
bukan sekadar karena namanya populer. Contoh konkret: Menghasilkan voiceover 15 baris narasi video, satu file per baris, untuk diselaraskan dengan timing scene.

Pertanyaan penentu sebelum mulai:

- Apakah output akhirnya video, audio, transkrip, atau paket workflow?
- Apakah alat ini tahap produksi utama atau hanya satu tahap pipeline?
- Apakah lisensi dan biaya API/kredit sudah jelas untuk pemakaian ini?
- Apakah ada contoh kecil yang bisa diuji sebelum produksi penuh?

## Input yang dibutuhkan

- OPENAI_API_KEY untuk panggilan live
- Naskah persis yang akan diucapkan
- Pilihan suara bawaan dan arahan gaya

Siapkan juga:

- Brief tertulis: tujuan, audiens, durasi, rasio aspek, dan bahasa.
- Aset final (bukan tautan sementara) beserta hak pakainya.
- Folder kerja dengan subfolder aset, proses, dan output.
- Catatan versi alat/model agar hasil bisa direproduksi.

## Workflow

1. Tentukan tunggal vs batch; batch memakai JSONL sementara satu job per baris
2. Kumpulkan teks persis, suara, gaya, format, dan batasan
3. Susun instruksi penyampaian ringkas tanpa mengubah teks yang diucapkan
4. Jalankan CLI terbundel scripts/text_to_speech.py dengan OPENAI_API_KEY
5. Dengarkan hasil: kejelasan, tempo, pelafalan, kepatuhan gaya
6. Iterasi satu perubahan terarah (suara/tempo/instruksi) lalu finalkan

Catatan pelaksanaan:

- Kerjakan contoh terkecil dulu (satu scene/klip/baris) sampai lolos QA.
- Simpan perintah, prompt, dan parameter persis yang menghasilkan output.
- Jangan menimpa output bagus; beri versi pada file hasil iterasi.
- Pisahkan biaya: kredit generate, API, render, dan waktu edit.
- Bila tahap gagal, catat pesan error persis sebelum mengganti pendekatan.

## Output

- File audio voiceover tunggal/batch
- JSONL job batch sementara (dihapus setelah jalan)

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

- Mengubah naskah saat menambah instruksi gaya
- Kunci API bocor ke log/repo
- Mengira bisa kloning suara kustom; di luar cakupan skill
- Tidak mendengar hasil sebelum render video penuh

## Sumber + catatan lisensi

- URL asli: https://t.co/4YxbZDNazM
- URL tujuan: https://github.com/openai/skills/tree/main/skills/.curated/speech
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: verified
- Lisensi: Apache-2.0 [VERIFIED dari LICENSE.txt di folder skill]

Ringkasan ini ditulis dengan kata sendiri dari judul/meta/README/LICENSE
yang terjangkau saat pemeriksaan. Bila lisensi tertulis belum terverifikasi,
jangan mengklaim hak pakai ulang/redistribusi sebelum membaca syarat resmi
di sumbernya. Harga, kuota, dan fitur API/kredit dapat berubah; cek ulang
sebelum produksi berbayar.
