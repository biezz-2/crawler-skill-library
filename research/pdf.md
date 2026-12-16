# Dossier: pdf

Tanggal riset: 2026-12-15, dibaca ulang dan demo dibangun ulang 2026-12-16 (referensi gelombang 3). Status fidelitas: **1:1 dengan deviasi tercatat**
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

Vonis demo lama (gelombang awal): **SLOP** - templat generik 5 kartu + tombol "Putar urutan",
CSS mati adegan lain, nol PDF diproses. Bukti banding:
`docs/screenshots/referensi-gelombang3/pdf/` (`00-sebelum-demo-lama.png`, `BANDING.md`).

Demo gelombang 3 (satu berkas, tanpa CDN, Bahasa Indonesia) menjalankan alur sumber nyata
lokal di browser: editor dokumen + 2 preset orisinal (laporan bersih, dokumen bermasalah);
mesin layout A4 satu sumber kebenaran untuk pratinjau render SVG (peran `pdftoppm`: garis
margin, zoom, navigasi halaman, penanda blok cacat) dan PDF yang benar-benar diunduh
(generator prosedural peran reportlab, multi-halaman, header/footer/nomor halaman, tabel);
pemeriksa cacat menurut Quality expectations + Final checks (dash Unicode/U+2011, placeholder,
glif luar WinAnsi/kotak hitam, tabel tak berlabel/rusak, teks terpotong, header/footer/nomor
halaman, margin/font, nama berkas) dengan skor dan klik-temuan-ke-kolom; ekstraktor PDF lokal
(peran pdfplumber/pypdf: unggah/seret atau dari PDF hasil generate, stream FlateDecode,
baris tabel dari sel sebaris, statistik halaman/kata/font/metadata, gagal dilaporkan jujur);
panel perintah `pdftoppm -png output/pdf/<nama> tmp/pdfs/<prefix>` + instalasi dependensi.
Screenshot `demos/pdf/screenshot.png` (1200x800) diperbarui dari demo baru.

Cakupan jujur: skill sumber tidak memuat gabung/pisah berkas, isi form, atau OCR, jadi demo
tidak mengarang kemampuan itu.

Verifikasi 2026-12-16 [VERIFIED]: preset bersih skor 100/0 cacat, PDF 4.048 byte divalidasi
Poppler asli (`pdfinfo` A4 PDF 1.4, `pdftotext` utuh, `pdftoppm -png` berhasil, dokumen
8 seksi = 2 halaman dengan nomor halaman benar); ekstraksi balik 137 kata/5 baris tabel;
stream FlateDecode buatan terbaca; Chromium headless selftest desktop 1440 + mobile 390:
rusak skor 0 (6 cacat, 6 peringatan), overflow 0, error konsol 0.

## Deviasi dari 1:1 + alasan

1. Generator PDF, perender pratinjau, dan parser ekstraksi prosedural lokal di browser
   menggantikan reportlab/Poppler/pdfplumber di mesin pengguna; dinyatakan terbuka di demo.
2. Lebar karakter Helvetica dari tabel metrik kelas karakter, bukan AFM penuh.
3. Ekstraktor tidak menangani PDF terenkripsi, object stream terkompresi, atau pindaian
   (OCR di luar skill sumber); kegagalan dilaporkan, tidak ditebak.
4. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali perintah/istilah teknis
   dan parameter yang memang harus persis.
5. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke perpustakaan; tautan
   sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- reportlab/pdfplumber/pypdf tidak dijalankan; yang divalidasi Poppler asli (`pdfinfo`/
  `pdftotext`/`pdftoppm`) atas PDF hasil generator demo, 2026-12-16.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
