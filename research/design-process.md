# Dossier: design-process

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/design-process — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/design-process/SKILL.md`
  (2083 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Design Process; Hard Rules; The Process; Step 0 — Detect the Canvas Tool; Step 1 — Ask Why First (Chat Interview); Step 2 — Audit the App as It Is Today (Canvas + Codebase); Step 3 — Look at How Others Do It (Mobbin MCP or Web); Step 4 — Try 3 Directions with Explicit Trade-offs (Canvas); Step 5 — Check the Design System, Log Gaps & Execute; Quick Exit (When to Lighten the Process).
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Kanvas: Paper/Wonder/pen.dev/Figma MCP | bahan/alat skill | inventaris clone [VERIFIED] |
| Mobbin MCP atau web untuk benchmark | bahan/alat skill | inventaris clone [VERIFIED] |
| Jalur keluar cepat untuk tugas ringan | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Proses desain 5 langkah first-principles sebelum UI/kode: kunci masalah dan JTBD, audit layar nyata di kanvas, benchmark konvensi (Mobbin/web), eksplorasi 3 arah struktur, lalu terapkan design system. Dua gerbang berhenti manusia; bekerja dengan kanvas AI apa pun (Paper, Wonder, pen.dev, Figma MCP). [VERIFIED frontmatter sumber]

Alur inti: Deteksi alat kanvas yang dibawa pengguna → Wawancara kenapa; berhenti di Gerbang 1 → Audit aplikasi apa adanya di kanvas + codebase → Benchmark konvensi, tempel referensi di kanvas → 3 arah + trade-off; berhenti di Gerbang 2; eksekusi.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `design-process` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/design-process/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Kenapa dulu, baru layar" — 5 langkah first-principles · 2 gerbang manusia. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/design-process/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada kanvas/Mobbin yang diakses; demo menampilkan lima langkah dan dua gerbangnya.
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

## Gelombang 5 web-ui (2026-12-16)

Demo dibangun ulang dari daftar lima langkah statis menjadi workspace
proses desain interaktif satu berkas (`demos/design-process/index.html`,
implementasi orisinal): studio kanvas dengan topbar proyek, rel langkah
0–5 + penanda gerbang, board berbingkai yang bisa digeser/zoom, dan
panel inspector per langkah. Contoh bawaan redesain onboarding, semua
isian bisa diubah dan tersimpan lokal (localStorage), ada tombol ulangi.

- Langkah 0 deteksi kanvas: pilih Paper/Wonder/pen.dev/Figma MCP (atau
  tanpa kanvas); board menampilkan peta proses 5 langkah + 2 gerbang dan
  frame deteksi berubah jadi status alat + kapabilitasnya.
- Langkah 1 wawancara kenapa: masalah+bukti, untuk siapa, JTBD
  saat/ingin/supaya, metrik+target, non-goals — kartu masalah/JTBD/
  metrik di board berubah saat mengetik. Gerbang 1 hanya bisa disetujui
  bila checklist-nya penuh; mengubah isian sesudahnya membatalkan
  persetujuan dan mengunci langkah 2–5 lagi.
- Langkah 2 audit aplikasi: mock layar onboarding lama dengan 4 pin
  temuan yang bisa dikonfirmasi/ditolak (wilayah layar menyala, hitungan
  keparahan berubah), tambah temuan manual, catatan codebase.
- Langkah 3 benchmark: 6 pola konvensi ber-wireframe orisinal ditempel
  ke board (minimal 2), plus alasan relevansi terhadap temuan audit.
- Langkah 4 tiga arah struktur (wizard/satu layar/percakapan) dengan
  mock layar berbeda, trade-off kelebihan vs biaya/risiko, skor
  kejelasan/kecepatan/risiko yang dihitung ulang dari slider bobot
  prioritas; klik frame untuk memilih + alasan tertulis. Gerbang 2
  mengunci eksekusi sampai arah + alasan + benchmark lengkap.
- Langkah 5 eksekusi design system: token warna aksi/radius/kepadatan/
  tipografi mengubah layar final langsung, log gap bisa ditambah/dihapus
  dan wajib ditinjau sebelum selesai; brief keputusan (Markdown) bisa
  disalin/diunduh.
- Quick exit: checklist 5 syarat tugas ringan dengan vonis live — semua
  terpenuhi boleh jalur cepat (dengan langkah ringkasnya), kurang satu
  tetap proses penuh.

Bukti: uji alur headless Chromium 15/15 lolos (kunci gerbang awal,
deteksi alat, gerbang 1 membuka audit, pin temuan, referensi, bobot
mengubah skor, gerbang 2 membuka eksekusi, token mengubah layar,
selesai + brief memuat arah/JTBD, vonis quick exit). Screenshot dilihat
per langkah (0–5 + quick exit) dan diperbaiki dari hasil lihat: langkah
terkunci sempat tampil selesai, badge keparahan melebar, pin menimpa
teks, topbar mobile tumpang tindih, board langkah 1 kekecilan.
Screenshot: `docs/screenshots/web-ui-gelombang5/process-desktop.png`
(1440×1000), `process-mobile.png` (390×844); screenshot demo 1200×800
diperbarui.

Deviasi gelombang 5: tetap tidak ada kanvas AI/Mobbin yang diakses —
deteksi alat, layar audit, dan referensi benchmark adalah mock orisinal
di dalam halaman (dinyatakan di demo). Skor arah dan syarat quick exit
adalah model demo untuk membuat trade-off eksplisit, bukan angka dari
sumber; alur, dua gerbang manusia, dan jalur keluar cepat mengikuti
ringkasan skill.
