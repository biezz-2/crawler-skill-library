---
name: pdf
description: Untuk tugas membaca, membuat, atau meninjau PDF yang rendering dan layoutnya penting: periksa visual dengan me-render halaman (Poppler), pakai reportlab/pdfplumber/pypdf untuk generate dan ekstraksi.
---

# PDF

Untuk tugas membaca, membuat, atau meninjau PDF yang rendering dan layoutnya penting: periksa visual dengan me-render halaman (Poppler), pakai reportlab/pdfplumber/pypdf untuk generate dan ekstraksi.

Ringkasan orisinal berbahasa Indonesia dari skill `pdf` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/pdf.md`. Demo: `demos/pdf/index.html`.

## Alur kerja

1. Tentukan operasi: baca, buat, atau review
2. Ekstrak/generate dengan alat Python yang tepat
3. Render halaman ke gambar dengan Poppler
4. Periksa visual tiap halaman penting
5. Cek akhir sebelum kirim

## Masukan

- Berkas PDF atau data untuk dibuatkan PDF
- Alat: Poppler + Python

## Keluaran

- PDF hasil generate
- Ekstraksi teks/struktur
- Catatan review visual

## Contoh pakai

Laporan 12 halaman dibuat dengan reportlab lalu tiap halaman dirender untuk memastikan tabel tidak terpotong.

## Bahan / alat

- Poppler (render)
- reportlab, pdfplumber, pypdf
- Konvensi temp/output

## Jebakan umum

- Menganggap layout benar tanpa render
- Font tidak tertanam
- Berkas sementara dan output tercampur

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/pdf
- Lisensi: Apache-2.0 (LICENSE.txt di folder skill) [VERIFIED clone b5f7deb].
- Deviasi demo perpustakaan: generator/perender/parser prosedural lokal di browser menggantikan reportlab/Poppler/pdfplumber di mesin pengguna; PDF hasil generate dan ekstraksi baliknya nyata dan divalidasi Poppler (lihat `research/pdf.md`).
