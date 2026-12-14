---
name: hist-vandanar-recreate
description: Pakai ulang aset histori "Rekreasi situs vandanar.design" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Rekreasi situs vandanar.design

Status: **selesai** · Path lokal: `~/workspace/vandanar-recreate`

## Kapan dipakai

Rekreasi studi situs portofolio dengan 20 riset paralel di research/01-20 dan situs statis 6 halaman di site/ (index, sofiya, pomu, known-source, hacknyu, playground). Folder 29 file / 408K, zip 143K di root workspace.

Contoh penggunaan: Jalankan python3 -m http.server -d site 8000 untuk studi layout dan animasi.

## Input yang dibutuhkan

- Situs referensi

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Capture dan riset situs asli per aspek
2. Bangun site/ HTML/CSS/JS statis
3. Verifikasi visual terhadap aslinya
4. Kemasi zip

## Output

- site/ 6 HTML + styles.css + main.js
- research/ 20 dokumen
- README.md 1.850 byte
- ~/workspace/vandanar-recreate.zip 143K

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Untuk studi saja; jangan terbitkan sebagai situs pemilik aslinya.
- README menyebut font, imagery, dan spacing piksel masih aproksimasi; sebagian aset dirujuk dari URL asli.
- Ada data kontak publik situs asli di research/09-footer-contact.md dan site/; jangan salin ke katalog.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/vandanar-recreate). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-vandanar-recreate.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
