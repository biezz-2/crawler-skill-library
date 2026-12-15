# Dossier: composition-patterns

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/composition-patterns — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/composition-patterns/SKILL.md`
  (383 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): React Composition Patterns; When to Apply; Rule Categories by Priority; Quick Reference; How to Use; Full Compiled Document.
- Berkas di folder sumber (14): `AGENTS.md`, `README.md`, `SKILL.md`, `metadata.json`, `rules/_sections.md`, `rules/_template.md`, `rules/architecture-avoid-boolean-props.md`, `rules/architecture-compound-components.md`, `rules/patterns-children-over-render-props.md`, `rules/patterns-explicit-variants.md`, `rules/react19-no-forwardref.md`, `rules/state-context-interface.md`, `rules/state-decouple-implementation.md`, `rules/state-lift-state.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| 8 berkas rules/ terprioritas | bahan/alat skill | inventaris clone [VERIFIED] |
| metadata.json author vercel v1.0.0 | bahan/alat skill | inventaris clone [VERIFIED] |
| AGENTS.md kompilasi penuh | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Pola komposisi React yang skalabel dari Vercel: compound components, varian eksplisit menggantikan boolean prop, state lewat context, dan perubahan API React 19. Delapan aturan terprioritas di folder rules/. [VERIFIED frontmatter: author vercel, license MIT]

Alur inti: Identifikasi boolean prop yang berproliferasi → Pecah jadi compound components dengan context → Ganti mode boolean dengan varian eksplisit → Angkat state ke provider, pisahkan implementasi → Terapkan API React 19 (ref sebagai prop).

## Lisensi + atribusi

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.

Atribusi: skill `composition-patterns` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/composition-patterns/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Hentikan proliferasi boolean prop" — React · compound components · React 19. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/composition-patterns/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo merangkum delapan aturan jadi lima kartu keputusan; teks aturan sumber tidak disalin.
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
