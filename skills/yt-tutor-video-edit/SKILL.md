---
name: yt-tutor-video-edit
description: Alur tutorial YouTube Faiz dari rekaman layar mentah ke video siap unggah: edit proyek Shotbase/Cap/CleanShot X (potong penanda cut, retake, gumaman, rapatkan jeda, zoom prompt), subtitle SRT maks 5 kata, chapter, audio -14 LUFS, gabung bagian, kompresi HEVC. Membutuhkan cap-course-edit yang tidak termasuk.
---

# YT Tutor Video Edit

Alur tutorial YouTube Faiz dari rekaman layar mentah ke video siap unggah: edit proyek Shotbase/Cap/CleanShot X (potong penanda cut, retake, gumaman, rapatkan jeda, zoom prompt), subtitle SRT maks 5 kata, chapter, audio -14 LUFS, gabung bagian, kompresi HEVC. Membutuhkan cap-course-edit yang tidak termasuk.

Ringkasan orisinal berbahasa Indonesia dari skill `yt-tutor-video-edit` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/yt-tutor-video-edit.md`. Demo: `demos/yt-tutor-video-edit/index.html`.

## Alur kerja

1. Terima proyek .shotbase/.cap/.cleanshotvideo
2. Edit per bagian: potong dan zoom
3. Tulis, lalu laporkan sebelum render
4. Subtitle SRT + chapter
5. Audio -14 LUFS, gabung, kompresi HEVC

## Masukan

- Proyek rekaman layar
- cap-course-edit (di luar repo)

## Keluaran

- Video tutorial siap unggah
- SRT + chapter

## Contoh pakai

Rekaman tutorial 40 menit dipotong retake-nya, diberi subtitle 5 kata dan chapter, dinormalisasi -14 LUFS.

## Bahan / alat

- scripts SRT, zoom, loudness, merge, compress (tidak dijalankan)
- references/app-formats.md
- Default tetap yang tidak ditanyakan

## Jebakan umum

- cap-course-edit tidak termasuk repo
- Subtitle lebih dari 5 kata sulit dibaca
- Audio tidak dinormalisasi ke -14 LUFS

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/yt-tutor-video-edit
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: cap-course-edit yang dibutuhkan tidak ada di repo; demo adalah papan alur empat tahapnya.
