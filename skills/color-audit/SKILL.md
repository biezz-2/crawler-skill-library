---
name: color-audit
description: Mengaudit pemakaian warna layar/codebase terhadap checklist "Color for Designers" Isaac: tangkap halaman dengan agent-browser, ukur greyscale, 60-30-10, skala 50-900, disiplin merah/hijau, kontras, dan state, lalu laporkan per tingkat keparahan dengan lembar beranotasi.
---

# Color Audit

Mengaudit pemakaian warna layar/codebase terhadap checklist "Color for Designers" Isaac: tangkap halaman dengan agent-browser, ukur greyscale, 60-30-10, skala 50-900, disiplin merah/hijau, kontras, dan state, lalu laporkan per tingkat keparahan dengan lembar beranotasi.

Ringkasan orisinal berbahasa Indonesia dari skill `color-audit` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/color-audit.md`. Demo: `demos/color-audit/index.html`.

## Alur kerja

1. Setup sekali (±10 detik)
2. Tangkap halaman terang + gelap via agent-browser
3. Ukur: greyscale, proporsi, skala, peran warna
4. Cek state interaktif dan kontras
5. Laporkan temuan per severity + lembar beranotasi

## Masukan

- URL, berkas HTML lokal, screenshot, atau folder sumber
- agent-browser CLI untuk penangkapan

## Keluaran

- Laporan temuan per severity
- Lembar audit beranotasi

## Contoh pakai

Audit dashboard: aksen oranye ternyata dipakai juga untuk teks non-klik sehingga sinyal klik melemah.

## Bahan / alat

- reference/article-checklist.md
- scripts audit/capture/scale/sheet (tidak dijalankan di sini)
- agent-browser CLI

## Jebakan umum

- Menilai warna di luar konteks halamannya
- Melewatkan dark mode dan state fokus
- Sinyal status hanya mengandalkan warna

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/color-audit
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Skrip audit sumber tidak dijalankan; demo menampilkan proporsi 60-30-10 dan pemeriksaan intinya secara interaktif.
