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

1. Ambil BASE_SHA dan HEAD_SHA dengan git rev-parse
2. Dispatch subagent reviewer general-purpose memakai template code-reviewer.md; isi {DESCRIPTION}, {PLAN_OR_REQUIREMENTS}, {BASE_SHA}, {HEAD_SHA} — konteks terkurasi, bukan riwayat sesi
3. Reviewer mengecek keselarasan rencana, kualitas kode, arsitektur, pengujian, kesiapan produksi
4. Tindak lanjuti: Critical segera, Important sebelum lanjut, Minor dicatat untuk nanti; bantah dengan alasan teknis bila reviewer keliru
5. Vonis Ready to merge? Yes | No | With fixes

## Masukan

- {DESCRIPTION}: ringkasan singkat yang dibangun
- {PLAN_OR_REQUIREMENTS}: rencana/kebutuhan
- {BASE_SHA} dan {HEAD_SHA}: rentang git yang direview

## Keluaran

- Strengths, Issues (Critical/Important/Minor), Recommendations
- Assessment: Ready to merge? Yes | No | With fixes + reasoning

## Contoh pakai

Task 2 selesai (verifyIndex/repairIndex, a7981ec..3df7661): reviewer menemukan Important progress indicator hilang dan Minor magic number 100; perbaiki lalu lanjut Task 3.

## Bahan / alat

- code-reviewer.md (prompt reviewer)
- Panduan integrasi workflow

## Jebakan umum

- Melewati review karena merasa sederhana
- Mengabaikan Critical, atau lanjut dengan Important belum diperbaiki
- Memberi reviewer riwayat sesi, bukan konteks terkurasi
- Berargumen melawan feedback teknis yang valid

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/requesting-code-review
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: tidak ada repo/subagent/PR nyata; reviewer disimulasikan, tetapi validasi SHA/placeholder, perakitan prompt, dan gerbang vonis berjalan sungguhan.
