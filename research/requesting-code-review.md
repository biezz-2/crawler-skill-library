# Dossier: requesting-code-review

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/requesting-code-review — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/requesting-code-review/SKILL.md`
  (395 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Requesting Code Review; When to Request Review; How to Request; Example; Integration with Workflows; Red Flags.
- Berkas di folder sumber (2): `SKILL.md`, `code-reviewer.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| code-reviewer.md (prompt reviewer) | bahan/alat skill | inventaris clone [VERIFIED] |
| Panduan integrasi workflow | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Meminta code review saat menyelesaikan tugas, mengimplementasikan fitur besar, atau sebelum merge, untuk memverifikasi pekerjaan memenuhi kebutuhan, lengkap dengan prompt reviewer dan red flag yang harus dihindari. [VERIFIED frontmatter sumber]

Alur inti: Selesaikan pekerjaan dan tes sendiri dulu → Siapkan ringkasan perubahan dan titik ragu → Minta review ke reviewer/prompt khusus → Tindak lanjuti temuan → Merge setelah gerbang review lolos.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `requesting-code-review` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/requesting-code-review/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Minta review dengan konteks yang cukup" — Sebelum merge · verifikasi pekerjaan. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/requesting-code-review/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo memetakan gerbang review-nya; tidak ada PR nyata.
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
