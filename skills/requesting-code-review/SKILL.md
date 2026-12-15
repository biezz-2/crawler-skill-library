---
name: requesting-code-review
description: Meminta code review saat menyelesaikan tugas, mengimplementasikan fitur besar, atau sebelum merge, untuk memverifikasi pekerjaan memenuhi kebutuhan, lengkap dengan prompt reviewer dan red flag yang harus dihindari.
---

# Requesting Code Review

Meminta code review saat menyelesaikan tugas, mengimplementasikan fitur besar, atau sebelum merge, untuk memverifikasi pekerjaan memenuhi kebutuhan, lengkap dengan prompt reviewer dan red flag yang harus dihindari.

Ringkasan orisinal berbahasa Indonesia dari skill `requesting-code-review` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/requesting-code-review.md`. Demo: `demos/requesting-code-review/index.html`.

## Alur kerja

1. Selesaikan pekerjaan dan tes sendiri dulu
2. Siapkan ringkasan perubahan dan titik ragu
3. Minta review ke reviewer/prompt khusus
4. Tindak lanjuti temuan
5. Merge setelah gerbang review lolos

## Masukan

- Perubahan yang selesai
- Kebutuhan/acceptance criteria

## Keluaran

- Review terstruktur
- Keputusan merge berbukti

## Contoh pakai

Fitur pembayaran selesai: review diminta dengan ringkasan risiko sebelum merge ke main.

## Bahan / alat

- code-reviewer.md (prompt reviewer)
- Panduan integrasi workflow

## Jebakan umum

- Meminta review tanpa konteks
- Merge sebelum review selesai
- Mengabaikan red flag proses

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/requesting-code-review
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo memetakan gerbang review-nya; tidak ada PR nyata.
