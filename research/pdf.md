# Dossier: pdf

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/pdf — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/pdf/SKILL.md`
  (373 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): PDF Skill; When to use; Workflow; Temp and output conventions; Dependencies (install if missing); macOS (Homebrew); Ubuntu/Debian; Environment; Rendering command; Quality expectations; Final checks.
- Berkas di folder sumber (4): `LICENSE.txt`, `SKILL.md`, `agents/openai.yaml`, `assets/pdf.png`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Poppler (render) | bahan/alat skill | inventaris clone [VERIFIED] |
| reportlab, pdfplumber, pypdf | bahan/alat skill | inventaris clone [VERIFIED] |
| Konvensi temp/output | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Untuk tugas membaca, membuat, atau meninjau PDF yang rendering dan layoutnya penting: periksa visual dengan me-render halaman (Poppler), pakai reportlab/pdfplumber/pypdf untuk generate dan ekstraksi. [VERIFIED frontmatter sumber]

Alur inti: Tentukan operasi: baca, buat, atau review → Ekstrak/generate dengan alat Python yang tepat → Render halaman ke gambar dengan Poppler → Periksa visual tiap halaman penting → Cek akhir sebelum kirim.

## Lisensi + atribusi

Apache-2.0 (LICENSE.txt di folder skill) [VERIFIED clone b5f7deb].

Atribusi: skill `pdf` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/pdf/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Render halaman, periksa secara visual" — Poppler render · reportlab · pdfplumber · pypdf. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/pdf/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada PDF yang diproses di demo; alur render-periksa yang divisualkan.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
