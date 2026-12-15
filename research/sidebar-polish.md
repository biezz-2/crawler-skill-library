# Dossier: sidebar-polish

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/sidebar-polish — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/sidebar-polish/SKILL.md`
  (1018 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Sidebar Polish; 1. The Five Alignment Rules; 2. Five Base Knobs & Derived Tokens; 3. Region Recipes; 4. Motion & Interaction; 5. Verification Checklist.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| 5 knob: --sb-pad 8px, --sb-row 28/32/40px, lebar 240px | bahan/alat skill | inventaris clone [VERIFIED] |
| Resep region + gerak interaksi | bahan/alat skill | inventaris clone [VERIFIED] |
| Checklist verifikasi | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Memoles dan menyelaraskan sidebar aplikasi dengan sistem token parametrik: 5 knob dasar, matematika spine cermin turunan, ritme header/top-bar bersama, baris saling menyentuh, dan gerak lipat seksi yang crisp. [VERIFIED frontmatter + aturan sumber]

Alur inti: Definisikan hanya lima angka mentah di root sidebar → Turunkan semua dimensi dari knob itu → Spine cermin: ikon dan label sejajar matematis → Baris gap 0px; spasi seksi yang memisahkan grup → Verifikasi checklist alignment.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `sidebar-polish` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/sidebar-polish/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Proyek" — 5 knob parametrik · spine cermin · ritme band. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/sidebar-polish/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menunjukkan shell sidebar-nya; matematika token lengkap ada di dossier.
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
