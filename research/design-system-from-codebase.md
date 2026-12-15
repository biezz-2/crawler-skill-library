# Dossier: design-system-from-codebase

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/design-system-from-codebase — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/design-system-from-codebase/SKILL.md`
  (1211 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Design system from codebase; Pick the mode; Hard rules; 0. Intake (ask only what is missing); 1. Audit the codebase (read-only); 2. Scaffold the site; 3. Public polish (defaults; the app's own tokens win); 4. Review before the PR; 5. Ship; Maintain mode (the app changed; the DS exists); Report.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Ekstraksi token/komponen | bahan/alat skill | inventaris clone [VERIFIED] |
| Aturan keras + mode maintain | bahan/alat skill | inventaris clone [VERIFIED] |
| Format laporan | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Membangun situs design system publik dari codebase aplikasi yang ada (mode build) atau memperbaruinya setelah aplikasi berubah (mode maintain): audit kode, ekstrak token dan komponen, kirim tiap perubahan lewat satu PR tereview. [VERIFIED frontmatter sumber]

Alur inti: Pilih mode build atau maintain → Intake: tanya hanya yang kurang → Audit codebase secara read-only → Scaffold situs dengan token asli aplikasi → Review, lalu kirim satu PR.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `design-system-from-codebase` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/design-system-from-codebase/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Situs design system dari kode yang hidup" — Build / maintain · satu PR tereview. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/design-system-from-codebase/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada codebase yang diaudit; demo memetakan alur build/maintain-nya.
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
