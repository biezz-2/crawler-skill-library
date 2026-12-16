# Dossier: skeleton-dither

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/skeleton-dither — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/skeleton-dither/SKILL.md`
  (1782 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): skeleton-dither; When to use; How it works; Tuned parameters (from the original); Implementation steps; React wrapper; Performance; Accessibility; Tuning tips; Demo and verification.
- Berkas di folder sumber (15): `SKILL.md`, `demo/images/album-art.png`, `demo/images/card-avatar.png`, `demo/images/card-cover.png`, `demo/index.html`, `demo/skeleton-dither.js`, `demo/verify.py`, `shots/demo-1-skeleton.png`, `shots/demo-2-decoding.png`, `shots/demo-3-done.png`, `shots/demo-4-dither-preset.png`, `shots/orig-1-skeleton.png`, `shots/orig-2-decoding.png`, `shots/orig-3-done.png`, `skeleton-dither.js`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| skeleton-dither.js + demo/ di sumber | bahan/alat skill | inventaris clone [VERIFIED] |
| Parameter tertala dari ascii-reveal | bahan/alat skill | inventaris clone [VERIFIED] |
| shots pembanding orig vs hasil | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Loading skeleton dan reveal konten/gambar bergaya ASCII/dither: glyph ░▒▓█ berkilau yang ter-decode menjadi teks dan gambar asli, untuk kartu, profil, dashboard, dan hero. Berbasis ascii-reveal oleh Quan Hoang (MIT). [VERIFIED frontmatter sumber]

Alur inti: Tentukan area skeleton (kartu/profil/hero) → Isi glyph ░▒▓█ berkilau selama memuat → Decode progresif menjadi teks/gambar asli → Atur parameter tertala dari aslinya → Cek performa dan aksesibilitas (reduced-motion).

## Lisensi + atribusi

Berbasis ascii-reveal oleh Quan Hoang (MIT) [VERIFIED frontmatter]; lisensi skill ini sendiri tidak dinyatakan — ringkasan orisinal.

Atribusi: skill `skeleton-dither` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/skeleton-dither/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Skeleton yang ter-decode jadi konten" — ASCII ░▒▓█ · decode reveal · ascii-reveal MIT. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/skeleton-dither/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Efek decode demo ditulis ulang sendiri; berkas JS dan gambar demo sumber tidak disalin.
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

## Gelombang 4 (2026-12-16)

Sumber dibuka ulang via raw.githubusercontent.com branch `main`:
`SKILL.md` 11.583 B, `skeleton-dither.js` 19.073 B, `demo/index.html`,
`demo/verify.py` [VERIFIED curl]. Koreksi asumsi: resepnya bukan
Bayer/ordered dither, melainkan glyph dither `░▒▓█` + ramp ASCII per
preset. Demo lama hanya mengacak 3 baris teks, jadi vonis lama
"1:1 dengan deviasi tercatat" belum terbukti di demo.

Demo dibangun ulang satu berkas orisinal yang menjalankan kedua fase
persis parameter sumber: kerangka CSS 3 lapis (base op 0,22 + wave
op 0,75 bergantian 120 ms `steps(1)`, pita mask 55% menyapu
−120%→220% 1,8 dtk `cubic-bezier(.45,.05,.55,.95)`, delay
0,09 dtk/baris, 160 glyph/baris) dengan 4 varian (dither/scan/braille/
terminal), lalu decode radial di satu canvas overlay (offset
`min(jarak/3,2, 220 ms)` fast; teks mengental lewat ramp 70% lalu acak,
angka digit saja; gambar sel kasar→halus per preset, gate radial,
flicker 16%, cross-fade q 0,68/0,74) dengan 4 preset
(decode/dither/terminal/blueprint) dan tempo fast/cinematic, asal
tengah/kiri-atas/klik, perbandingan kerangka biasa vs dither, simulasi
muat penuh, dan jalur reduced-motion (fade 220 ms).

Bukti: `docs/screenshots/motion-gelombang4/skeleton-dither/`
(00 sebelum, 01 kerangka, 02 decode beku 260 ms, 03 preset dither
300 ms, 04 selesai, 05 mobile 390) + `BANDING.md`. Uji CDP real-time:
siap 1,9 dtk, `aria-busy` lepas, tanpa exception. Deviasi: implementasi
orisinal (JS sumber tidak disalin), sampul/avatar SVG buatan demo,
Geist tidak dimuat, watchdog/IntersectionObserver/canvas kedua sumber
tidak direplikasi, wrapper React tidak didemokan. Status tetap
**1:1 dengan deviasi tercatat**, kini terbukti di demo.
