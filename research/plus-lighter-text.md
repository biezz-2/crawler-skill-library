# Dossier: plus-lighter-text

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/plus-lighter-text — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/plus-lighter-text/SKILL.md`
  (936 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Plus-lighter text on colored backgrounds; The rule; What the video shows; How to apply; Checks before shipping; Caveats.
- Berkas di folder sumber (4): `SKILL.md`, `reference/blue-opacity-vs-plus-lighter.jpg`, `reference/dark-opacity-vs-blend.jpg`, `reference/video-frames-sheet.jpg`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| mix-blend-mode: plus-lighter | bahan/alat skill | inventaris clone [VERIFIED] |
| reference/ perbandingan opacity vs plus-lighter (gambar, tidak disalin) | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Teks di atas latar berwarna memakai mix-blend-mode: plus-lighter alih-alih opacity, sehingga terbaca seperti cahaya, bukan keruh. Dilengkapi perbandingan visual biru/gelap dan caveat pemakaiannya. [VERIFIED README + judul SKILL.md sumber; tanpa frontmatter]

Alur inti: Identifikasi teks sekunder di atas latar berwarna → Ganti opacity dengan mix-blend-mode: plus-lighter → Pilih warna teks terang yang menyala di latar itu → Cek kontras di tiap warna latar → Perhatikan caveat: latar sangat terang.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `plus-lighter-text` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/plus-lighter-text/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Teks di atas warna harus menyala, bukan keruh" — mix-blend-mode: plus-lighter · bukan opacity. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/plus-lighter-text/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menerapkan blend yang sama pada gradien sendiri; gambar referensi sumber tidak disalin.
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
