---
name: hist-sam-ai-ugc-test
description: Pakai ulang aset histori "Tes Sam AI UGC Kit" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Tes Sam AI UGC Kit

Status: **proof** · Path lokal: `~/workspace/your_files/sam-ai-ugc-test`

## Kapan dipakai

Tes playbook AI UGC: satu karakter fiktif konsisten menjadi character sheet 6 sudut, dua starting image, klip Question dan Answer, lalu edit Ask/Show/Return vertikal. Final 1080x1920 30fps 9,967 detik, 6.201.720 byte; bahan mentah dan edit.sh ada di folder root sam-ai-ugc-test.

Contoh penggunaan: Pakai urutan Creator-Sheet-Start-Question/Answer untuk topik UGC berikutnya.

## Input yang dibutuhkan

- Kit Sam AI UGC (PDF)

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Buat potret Creator dan Sheet 6 sudut
2. Buat Start1/Start2 dua pose di meja
3. Generate klip Question dan Answer
4. Edit Ask/Show/Return dengan overlay dan caption via FFmpeg
5. Transkripsi lokal untuk cek naskah

## Output

- ai-ugc-test.mp4 6.201.720 byte, 1080x1920, 30fps, 9,967 dtk
- Creator.webp, Sheet.webp, Start1.webp, Start2.webp
- Question.mp4 dan Answer.mp4
- README.md 2.106 byte
- Bahan kerja: ~/workspace/sam-ai-ugc-test/ 28 file / 407M termasuk kit.txt dan qa-*.jpg

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Kit asli memakai Google Flow dan CapCut; tes ini memakai generator Muse dan FFmpeg.
- Kesamaan suara antar klip belum terverifikasi telinga; karakter fiktif wajib dilabeli presenter AI bila diposting.
- Sheet terpotong di lutut dan ada garis panel.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/your_files/sam-ai-ugc-test). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-sam-ai-ugc-test.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.

## Verifikasi PDF asli 2026-12-15

Kit Sam @sammgrowth 16 halaman, 8 bab / 27 langkah / 18 prompt, dibaca utuh dan
diringkas kata sendiri di dossier `research/hist-sam-ai-ugc-test.md` (struktur,
alur hook-karakter-scene-klip-edit-posting-troubleshooting, parameter 9:16,
sheet 4:3 3x2, edit contoh 0-4/4-7/7-10 dtk, warna -3/+2/-6, pace 1,15x,
ekspor 1080x1920) beserta pemetaan proof vs kit dan deviasinya (tanpa berkas
Turn, suara antar klip belum terverifikasi, sheet terpotong/bergaris).
Jangan salin isi/prompt PDF ke repo publik.

## Audit 1:1 2026-12-15

Lihat `docs/audit-1-1/hist-sam-ai-ugc-test.md` untuk bukti screenshot sumber vs hasil,
perbedaan yang diperbaiki, deviasi + sebab, dan vonis fidelitas terbaru.
