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

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel,
v1.0.0. Catatan gelombang 7: entri ini pengecualian dari pola koleksi
julianromli yang umumnya tanpa lisensi eksplisit — skill ini menyatakan MIT
di frontmatter-nya; demo/ringkasan tetap orisinal, tidak menyalin teks
panjang, kode, atau aset sumber. Inventaris 36 rule/14 kategori
dikonfirmasi ulang dari halaman sumber 2026-12-16.

Atribusi: skill `react-native-skills` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/react-native-skills/index.html`)

**Vonis demo lama (gelombang 7, 2026-12-16): AI slop templat generik.**
Bukti: CSS-nya memuat adegan tak terpakai dari templat bersama (browser,
sidebar, film, morph, plus-lighter, gutter, dither, grain, iso), isinya hanya
6 kartu kategori + tombol "Putar urutan" yang menyorot kartu bergantian.
Tidak ada satu pun aturan skill yang benar-benar dijalankan.

**Demo baru gelombang 7 (2026-12-16)** — lab performa di dalam bingkai ponsel,
tiga simulator yang menjalankan aturan intinya, bukan memajangnya:

1. **List & scroll (HIGH):** feed 200–10.000 item; mode ScrollView memasang
   semua node vs virtualisasi ala FlashList/LegendList (windowing + overscan,
   ±13 node terpasang untuk 2.000 item). Toggle memo+props primitif, callback
   di-hoist, gambar terkompresi; tombol "Tick parent" membuktikan re-render
   item 0 (pola benar) vs semua node terpasang (pola salah). Uji auto-scroll
   3 detik menghitung frame terbuang. Posisi scroll useState vs shared value
   dengan penghitung re-render header (`scroll-position-no-state`).
2. **Animasi (HIGH):** kartu beranimasi transform/opacity (GPU) vs width/top
   (layout) dengan beban 300 node saudara; slider shared value menurunkan
   skala/rotasi/opacity lewat jalur useDerivedValue (0 re-render) vs
   useState+reaction (terhitung); Pressable tekan-tahan mengikuti gestur
   (`animation-gesture-detector-press`, `ui-pressable`).
3. **Rendering (CRITICAL):** slider isi keranjang + pola `count && <Text>`
   membocorkan angka 0 vs ternary bersih; toggle string tanpa `<Text>`
   memunculkan redbox (`rendering-text-in-text-component`).

Metrik (node terpasang, render awal ms, re-render, fps + grafik waktu frame
p95) diukur live di browser pengunjung. Di bawah lab: penjelajah **36 rule
dalam 14 kategori** persis struktur sumber (Core Rendering CRITICAL 2, List
HIGH 8, Animation HIGH 3, Scroll HIGH 1, Navigation HIGH 1, React State
MEDIUM 3, State Architecture MEDIUM 1, React Compiler MEDIUM 2, UI MEDIUM 9,
Design System MEDIUM 1, Monorepo LOW 2, Third-Party LOW 1, JavaScript LOW 1,
Fonts LOW 1), filter impact + pencarian, tiap rule ringkasan orisinal +
ilustrasi pola salah/benar + nama berkas `rules/*.md`. Tab bawah ponsel
meniru pola navigator native. Screenshot: `demos/react-native-skills/screenshot.png`
(1200×800) dan `docs/screenshots/web-ui-gelombang7/react-native-skills/{desktop,mobile}.png`
(1280×900, 390×844), Chromium headless. QA terprogram: 36 rule/14 kategori
ter-render, overflow-x 0 di lebar 390 dan 1280, tick stabil 0 vs inline 13,
ScrollView 2.000 node vs virtual 13, stray 0 dan redbox muncul, filter
CRITICAL = 2 rule.

## Deviasi dari 1:1 + alasan

1. Tidak ada aplikasi React Native/Expo asli yang dijalankan; perilaku list,
   animasi, scroll, dan rendering disimulasikan di DOM browser sebagai
   analogi UI thread vs JS thread. Metrik adalah pengukuran browser
   pengunjung, bukan perangkat mobile — selisih GPU-vs-layout di ponsel
   kelas bawah lebih besar daripada yang terlihat di desktop.
   Rule yang tidak bisa disimulasikan (monorepo, font, konfigurasi, menu
   native, dsb.) dipetakan sebagai ringkasan di penjelajah rule.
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
