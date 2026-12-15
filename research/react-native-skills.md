# Dossier: react-native-skills

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/react-native-skills — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/react-native-skills/SKILL.md`
  (575 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): React Native Skills; When to Apply; Rule Categories by Priority; Quick Reference; How to Use; Full Compiled Document.
- Berkas di folder sumber (42): `AGENTS.md`, `README.md`, `SKILL.md`, `metadata.json`, `rules/_sections.md`, `rules/_template.md`, `rules/animation-derived-value.md`, `rules/animation-gesture-detector-press.md`, `rules/animation-gpu-properties.md`, `rules/design-system-compound-components.md`, `rules/fonts-config-plugin.md`, `rules/imports-design-system-folder.md`, `rules/js-hoist-intl.md`, `rules/list-performance-callbacks.md`, `rules/list-performance-function-references.md`, `rules/list-performance-images.md`, `rules/list-performance-inline-objects.md`, `rules/list-performance-item-expensive.md`, `rules/list-performance-item-memo.md`, `rules/list-performance-item-types.md`, `rules/list-performance-virtualize.md`, `rules/monorepo-native-deps-in-app.md`, `rules/monorepo-single-dependency-versions.md`, `rules/navigation-native-navigators.md` … (+18 berkas lain).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| rules/ list, animation, navigation, ui, state, rendering, monorepo, config | bahan/alat skill | inventaris clone [VERIFIED] |
| metadata author vercel v1.0.0 | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Praktik terbaik React Native dan Expo dari Vercel: performa list, animasi, navigasi native, pola UI, manajemen state, rendering, monorepo, dan konfigurasi, dalam puluhan berkas rules/. [VERIFIED frontmatter: author vercel, license MIT]

Alur inti: Virtualisasi list dan memo item → Animasi dengan nilai turunan di UI thread → Navigasi native → Design system compound components → Kunci versi dependensi native di monorepo.

## Lisensi + atribusi

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.

Atribusi: skill `react-native-skills` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/react-native-skills/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"List dan animasi adalah medan tempurnya" — React Native + Expo · performa mobile. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/react-native-skills/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada aplikasi mobile yang dijalankan; kategori aturannya yang dipetakan.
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
