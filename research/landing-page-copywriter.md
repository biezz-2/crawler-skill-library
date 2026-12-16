# Dossier: landing-page-copywriter

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/landing-page-copywriter — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/landing-page-copywriter/SKILL.md`
  (691 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Landing Page Copywriter; Instructions; Example Triggers; Output Quality.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Kerangka PAS/AIDA/StoryBrand | bahan/alat skill | inventaris clone [VERIFIED] |
| Contoh pemicu + standar kualitas | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Menulis copy landing page berkonversi tinggi dengan kerangka PAS, AIDA, dan StoryBrand: headline, value proposition, CTA, dan seksi halaman lengkap yang dioptimalkan untuk konversi. [VERIFIED frontmatter sumber]

Alur inti: Pahami produk, audiens, dan keberatan utama → Pilih kerangka: PAS, AIDA, atau StoryBrand → Tulis headline + value proposition → Susun seksi halaman mengikuti kerangka → Satu CTA utama, periksa kualitas output.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `landing-page-copywriter` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/landing-page-copywriter/index.html`)

Dibangun ulang 2026-12-16 (gelombang anti-slop). Demo lama dinilai generik:
CSS template bersama dengan adegan mati (browser/sidebar/film/morph yang tidak
dipakai), hanya daftar 5 item + tombol "Putar urutan", dan keliru menyebut
"CTA tunggal" padahal sumber meminta CTA diulang sepanjang halaman.
Sumber diverifikasi ulang 2026-12-16 dari halaman GitHub SKILL.md (struktur
sama dengan clone b5f7deb): 6 pertanyaan intake, 3 kerangka beserta langkahnya,
format output 8 seksi (Hero, Problem, Solution, How It Works, Social Proof,
Pricing opsional, FAQ 5–7, Final CTA) + Optimization Notes, aturan CTA
(kata kerja, spesifik, orang pertama, urgensi, larangan "Submit/Click Here"),
dan checklist Output Quality 10 poin. Skill sumber murni teks, tidak ada UI
yang bisa dibandingkan pixel-per-pixel.

Demo baru satu berkas menjalankan alur itu sebagai meja naskah copywriter
(lembar manuskrip bergaris margin merah, stempel seksi, marginalia kerangka,
stabilo): form brief 6 pertanyaan intake (contoh terisi jasa press pelek dari
contoh pakai katalog), pemilih kerangka PAS/AIDA/StoryBrand yang mengubah
langkah, headline, dan label marginalia tiap seksi, naskah 8 seksi yang
tersusun langsung dari brief (headline dihitung kata terhadap batas ≤10,
harga bisa dimatikan), panel standar kualitas 10 cek yang dinilai dari naskah
(termasuk flag CTA generik), catatan optimasi A/B, dan tombol salin naskah
berformat per seksi. Font Fraunces/Archivo/Space Mono via Google Fonts CDN
dengan fallback sistem. Screenshot `demos/landing-page-copywriter/screenshot.png`
(1200×800) dari Chromium headless lokal; tampilan mobile 390px dan seksi
tengah/bawah diperiksa visual, marginalia yang terpotong diperbaiki.
Uji interaksi headless: klik StoryBrand mengganti headline, CTA "Submit"
menurunkan skor 10/10 → 9/10 dan memunculkan peringatan CTA generik.

## Deviasi dari 1:1 + alasan

1. Demo menjalankan kerangka dengan contoh orisinal jasa press pelek;
   tidak ada copy klien dan tidak ada teks sumber yang disalin. Sebagian
   cek kualitas (emosional-logis, urgensi, mudah dipindai) bersifat
   struktural dari templat seksi, bukan penilaian semantik atas teks bebas.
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
