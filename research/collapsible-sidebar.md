# Dossier: collapsible-sidebar

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/collapsible-sidebar — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/collapsible-sidebar/SKILL.md`
  (613 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Collapsible sidebar (allow-discrete fade); The problem; Recipe; Tailwind v4; Accessibility; When it does not apply; Browser support; Verify.
- Berkas di folder sumber (2): `SKILL.md`, `examples/index.html`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| transition-behavior: allow-discrete | bahan/alat skill | inventaris clone [VERIFIED] |
| @starting-style | bahan/alat skill | inventaris clone [VERIFIED] |
| examples/index.html di sumber | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Sidebar yang menciut jadi rel ikon: label memudar keluar sebelum display:none dan memudar masuk saat ditampilkan, memakai CSS transition-behavior allow-discrete + @starting-style, tanpa library animasi JS. [VERIFIED frontmatter sumber]

Alur inti: Tentukan lebar penuh dan lebar rel ikon → Transisikan opacity label lebih dulu → Pakai allow-discrete agar display ikut bertransisi → @starting-style untuk fade-in saat label kembali → Cek aksesibilitas: fokus, aria-expanded, reduced-motion.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `collapsible-sidebar` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/collapsible-sidebar/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Ruang kerja" — allow-discrete · @starting-style · tanpa library. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/collapsible-sidebar/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menerapkan teknik yang sama persis dalam CSS sendiri; contoh sumber tidak disalin.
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
