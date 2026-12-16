# Dossier: ui-ux-pro-max

Tanggal riset: 2026-12-15; demo dibangun ulang gelombang 7 pada 2026-12-16 (SKILL.md sumber dibaca ulang penuh via GitHub). Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/ui-ux-pro-max — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/ui-ux-pro-max/SKILL.md`
  (6466 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): UI/UX Pro Max - Design Intelligence; When to Apply; Rule Categories by Priority; Quick Reference; How to Use; Prerequisites; How to Use This Skill; Search Reference; Example Workflow; Get style options for a modern tool product; Get UX best practices for search interaction and loading; Output Formats; ASCII box (default) - best for terminal display; Markdown - best for documentation.
- Berkas di folder sumber (3): `SKILL.md`, `data`, `scripts`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| SKILL.md 6.452 kata | bahan/alat skill | inventaris clone [VERIFIED] |
| data + scripts berupa berkas penunjuk 31/34 byte ke path di luar repo [VERIFIED] | bahan/alat skill | inventaris clone [VERIFIED] |
| 10 stack: React s.d. HTML/CSS | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Klaim penulis di frontmatter: 50+ gaya, 161 palet warna, 57 pasangan font, 161 tipe produk, 99 panduan UX, 25 tipe chart di 10 stack (React, Next.js, Vue, Svelte, SwiftUI, React Native, Flutter, Tailwind, shadcn/ui, HTML/CSS). Angka-angka itu **klaim penulis, belum terverifikasi**: basis datanya tidak ada di repo (lihat deviasi 1), jadi tidak bisa dihitung/dibuktikan dari clone.

Alur inti: Analisis kebutuhan produk → Generate design system (wajib) → Persist master + override per halaman → Pencarian detail per domain bila perlu → Terapkan panduan stack yang dipilih.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `ui-ux-pro-max` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/ui-ux-pro-max/index.html`)

Dibangun ulang gelombang 7 (2026-12-16), menggantikan demo lama yang hanya
6 kartu kategori + tombol putar urutan. Sekarang alat interaktif nyata satu
berkas yang mewujudkan sistem/aturan skill:

1. **Generator design system (Langkah 1–2)**: nama proyek, 8 preset tipe
   produk+industri (termasuk contoh sumber beauty spa wellness dan AI search
   tool), kata kunci gaya (minimal/dark/playful/vibrant/elegant/content-first),
   10 stack, override halaman. Keluaran: pratinjau UI yang benar-benar
   dirender dari token hasil generate, penalaran, tabel token semantik dengan
   rasio kontras WCAG terhitung, spesimen tipografi, anti-pattern per produk,
   dan perintah CLI setara persis bentuknya
   (`search.py "<query>" --design-system -p "<nama>" [--persist --page "<halaman>"]`)
   dengan catatan jujur perintah itu tidak jalan dari repo sumber.
2. **Format keluaran + persist (Langkah 2b)**: tab ASCII box (default),
   Markdown (`-f markdown`), `design-system/MASTER.md`, dan
   `design-system/pages/<halaman>.md`, bisa disalin; aturan pengambilan
   hierarkis (override menang atas MASTER) dinyatakan di demo.
3. **10 kategori aturan prioritas 1→10**: tabel dampak (CRITICAL/HIGH/MEDIUM/LOW)
   + domain, bisa disaring per dampak, klik baris menampilkan cek wajib,
   anti-pattern, dan perintah `--domain` terkait (ringkasan orisinal).
4. **Pencarian per domain (Langkah 3)**: 11 domain sumber
   (product/style/typography/color/landing/chart/ux/google-fonts/react/web/prompt)
   atas 40 aturan ringkas orisinal dari Quick Reference, dengan perintah
   `--domain … -n 3` yang terbentuk live.
5. **Pre-delivery checklist**: 20 item 5 kelompok, bisa dicentang dengan
   progres nyata.

Screenshot: `demos/ui-ux-pro-max/screenshot.png` (1200×800) diperbarui;
desktop 1440×1100 + mobile 390×844 di
`docs/screenshots/web-ui-gelombang7/ui-ux-pro-max/`. Verifikasi Chromium
headless (CDP): interaksi generate fintech+dark+override dashboard, pencarian
domain chart, saring CRITICAL (2 baris), dan checklist teruji; overflow-x = 0
di 390px maupun 1440px.

## Deviasi dari 1:1 + alasan

1. Basis data desainnya tidak ada di repo: `data`/`scripts` berkas penunjuk
   31/34 byte ke `../../../src/…` di luar repo, sehingga `scripts/search.py`
   dan basis data (gaya/palet/font/produk/chart) tidak bisa dijalankan atau
   dihitung dari clone. Demo mewujudkan alur + aturannya dengan data orisinal
   ringkas (8 preset produk, 40 aturan domain), bukan isi basis data penulis;
   angka klaim penulis ditandai belum terverifikasi di demo dan dossier ini.
   Catatan tambahan: frontmatter mengklaim 10 stack, tetapi badan SKILL.md
   mempersempit Langkah 4 ke React Native saja; demo menampilkan keduanya apa adanya.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime `search.py` tidak dijalankan (tidak ada di repo).
- Angka klaim penulis (50+ gaya, 161 palet, 57 pasangan font, 161 tipe
  produk, 99 panduan UX, 25 tipe chart) belum terverifikasi.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
