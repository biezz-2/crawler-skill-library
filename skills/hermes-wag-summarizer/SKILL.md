---
name: hermes-wag-summarizer
description: Skill plug & play membuat cronjob ringkasan grup WhatsApp otomatis memakai Hermes WhatsApp Bridge: wrapper per grup, jadwal cron, prompt ringkasan yang bisa dikustom, struktur output yang direkomendasikan.
---

# Hermes WAG Summarizer

Skill plug & play membuat cronjob ringkasan grup WhatsApp otomatis memakai Hermes WhatsApp Bridge: wrapper per grup, jadwal cron, prompt ringkasan yang bisa dikustom, struktur output yang direkomendasikan.

Ringkasan orisinal berbahasa Indonesia dari skill `hermes-wag-summarizer` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/hermes-wag-summarizer.md`. Demo: `demos/hermes-wag-summarizer/index.html`.

## Alur kerja

1. Pasang skill di Hermes
2. Buat wrapper untuk grup baru
3. Buat cronjob ringkasan
4. Kustom prompt bila perlu
5. Pantau output dan maintenance

## Masukan

- Hermes WhatsApp Bridge berjalan
- Grup target dan jadwal

## Keluaran

- Digest grup terjadwal

## Contoh pakai

Setiap pagi pukul 07.00 ringkasan diskusi grup proyek terkirim sebagai digest terstruktur.

## Bahan / alat

- scripts wrapper + summarizer (tidak dijalankan)
- templates/default-summary-prompt.txt
- references/cronjob-example.json

## Jebakan umum

- Menyalin nama/nomor asli ke laporan
- Cron berjalan sebelum bridge sehat
- Prompt ringkasan tanpa struktur output

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/hermes-wag-summarizer
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Tidak ada akun WhatsApp/Hermes yang disentuh; demo hanya alur pemasangannya, tanpa data grup nyata.
