# Dossier: plus-lighter-text

Tanggal riset: 2026-12-15, dibaca ulang + demo dibangun ulang 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (struktur dua adegan video
sumber direplikasi dalam implementasi orisinal; teks/gambar sumber tidak
disalin — lihat Deviasi). Bukan 1:1 penuh: tidak ada bukti pixel-per-pixel
terhadap frame video asli.

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/plus-lighter-text —
  clone sparse `--filter=blob:none` ke `~/.cache/plt-src` pada 2026-12-16,
  HEAD `ea6d477e82ecfd65e6cf857b62cb47f3aca1e9de` (2026-12-15) [VERIFIED].
  HEAD sebelumnya `b5f7deb` (2026-12-14) yang dicatat riset awal sudah bergeser.
- `SKILL.md` sumber kini **punya frontmatter** (name + description panjang),
  926 kata; catatan katalog lama "[tanpa frontmatter]" sudah basi.
- Struktur SKILL.md: The rule; What the video shows; How to apply
  (CSS + decision flow + tuning); Checks before shipping; Caveats.
- Berkas folder sumber (4): `SKILL.md`,
  `reference/blue-opacity-vs-plus-lighter.jpg` (1200×1200),
  `reference/dark-opacity-vs-blend.jpg` (1200×1200),
  `reference/video-frames-sheet.jpg`. Ketiga gambar dibuka dan dibandingkan
  visual dengan demo, tidak disalin.
- Akar teknik menurut SKILL.md: pos Emil Kowalski di X
  (https://x.com/emilkowalski/status/2132510977698783668, 14 Des 2026) dan
  video perbandingan 8,5 detiknya. Pos X itu sendiri tidak dibuka dalam
  riset ini; isinya dikutip SKILL.md.

## Isi kunci sumber (ringkasan orisinal)

- Aturan: teks melunak/sekunder di atas latar berwarna/gradien/tekstur jangan
  diturunkan opacity-nya; pakai `mix-blend-mode: plus-lighter`.
- Opacity mencampur: `alpha*teks + (1-alpha)*latar` → keruh/datar.
  Plus-lighter menambah: `min(1, latar+teks)` per kanal → lebih terang,
  berona latar, seperti cahaya.
- Video: split-screen, latar+teks sama. Adegan 1 (0–5 dtk) gradien biru
  (biru tua kiri-atas ke biru muda kanan-bawah, streak diagonal lembut
  bergerak), headline besar 3 baris tengah, label mono kiri-bawah
  `opacity: 0.5` (atas) dan `mix-blend-mode: plus-lighter` (bawah).
  Adegan 2 (5–8,5 dtk) latar gelap kehijauan bertekstur garis, nav mono
  5 item, label bawah dua baris `color-dodge` lalu `plus-lighter`.
- Tuning: abu teks = kekuatan (lebih gelap = lebih lembut, putih maksimum);
  nilai abu persis di video tidak dinyatakan, tuning dengan mata.
- Decision flow: primer/warna persis → tanpa blend; latar gelap/nada tengah
  → plus-lighter; latar terang → terpotong ke putih, pakai warna solid;
  fallback mesin lama → `color-dodge` tepat sebelum `plus-lighter`.
  `isolation: isolate` untuk mengurung blend.
- Caveat sumber: pasangan color-dodge+plus-lighter sebagai fallback adalah
  inferensi dari label video; kecocokan separuh blend belum diverifikasi
  dengan re-render oleh penulis skill.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone
ea6d477] — entri ini ringkasan orisinal + atribusi; teks/kode/gambar sumber
tidak disalin. Atribusi: skill `plus-lighter-text` dari koleksi
julianromli/ai-skills; teknik dari Emil Kowalski (tautan di atas).

## Demo lama — vonis jujur (sebelum bangun ulang)

Template generik bersama banyak entri: palet ungu, serif Georgia, satu
kalimat di gradien ungu-oranye yang tidak ada di sumber, 3 kartu
(Aturan/Kenapa/Cek) dengan kartu ketiga orphan, tombol "Putar urutan" yang
hanya menggeser highlight kartu, CSS mati untuk browser/sidebar/film/morph
yang tidak dipakai. Tekniknya benar secara harfiah tapi tidak menunjukkan
perbandingan opacity vs blend yang jadi inti skill, tidak ada adegan nav
gelap, tidak ada caveat latar terang yang bisa dilihat. Dinilai slop
generik dan dibangun ulang.

## Demo baru (`demos/plus-lighter-text/index.html`)

Implementasi orisinal satu berkas, struktur mengikuti video sumber:

1. **Gradien biru** — split-screen atas `opacity: 0.5`, bawah
   `plus-lighter`, headline Indonesia 3 baris yang sama di kedua separuh,
   label mono kiri-bawah persis pola sumber, streak diagonal bergerak
   (bisa dijeda, hormat `prefers-reduced-motion`). Warna gradien disampel
   dari frame referensi (mis. #122b90 kiri-atas, #2c65f2 tengah,
   #b3d9fe kanan-bawah) — pengukuran warna, bukan menyalin gambar.
2. **Nav gelap** — tekstur gelap kehijauan (garis horizontal + diagonal
   dibuat CSS), nav mono 5 item, label dua baris color-dodge/plus-lighter.
3. **Latar terang** — adegan tambahan untuk caveat: plus-lighter hilang
   terpotong ke putih vs warna solid berkontras.
4. Slider kekuatan teks blend (abu 40–255, default #8c8c8c) menggerakkan
   warna teks blend + kode contoh; panel rumus dengan batang penjumlahan
   kanal R/G/B terhitung live per adegan; alur keputusan; cek sebelum kirim.
5. Screenshot `screenshot.png` 1200×800 via `scripts/demo_screenshots.py`;
   adegan gelap/terang dan lebar 390px juga difoto dan diperiksa visual
   2026-12-16. Cacat yang ditemukan dan diperbaiki sendiri: nav blend awal
   nyaris sama terang dengan versi opacity (abu sama di latar nyaris hitam)
   → dinaikkan +65 khusus nav; gradien terang diperdalam sedikit agar teks
   yang hilang masih terbaca sebagai hantu.

## Deviasi dari 1:1 + alasan

1. Headline dan label nav berbahasa Indonesia, bukan teks video asli
   (lisensi tidak eksplisit; ringkasan orisinal).
2. Gradien/tekstur/streak dibuat ulang CSS dari sampel warna frame, bukan
   aset video; gerakan streak adalah pendekatan, bukan timing video 8,5 dtk.
3. Adegan latar terang tidak ada di video; ditambah untuk menunjukkan
   caveat decision flow sumber.
4. Nilai abu teks blend tidak dinyatakan sumber; default demo pilihan
   tuning sendiri dan bisa digeser.
5. Teks SKILL.md diringkas orisinal; yang verbatim hanya nama properti,
   label deklarasi CSS, dan rumus.

## Yang tidak terverifikasi

- Pos X Emil Kowalski dan video aslinya tidak dibuka langsung; deskripsi
  video bersumber SKILL.md + frame referensi di repo.
- Kecocokan pixel demo terhadap frame video tidak diukur; klaim berhenti di
  "1:1 dengan deviasi tercatat".
- `data/catalog.json` (file bersama, tidak disentuh gelombang ini) masih
  menyebut HEAD lama dan "[tanpa frontmatter]"; perlu disegarkan induk.
