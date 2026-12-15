# Dossier: brainstorming

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/brainstorming — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/brainstorming/SKILL.md`
  (1553 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Brainstorming Ideas Into Designs; Anti-Pattern: "This Is Too Simple To Need A Design"; Checklist; Process Flow; The Process; After the Design; Key Principles; Visual Companion.
- Berkas di folder sumber (8): `SKILL.md`, `scripts/frame-template.html`, `scripts/helper.js`, `scripts/server.cjs`, `scripts/start-server.sh`, `scripts/stop-server.sh`, `spec-document-reviewer-prompt.md`, `visual-companion.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Checklist + diagram alur proses | bahan/alat skill | inventaris clone [VERIFIED] |
| visual-companion.md + server pendamping (scripts/) | bahan/alat skill | inventaris clone [VERIFIED] |
| spec-document-reviewer-prompt.md | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Wajib dipakai sebelum kerja kreatif apa pun: menggali maksud dan kebutuhan, menyajikan desain untuk disetujui, lalu menulis spec sebelum implementasi. Dilengkapi pendamping visual di browser dan prompt peninjau spec. [VERIFIED frontmatter + checklist sumber]

Alur inti: Periksa konteks proyek lebih dulu → Ajukan pertanyaan klarifikasi satu per satu → Usulkan 2-3 pendekatan dengan trade-off → Sajikan desain per bagian dan minta persetujuan → Tulis spec, review, baru lanjut ke rencana implementasi.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `brainstorming` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/brainstorming/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Tidak ada yang "terlalu sederhana untuk didesain"" — Sebelum kerja kreatif · desain dulu. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/brainstorming/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Server pendamping visual sumber tidak dijalankan; demo menampilkan checklist dan gerbang persetujuannya.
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
