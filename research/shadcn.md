# Dossier: shadcn

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/shadcn — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/shadcn/SKILL.md`
  (2035 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): shadcn/ui; Current Project Context; Principles; Critical Rules; Key Patterns; Component Selection; Key Fields; Component Docs, Examples, and Usage; Workflow; Updating Components; Quick Reference; Create a new project.; Create a monorepo project.; Initialize existing project..
- Berkas di folder sumber (13): `SKILL.md`, `agents/openai.yml`, `assets/shadcn-small.png`, `assets/shadcn.png`, `cli.md`, `customization.md`, `evals/evals.json`, `mcp.md`, `rules/base-vs-radix.md`, `rules/composition.md`, `rules/forms.md`, `rules/icons.md`, `rules/styling.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| rules: styling, forms, composition, icons, base-vs-radix | bahan/alat skill | inventaris clone [VERIFIED] |
| cli.md, customization.md, mcp.md | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mengelola komponen dan proyek shadcn: menambah, mencari, memperbaiki, men-debug, menata, dan menyusun UI, dengan konteks proyek, dokumentasi komponen, registry, dan preset. Berlaku untuk proyek dengan components.json. [VERIFIED frontmatter sumber]

Alur inti: Baca konteks proyek dari components.json → Cari komponen/registry yang tepat → Tambah komponen lewat CLI → Susun UI dari komponen, ikuti aturan styling/form → Perbarui komponen dengan hati-hati.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `shadcn` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/shadcn/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Pakai komponen, bukan markup kustom" — Komponen, registry, preset · components.json. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/shadcn/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada proyek shadcn yang dijalankan; prinsip komposisinya yang dipetakan. Entri shadcn-ui lama di katalog tetap terpisah.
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
