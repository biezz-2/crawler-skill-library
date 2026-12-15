# Dossier: design-engineer-router

Tanggal riset: 2026-12-15. Status fidelitas: **partial terhalang**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/design-engineer-router — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/design-engineer-router/SKILL.md`
  (554 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Design engineer router; Requirements; How to pick; Map of the emil skills; Proactive passes (always, unasked); Second opinion; When delegating.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Peta skill emil-* | bahan/alat skill | inventaris clone [VERIFIED] |
| Opini kedua Jakub Krehel | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Router yang berjalan di awal setiap tugas desain/UI/motion/copy: memilih skill emil-* (paket design engineering Emil Kowalski) yang relevan dan menjalankan pemeriksaannya tanpa diminta; skill Jakub Krehel jadi opini kedua. Paket emil-* sendiri tidak termasuk repo. [VERIFIED frontmatter + README sumber]

Alur inti: Deteksi tugas desain/UI/motion/copy → Petakan ke skill emil-* yang relevan → Jalankan pass proaktif yang selalu wajib → Ambil opini kedua dari skill Jakub Krehel → Teruskan router saat mendelegasikan.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `design-engineer-router` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/design-engineer-router/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Pilih skill desain yang tepat di awal tugas" — Router skill emil-* · proaktif tanpa diminta. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/design-engineer-router/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Paket emil-* tidak termasuk repo sumber (dinyatakan README), jadi inti yang dirutekan tidak bisa diverifikasi di sini.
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

**partial terhalang** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
