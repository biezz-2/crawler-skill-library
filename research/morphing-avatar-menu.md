# Dossier: morphing-avatar-menu

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/morphing-avatar-menu — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/morphing-avatar-menu/SKILL.md`
  (1398 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Morphing Avatar Menu; When to Use (and When to Skip); Core Architecture: Two Shared Elements, One Spring; Exact Timing & Choreography; Non-Negotiable Implementation Rules; Reference Skeleton (React + Motion); Accessibility & Polish Checklist.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + Motion layoutId | bahan/alat skill | inventaris clone [VERIFIED] |
| Timing persis: 180ms masuk, 120ms keluar | bahan/alat skill | inventaris clone [VERIFIED] |
| Skeleton referensi di sumber | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Komponen avatar-ke-menu morphing di React + Motion: avatar lingkaran membesar jadi kartu menu akun dengan dual layoutId ("card" dan "avatar"), satu spring bersama, fade-in konten tertunda 180ms, exit konten-dulu 120ms. [VERIFIED frontmatter + tabel timing sumber]

Alur inti: Dua elemen bersama: card + avatar, satu spring → Spring ekspresif: duration 0.5, bounce 0.25 (enterprise: 0.35, bounce 0) → Konten fade-in delay 180ms, durasi 200ms easeOut → Exit: konten hilang 120ms easeIn sebelum kartu menyusut → Cek aksesibilitas dan polish.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `morphing-avatar-menu` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/morphing-avatar-menu/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Avatar membesar jadi kartu menu" — Dual layoutId · satu spring bersama. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/morphing-avatar-menu/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menerapkan koreografi timing yang sama dengan transisi CSS sendiri; klik avatar untuk mencoba.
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
