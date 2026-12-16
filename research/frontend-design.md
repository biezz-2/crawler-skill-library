# Dossier: frontend-design

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/frontend-design — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/frontend-design/SKILL.md`
  (583 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Design Thinking; Frontend Aesthetics Guidelines.
- Berkas di folder sumber (2): `LICENSE.txt`, `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Panduan estetika frontend | bahan/alat skill | inventaris clone [VERIFIED] |
| LICENSE.txt Apache-2.0 | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Membuat antarmuka frontend khas berkualitas produksi: arah desain yang disengaja untuk komponen, halaman, poster, dan aplikasi, menghindari estetika AI generik. [VERIFIED frontmatter sumber]

Alur inti: Tentukan tujuan, audiens, dan nada → Pilih arah estetika yang tegas → Terapkan tipografi, warna, gerak secara konsisten → Bangun kode produksi → Periksa tidak ada pola generik yang tersisa.

## Lisensi + atribusi

Apache-2.0 (LICENSE.txt di folder skill) [VERIFIED clone b5f7deb].

Atribusi: skill `frontend-design` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/frontend-design/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Arah desain yang berani dan spesifik" — Anti estetika AI generik · produksi. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/frontend-design/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo merangkum prinsipnya jadi lima keputusan; tidak ada antarmuka klien yang direplikasi.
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

## Gelombang 5 (2026-12-16): demo dibangun ulang

Demo lama ironisnya melanggar skillnya sendiri: ungu generik (`#6d3fd4`),
kartu seragam beradius besar, lima keputusan sebagai daftar — bukan bukti
arah desain. Dibangun ulang satu berkas
(`demos/frontend-design/index.html`, implementasi orisinal):

- Satu halaman produk fiktif utuh, "Tungku-04" tungku arang meja besi cor
  (nav, hero, ilustrasi garis SVG beranotasi, angka kunci, tiga alasan
  bentuk, tabel spesifikasi, catatan bengkel, footer) dengan copy spesifik
  berbahasa Indonesia; CTA menambah keranjang sungguhan.
- Pemilih tiga arah desain atas brief yang sama, satu DOM: **Editorial
  Cetak** (Fraunces 900 + italic + drop cap, kertas krem/merah bata,
  grid asimetris 7:5, hairline, rise 650 ms), **Brutalis Industri**
  (Archivo 900 uppercase + baris outline, putih/hitam/kuning hazard,
  border 3px + bayangan keras, marquee label, gerak snap `steps()`),
  **Deco Malam** (Poiret One berjarak, hijau botol/emas/krem, simetri
  tengah, garis ganda, ornamen kipas matahari berputar 90 dtk, fade 1 dtk).
  Tipografi, warna, gerak, dan layout berubah koheren per arah;
  `?arah=brutal|deco` memilih arah awal.
- Panel design thinking di samping halaman berganti isi per arah: tujuan/
  audiens/nada, tipografi, warna, layout, gerak, yang sengaja dihindari,
  plus cek pola generik (gradien ungu-biru, kartu seragam, font aman,
  gerak dekoratif — semua ditolak).
- Font Google Fonts (Fraunces, Archivo, IBM Plex Mono, Poiret One, Jost)
  dengan fallback stack; `prefers-reduced-motion` dihormati.

Bukti: screenshot Chromium headless dilihat —
`docs/screenshots/web-ui-gelombang5/frontend-design-desktop.png`
(1440×1000), `frontend-design-mobile.png` (390×844), arah Brutalis dan
Deco pada 1440×1400, halaman penuh Editorial 1440×2700; screenshot demo
1200×800 diperbarui; `node --check` atas skrip demo lolos. Cacat yang
ditemukan dari screenshot dan diperbaiki: drop cap menyisakan "ungku-04"
(copy diganti) dan tampil sans (font `::first-letter` dieksplisitkan),
caption "skala 1 : 4" patah, anotasi laci abu tidak sejajar laci, badge
dan frame-tag mobile patah/terpotong, huruf pertama lede ikut bold 900 di
arah Brutalis/Deco, baris emas Deco kena synthetic-bold (Poiret One hanya
400), figur Brutalis raksasa (dibatasi 740 px).

Deviasi gelombang 5: tidak ada antarmuka klien yang direplikasi (skill
sumber memang panduan, bukan alat); produk, merek, harga, dan ilustrasi
fiktif orisinal dan dinyatakan fiktif di halaman; tiga arah adalah contoh
keputusan demo, bukan daftar arah dari sumber. Status fidelitas tetap
**1:1 dengan deviasi tercatat**.
