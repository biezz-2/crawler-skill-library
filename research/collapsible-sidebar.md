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

## Gelombang 4 web-ui (2026-12-16)

SKILL.md asli di-fetch ulang dari
https://github.com/julianromli/ai-skills/tree/main/skills/collapsible-sidebar
[VERIFIED 2026-12-16]. Parameter resep yang diterapkan persis di demo baru:
lebar sidebar transisi 200ms `cubic-bezier(0.23,1,0.32,1)` + `overflow:hidden`;
label di `<span class="label">` terpisah dari ikon (ikon tidak bergerak/memudar);
`.label` transisi `opacity 150ms ease-out, display 150ms allow-discrete`
(durasi sama); `@starting-style` sesudah rule dasar; baris 32px desktop /
44px sentuh + `white-space:nowrap`; toggle `<button aria-expanded
aria-controls>` dengan label berubah; `aria-label` tiap tautan + tooltip
nyata di rel ikon; `:focus-visible` terlihat; `prefers-reduced-motion`
mematikan transisi; hover di dalam `@media (hover:hover)`. Sumber pola
sebagaimana dicatat skill: @nonzeroexitcode (Daniel Petho) di Threads;
contoh sumber normal-vs-allow-discrete diterjemahkan jadi sakelar banding
`allow-discrete` di topbar demo (implementasi orisinal, bukan salinan).

Demo dibangun ulang jadi app shell utuh "Ruang Arsip" (studio dokumentasi):
sidebar 232px ↔ rel ikon 64px, grup navigasi + badge (jadi titik di rel),
tooltip fixed di body (sidebar `overflow:hidden` akan memotong tooltip
internal), 9 halaman konten realistis (beranda/proyek/inbox/kalender/
dokumen/analitik/tim/pengaturan/bantuan), palet perintah Ctrl+K,
Ctrl+B ciut/buka, panah ↑/↓ + Home/End di navigasi, Esc menutup
drawer/palet/tooltip, drawer mobile ≤820px (272px, scrim, tombol tutup,
fokus pindah & kembali, label selalu tampil, baris 44px), keadaan ciut
tersimpan di localStorage.

Verifikasi CDP Chromium headless-shell (sampel tiap frame, sesuai bagian
Verify skill sumber) [VERIFIED 2026-12-16]:
- Ciut: `display` tetap `block` sementara opacity 1 → 0,08 (156ms),
  `display:none` pada 165ms.
- Buka: opacity mulai 0 → 1 (155ms) lewat `@starting-style`.
- Sakelar allow-discrete mati: `display:none` di frame pertama (0ms),
  membuktikan beda tekniknya.
- Reduced-motion ter-emulasi: durasi transisi label & sidebar `0s`,
  state berubah seketika.
- Keyboard terprogram: Ctrl+B toggle dua arah, ArrowDown memindah fokus
  Beranda→Kotak masuk, Ctrl+K membuka palet, Esc menutupnya; 9 tautan
  nav semua punya `aria-label`; rel terukur 64px, tooltip di x=74 opacity 1,
  `aria-expanded=false`; drawer mobile `aria-expanded=true`, scrim
  menggelapkan piksel latar 244→149.

Screenshot (dilihat satu per satu; defect kbd search terpotong, tooltip
transparan, tombol wrap, email mepet tepi diperbaiki lalu diambil ulang):
`docs/screenshots/web-ui-gelombang4/sidebar-expanded-1440x900.png`,
`sidebar-collapsed-1440x900.png` (tooltip "Proyek" terlihat),
`sidebar-mobile-drawer-390x844.png`, `sidebar-mobile-390x844.png`.
`demos/collapsible-sidebar/screenshot.png` diperbarui 1200×800.

Deviasi gelombang 4: lebar 232/64px (skill tidak menetapkan angka lebar;
contoh lama katalog 216/62), drawer mobile + palet perintah + penyimpanan
keadaan adalah tambahan app-shell di luar resep skill (skill hanya
mengatur fade label; bagian "When it does not apply" menyarankan
`transform` untuk overlay — drawer memakai itu), tooltip kustom
menggantikan `title` (diizinkan skill: "title (or a real tooltip)").
