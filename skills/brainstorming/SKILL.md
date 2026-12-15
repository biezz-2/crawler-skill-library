---
name: brainstorming
description: Wajib dipakai sebelum kerja kreatif apa pun: menggali maksud dan kebutuhan, menyajikan desain untuk disetujui, lalu menulis spec sebelum implementasi. Dilengkapi pendamping visual di browser dan prompt peninjau spec.
---

# Brainstorming

Wajib dipakai sebelum kerja kreatif apa pun: menggali maksud dan kebutuhan, menyajikan desain untuk disetujui, lalu menulis spec sebelum implementasi. Dilengkapi pendamping visual di browser dan prompt peninjau spec.

Ringkasan orisinal berbahasa Indonesia dari skill `brainstorming` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/brainstorming.md`. Demo: `demos/brainstorming/index.html`.

## Alur kerja

1. Periksa konteks proyek lebih dulu
2. Ajukan pertanyaan klarifikasi satu per satu
3. Usulkan 2-3 pendekatan dengan trade-off
4. Sajikan desain per bagian dan minta persetujuan
5. Tulis spec, review, baru lanjut ke rencana implementasi

## Masukan

- Permintaan fitur/perubahan
- Konteks codebase yang ada

## Keluaran

- Dokumen spec desain yang disetujui
- Keputusan pendekatan tercatat

## Contoh pakai

Sebelum menambah fitur ekspor, agen mengklarifikasi format dan batas ukuran, lalu spec disetujui sebelum kode ditulis.

## Bahan / alat

- Checklist + diagram alur proses
- visual-companion.md + server pendamping (scripts/)
- spec-document-reviewer-prompt.md

## Jebakan umum

- Langsung coding karena tugas terasa kecil
- Bertanya banyak hal sekaligus
- Melewati persetujuan desain per bagian

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/brainstorming
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Server pendamping visual sumber tidak dijalankan; demo menampilkan checklist dan gerbang persetujuannya.
