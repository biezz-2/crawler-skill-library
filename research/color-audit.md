# Dossier: color-audit

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/color-audit — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/color-audit/SKILL.md`
  (2319 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Color audit; Setup (once, about 10 s); Run (the short way); Capture with agent-browser (what capture.py runs; do these by hand when you need to look around or recover); 1. light; 2. wake lazy content, back to the top; 3. read the DOM + CSS (JSON comes back under data.result); 4. screenshot, whole page; 5. dark: same page, same session; repeat 2-4, writing $OUT/dark-dom.json and $OUT/dark.png; keyboard: reset focus, then Tab through the first 14 stops; Workflow; The checks (article point → what is measured → bar); Judgment checks (do these yourself, the scripts only assist).
- Berkas di folder sumber (10): `SKILL.md`, `reference/article-checklist.md`, `scripts/audit_screen.py`, `scripts/capture.py`, `scripts/colorlib.py`, `scripts/dom_probe.js`, `scripts/scale.py`, `scripts/scan_code.py`, `scripts/setup.sh`, `scripts/sheet.py`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| reference/article-checklist.md | bahan/alat skill | inventaris clone [VERIFIED] |
| scripts audit/capture/scale/sheet (tidak dijalankan di sini) | bahan/alat skill | inventaris clone [VERIFIED] |
| agent-browser CLI | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mengaudit pemakaian warna layar/codebase terhadap checklist "Color for Designers" Isaac: tangkap halaman dengan agent-browser, ukur greyscale, 60-30-10, skala 50-900, disiplin merah/hijau, kontras, dan state, lalu laporkan per tingkat keparahan dengan lembar beranotasi. [VERIFIED frontmatter sumber]

Alur inti: Setup sekali (±10 detik) → Tangkap halaman terang + gelap via agent-browser → Ukur: greyscale, proporsi, skala, peran warna → Cek state interaktif dan kontras → Laporkan temuan per severity + lembar beranotasi.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `color-audit` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/color-audit/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Proporsi 60-30-10, bukan selera" — Checklist "Color for Designers" · terukur. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/color-audit/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Skrip audit sumber tidak dijalankan; demo menampilkan proporsi 60-30-10 dan pemeriksaan intinya secara interaktif.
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
