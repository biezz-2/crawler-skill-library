# Banding referensi gelombang 3 - pdf

Sumber dibaca ulang 2026-12-16: https://github.com/julianromli/ai-skills/tree/main/skills/pdf
(SKILL.md: When to use, Workflow, Temp and output conventions, Dependencies, Rendering command,
Quality expectations, Final checks; Apache-2.0) [VERIFIED].

Catatan cakupan: skill sumber TIDAK memuat gabung/pisah berkas, isi form, atau OCR.
Kemampuan aslinya: baca/review dengan layout penting, buat PDF programatis (reportlab),
render halaman ke PNG dan inspeksi visual (Poppler `pdftoppm -png`), ekstraksi/cek cepat
(pdfplumber/pypdf, bukan untuk fidelitas layout), konvensi `tmp/pdfs/` + `output/pdf/`,
aturan kualitas (tanpa teks terpotong/tumpang tindih/tabel rusak/kotak hitam, tabel berlabel,
tanda hubung ASCII saja hindari U+2011, tanpa placeholder), cek akhir nol cacat sebelum kirim.
Demo mengikuti cakupan itu, tidak mengarang kemampuan di luar sumber.

## Vonis demo lama (`00-sebelum-demo-lama.png`): SLOP

Templat generik gelombang awal (11.913 byte): 5 kartu bernomor yang di-highlight bergiliran
tombol "Putar urutan", panel alur statis, dan CSS mati untuk adegan lain (browser, sidebar,
film, morph, swatches, dither, grain, iso) yang tidak dipakai. Nol PDF diproses - deviasinya
sendiri mengaku "Tidak ada PDF yang diproses di demo". Mengganti judulnya dengan skill lain
tidak mengubah apa pun.

## Yang dibangun ulang (`demos/pdf/index.html`, satu berkas, tanpa CDN)

Studio PDF interaktif nyata lokal di browser, Bahasa Indonesia:

- Editor dokumen (judul, header, seksi `# `/butir `- `, keterangan + tabel `|`, margin, font,
  footer, nomor halaman, nama berkas) dengan 2 preset orisinal: laporan bersih dan dokumen
  bermasalah.
- Mesin layout A4 satu sumber kebenaran: pratinjau render SVG (peran `pdftoppm`, garis margin,
  zoom, navigasi halaman, penanda merah blok cacat) dan berkas PDF yang diunduh memakai
  layout yang sama persis (generator PDF prosedural peran reportlab, Helvetica, multi-halaman,
  header/footer/nomor halaman, tabel bergaris).
- Pemeriksa cacat menurut Quality expectations + Final checks sumber: dash Unicode/U+2011,
  placeholder `{{...}}`/TODO, glif di luar WinAnsi (kotak hitam), tabel tak berlabel/rusak
  (sel tak seragam), kata lebih lebar dari kolom (terpotong), header/footer/nomor halaman,
  margin/font, nama berkas stabil-deskriptif. Skor 100 - 12/cacat - 5/peringatan, klik temuan
  melompat ke kolom penyebab, daftar cek akhir lolos/belum, strip alur 5 langkah berstatus nyata.
- Ekstraktor PDF lokal (peran pdfplumber/pypdf): unggah/seret berkas atau ekstrak dari PDF
  hasil generate; parser stream teks termasuk FlateDecode, pengelompokan baris per posisi,
  baris tabel dikenali dari sel sebaris, statistik halaman/kata/baris/tabel/font/metadata.
  PDF pindai/terenkripsi/object stream dilaporkan gagal jujur, tidak ditebak.
- Panel perintah setara: `pdftoppm -png output/pdf/<nama> tmp/pdfs/<prefix>` mengikuti nama
  berkas, instalasi uv/pip + Poppler macOS/Ubuntu, tanpa env wajib.

## Bukti terukur

- Node (fungsi murni diekstrak dari berkas demo): preset bersih skor 100, 0 cacat, 1 halaman,
  PDF 4.048 byte; dokumen 8 seksi jadi 2 halaman.
- Poppler asli memvalidasi PDF hasil generate [VERIFIED]: `pdfinfo` A4 595.28x841.89 pt,
  PDF 1.4, judul metadata terbaca; `pdftotext` mengeluarkan isi utuh; `pdftoppm -png`
  berhasil me-render; dokumen panjang: "Halaman 1 dari 2" dan "Halaman 2 dari 2" terbaca.
- Ekstraksi balik PDF hasil generate: 1 halaman, 137 kata, 5 baris tabel, judul metadata benar.
- Ekstraksi stream FlateDecode buatan (zlib): teks terkompresi terbaca utuh sesudah parser
  memakai `/Length` dict untuk memotong stream secara tepat.
- Chromium headless selftest (`?selftest=1`) desktop 1440 dan mobile 390: bersih skor=100
  error=0, rusak skor=0 error=6 warn=6, overflowX=-15 (tanpa overflow), consoleErrors=0.
- Screenshot: `hasil-desktop-1440.png`, `hasil-bermasalah-1440.png`, `hasil-mobile-390.png`
  (diperiksa visual), `demos/pdf/screenshot.png` diperbarui 1200x800.

## Deviasi

Generator PDF, perender pratinjau, dan parser ekstraksi prosedural lokal di browser sebagai
pengganti reportlab/Poppler/pdfplumber di mesin pengguna - dinyatakan terbuka di demo.
Lebar karakter Helvetica diperkirakan dari tabel metrik kelas karakter, bukan metrik AFM penuh.
Ekstraktor tidak menangani PDF terenkripsi, object stream terkompresi, atau teks hasil pindai
(OCR memang di luar skill sumber). Teks preset dan penjelasan ditulis orisinal; teks SKILL.md
sumber tidak disalin selain perintah/istilah teknis yang memang harus persis.
