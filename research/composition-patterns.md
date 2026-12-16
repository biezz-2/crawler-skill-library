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

### Gelombang 5 (2026-12-16) — playground refactor interaktif

Demo dibangun ulang jadi alat interaktif nyata bernuansa dev-tool
monokrom (Vercel/Geist), bukan lagi lima kartu statis:

- **Playground refactor Tabs**: lima switch langkah (compound
  components → varian eksplisit → state lewat context → children di
  atas render props → React 19 ref sebagai prop). Kode "sesudah"
  digenerate live dari kombinasi switch yang menyala (baris hasil
  refactor ditandai hijau, sisa pola lama merah), berdampingan dengan
  kode "sebelum" berenam boolean; tombol Salin menyalin kode hasil.
- **Pratinjau hidup**: Tabs sungguhan yang bisa diklik. Selama langkah
  varian mati, mode boolean tampil konflik (`isPill` + `isBordered`
  menyala bersamaan, ditandai amber) dan pemilih variant terkunci;
  sesudahnya variant `"underline" | "pill" | "boxed"` mengubah gaya
  tab seketika. Chip status menunjukkan props drilling vs
  `TabsContext { active, variant }`; tombol fokus-via-ref baru aktif
  setelah langkah React 19.
- **Metrik kombinasi**: boolean tersisa, kombinasi mungkin (2⁶ = 64
  turun ke 2⁰ = 1), dan status kombinasi invalid berubah mengikuti
  langkah, lengkap dengan vonis per tahap dan tombol terapkan-semua /
  ulang.
- **Penjelajah 8 rules**: kartu P1–P8 berkelompok Arsitektur (2),
  State (3), Pola (2), React 19 (1) dengan filter kategori, nama
  berkas `rules/…` persis inventaris sumber, panel detail
  masalah/solusi + contoh kode orisinal, dan tombol "Terapkan di
  playground" yang menyalakan langkah terkait. Kartu menandai aturan
  yang langkahnya sudah diterapkan.
- Screenshot: `demos/composition-patterns/screenshot.png` dan
  `docs/screenshots/web-ui-gelombang5/composition-desktop.png`
  (1440×1000), `composition-mobile.png` (390×844), diambil Chromium
  headless lokal dan dilihat visual; keadaan akhir (5/5 langkah,
  variant boxed/underline, tab berganti, filter State) diuji lewat
  salinan uji + dump DOM, sintaks JS lolos `node --check`.

## Deviasi dari 1:1 + alasan

1. (Gelombang 5) Kedelapan aturan kini tampil semua, tetapi urutan
   prioritas P1–P8 dan pengelompokannya disusun demo dari nama berkas
   dan kategori `rules/` pada inventaris clone; teks prioritas persis
   sumber (bagian "Rule Categories by Priority") tidak dibaca ulang
   dan tidak disalin, jadi urutan ini rekonstruksi, bukan kutipan.
   Tiga aturan State (lift-state, context-interface,
   decouple-implementation) dipetakan ke satu switch langkah context
   yang sama.
2. (Gelombang 5) Contoh Tabs, seluruh kode sebelum/sesudah, metrik
   kombinasi (enam boolean contoh dari SKILL.md perpustakaan), dan
   penjelasan masalah/solusi adalah tulisan orisinal demo; bukan
   contoh dari berkas rules sumber. Angka boolean tersisa per langkah
   adalah model pengajaran demo, bukan parameter sumber.
3. Demo lama merangkum delapan aturan jadi lima kartu keputusan; teks aturan sumber tidak disalin. (Digantikan gelombang 5 di atas.)
4. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
5. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
