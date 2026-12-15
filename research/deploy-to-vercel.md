# Dossier: deploy-to-vercel

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/deploy-to-vercel — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/deploy-to-vercel/SKILL.md`
  (1760 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Deploy to Vercel; Step 1: Gather Project State; 1. Check for a git remote; 2. Check if locally linked to a Vercel project (either file means linked); 3. Check if the Vercel CLI is installed and authenticated; 4. List available teams (if authenticated); Step 2: Choose a Deploy Method; Deploy current directory; Deploy specific project; Deploy existing tarball; Agent-Specific Notes; Output; Troubleshooting.
- Berkas di folder sumber (4): `Archive.zip`, `SKILL.md`, `resources/deploy-codex.sh`, `resources/deploy.sh`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Vercel CLI | bahan/alat skill | inventaris clone [VERIFIED] |
| resources/deploy.sh + deploy-codex.sh (tidak dijalankan) | bahan/alat skill | inventaris clone [VERIFIED] |
| Archive.zip di sumber | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Alur deploy aplikasi ke Vercel: periksa keadaan proyek (git remote, tautan .vercel, autentikasi CLI, tim), pilih metode yang tepat, termasuk fallback tanpa auth untuk sandbox. [VERIFIED frontmatter: author vercel v3.0.0]

Alur inti: Periksa git remote dan tautan .vercel → Cek CLI terpasang dan terautentikasi, daftar tim → Pilih metode: push, deploy langsung, atau link dulu → Jalankan deploy dan ambil URL hasil → Tangani error jaringan/egress sandbox bila muncul.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin; metadata author: vercel (tanpa field license).

Atribusi: skill `deploy-to-vercel` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/deploy-to-vercel/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Pilih jalur deploy dari keadaan proyek" — Vercel · linked vs fallback tanpa auth. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/deploy-to-vercel/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada deploy nyata yang dilakukan; demo adalah pohon keputusan jalurnya.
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
