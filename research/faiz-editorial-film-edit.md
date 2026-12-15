# Dossier: faiz-editorial-film-edit

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/faiz-editorial-film-edit — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/faiz-editorial-film-edit/SKILL.md`
  (1777 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Editorial edit (raea engine); 0. First time? Start here; 0b. Project interview (every new project); 1. Study the style (every new project); 2. Build the edit; 2b. Other formats (9:16, 4:5, 5:4); 3. Check the export itself; 4. Deliver; Rules.
- Berkas di folder sumber (71): `README.md`, `SKILL.md`, `engine/build_captions.py`, `engine/build_sfx.py`, `engine/check_env.py`, `engine/deliver.py`, `engine/edit.tsx`, `engine/init_project.py`, `engine/look.py`, `engine/make_format.py`, `engine/make_masks.py`, `engine/models/LICENSE.yunet.txt`, `engine/models/README.txt`, `engine/models/face_detection_yunet_2023mar.onnx`, `engine/prep.py`, `engine/setup.sh`, `engine/sfx_cut.py`, `engine/transcribe.py`, `references/first-time-setup.md`, `references/frames/Ddi7KJjsMjR_contact.jpg`, `references/frames/Ddi7KJjsMjR_dense.jpg`, `references/frames/DduIcDJI3vP_contact.jpg`, `references/frames/DduIcDJI3vP_dense.jpg`, `references/frames/DeKZK_ZNbUN_contact.jpg` … (+47 berkas lain).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| engine/ (caption, SFX, mask, transcribe) | bahan/alat skill | inventaris clone [VERIFIED] |
| Model wajah YuNet (MIT) | bahan/alat skill | inventaris clone [VERIFIED] |
| Referensi gaya + checklist revisi | bahan/alat skill | inventaris clone [VERIFIED] |
| 39 MB aset referensi di sumber (tidak disalin) | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mengedit video talking-head jadi film editorial arsip lembut: B-roll arsip B&W terang, kolase kertas sobek, split presenter, teks kinetik di belakang presenter, grain dan bloom ringan, caption bertiming kata, SFX transisi, dirender GPU dengan raea. [VERIFIED frontmatter sumber]

Alur inti: Pengguna pertama: setup dulu → Wawancara proyek tiap edit baru → Pelajari gaya dari referensi → Bangun edit (termasuk format 9:16, 4:5, 5:4) → Periksa ekspor itu sendiri, lalu deliver.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin; model YuNet di engine/models berlisensi MIT (LICENSE.yunet.txt) [VERIFIED].

Atribusi: skill `faiz-editorial-film-edit` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/faiz-editorial-film-edit/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Presenter di atas arsip hitam-putih" — Editorial arsip · mesin raea · GPU. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/faiz-editorial-film-edit/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Mesin raea dan aset referensi (video/foto/SFX ±39 MB) tidak disalin/dijalankan; demo adalah papan cerita empat lapis gayanya.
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
