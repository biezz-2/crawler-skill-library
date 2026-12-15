# Dossier: scrollbar-gutter

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/scrollbar-gutter — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/scrollbar-gutter/SKILL.md`
  (691 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Scrollbar Gutter; Decision Tree; Exact Recipes; Guardrails; Verification (Mandatory); Sources.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Pohon keputusan + resep persis | bahan/alat skill | inventaris clone [VERIFIED] |
| Guardrail + verifikasi wajib | bahan/alat skill | inventaris clone [VERIFIED] |
| Sumber referensi | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mencegah layout shift horizontal 12-15px saat scrollbar klasik muncul/hilang (list/tabel rata kanan, scroll-lock modal/drawer) memakai scrollbar-gutter: stable dengan guardrail lintas OS dan library scroll-lock. [VERIFIED frontmatter sumber]

Alur inti: Kenali kasus: list overflow atau scroll-lock halaman → Terapkan scrollbar-gutter: stable pada kontainer → Periksa interaksi dengan library scroll-lock → Verifikasi wajib: tidak ada lompatan saat scrollbar muncul → Cek lintas OS (scrollbar overlay vs klasik).

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `scrollbar-gutter` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/scrollbar-gutter/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Angka kanan tidak lagi melompat 12-15px" — scrollbar-gutter: stable · anti layout-shift. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/scrollbar-gutter/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menerapkan properti yang sama pada dua kotak pembanding; scroll untuk melihat bedanya.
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
