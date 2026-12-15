# Dossier: clone-website

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/clone-website — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/clone-website/SKILL.md`
  (4303 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Clone Website; Scope Defaults; Pre-Flight; Guiding Principles; Phase 1: Reconnaissance; Phase 2: Foundation Build; Phase 3: Component Specification & Dispatch; <ComponentName> Specification; Overview; DOM Structure; Computed Styles (exact values from getComputedStyle); States & Behaviors; Per-State Content (if applicable); Assets.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Ekstraksi CSS/aset per seksi | bahan/alat skill | inventaris clone [VERIFIED] |
| Spec komponen sebagai sumber kebenaran | bahan/alat skill | inventaris clone [VERIFIED] |
| Worktree paralel per builder | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Reverse-engineer dan mengkloning situs per seksi: ekstrak aset, CSS, dan konten, tulis spec per komponen, lalu dispatch builder paralel di worktree. Prinsipnya kelengkapan mengalahkan kecepatan dan build harus selalu ter-compile. [VERIFIED frontmatter + prinsip sumber]

Alur inti: Pre-flight: tentukan cakupan dan URL target → Recon: screenshot, ekstraksi global, sapuan interaksi, topologi → Bangun fondasi: token, font, aset → Ekstrak tiap komponen jadi spec, dispatch builder paralel → QA: bandingkan semua state vs sumber.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `clone-website` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/clone-website/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Ekstrak tampilan DAN perilaku, per seksi" — Reverse-engineering · spec per komponen. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/clone-website/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo tidak mengkloning situs nyata; ia memvisualkan pipeline recon→spec→builder→QA. Hak atas aset target tetap milik pemiliknya.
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
