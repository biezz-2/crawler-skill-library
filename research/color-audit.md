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

## Gelombang 4 web-ui (2026-12-16)

SKILL.md sumber dibaca ulang langsung dari
https://github.com/julianromli/ai-skills/tree/main/skills/color-audit
(16 kode cek MUTE/GREY/BRAND/PROP/SCALE/NAMES/STATUS/CLICK/STATES/DARK/
CONTRAST/COLORONLY/LIGHTNESS/TINTGREY/INPLACE/TINTSHADOW, ambang per cek,
format laporan Severity|Location|Before|After|Why, vonis Block/Approve,
daftar Not verified, batas screenshot/codebase).

Demo dibangun ulang dari proporsi statis menjadi auditor token nyata
satu berkas (`demos/color-audit/index.html`, implementasi orisinal):

- Palet dapat diedit penuh (nama, color picker, hex, peran/job, porsi
  area %), tambah/hapus token, impor token CSS `--nama: #hex;` dengan
  tebakan peran, ekspor token CSS, dua preset (bermasalah/bersih).
- Kontras WCAG dihitung live (luminans relatif sRGB): pemilih pasangan
  fg/bg dengan AA normal/besar/AAA, matriks teks × permukaan, dan
  usulan perbaikan terdekat dengan menggeser L OKLCH (hue dipertahankan).
- Harmoni: roda hue OKLCH, keluarga hue (celah >30°), klasifikasi
  monokromatik/analogus/komplementer/triadik; BRAND/CLICK/STATUS dari
  keluarga yang sama.
- Duplikat persis + nyaris-duplikat ΔE OKLab < 0.02, inkonsistensi
  token (nama rupa/opak, tanpa tier peran, shade karangan tanpa ramp,
  ramp 50-900 tidak monoton), skala 50-900 OKLCH dari warna klik.
- Cek lain yang terhitung dari token: PROP 60-30-10 (LOW, heuristik),
  MUTE vivid chroma ≥0.14 berbobot area, GREY (CTA vs sekitar, rentang
  tonal, hue berbeda abu sama) + toggle greyscale pratinjau, INPLACE
  mock layar dari token + pratinjau gelap turunan, LIGHTNESS, TINTGREY,
  TINTSHADOW, DARK; STATES/COLORONLY dari checkbox konteks layar.
- Laporan per severity urut HIGH→LOW, vonis Block bila ada HIGH,
  salin/unduh report.md, daftar Not verified sesuai batas skill.

Bukti: uji Node atas fungsi murni demo 10/10 lolos — kontras acuan
#000/#FFF 21.00, #767676/#FFF 4.54, #777777/#FFF 4.48, #FF0000/#FFF
4.00, #0000FF/#FFF 8.59; preset bermasalah = Block (HIGH 4, MEDIUM 9,
LOW 12), preset bersih = Approve 0 temuan. Screenshot Chromium headless
dilihat: `docs/screenshots/web-ui-gelombang4/color-desktop-1440x1200.png`,
`color-mobile-390x1100.png`, `color-full-1440.png`; screenshot demo
1200×800 diperbarui. Cacat yang ditemukan dari screenshot dan diperbaiki:
pasangan kontras awal --bg/--bg, peran/area hilang di mobile, label
proporsi terpotong.

Deviasi gelombang 4: skrip sumber (agent-browser capture, scorer
Python, scan_code, sheet beranotasi) tetap tidak dijalankan/disalin;
demo mengaudit token, bukan piksel/DOM halaman nyata — cek berbasis
piksel dan probe state live dinyatakan Not verified di demo. Ambang
yang tidak persis sama dengan scorer sumber: keluarga hue celah >30°,
nyaris-duplikat ΔE < 0.02, merah dekoratif hue OKLCH 29°±10°, dan
STATES/COLORONLY dari konteks yang dinyatakan pengguna.
