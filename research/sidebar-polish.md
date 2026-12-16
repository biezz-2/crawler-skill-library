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
- Struktur SKILL.md sumber (judul bagian): Sidebar Polish; Workflow (building new / polishing existing); 1. The Five Alignment Rules; 2. Five Base Knobs & Derived Tokens; 3. Region Recipes; 4. Motion & Interaction; 5. Verification Checklist; 6. Collapsing to an Icon Rail (6.1 failure modes, 6.2 derived collapsed geometry, 6.3 decision tree, 6.4 motion, 6.5 checklist). Dibaca ulang penuh 2026-12-16 untuk gelombang 7 [VERIFIED]. Kredit di dalam SKILL.md: @Nil_phy_dreamer dan @karrisaarinen; mekanika fade label + a11y rail dirujuk ke skill `collapsible-sidebar`.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| 5 knob: --sb-pad 8px, --sb-icon 16px, --sb-gap 8px, --sb-row 28/32/40px, --sb-radius 6px; lebar 240px | bahan/alat skill | SKILL.md §2 [VERIFIED] |
| Turunan: inset (row−icon)/2, spine pad+row/2=24, textX 40, rightItemX 216, band row+2·pad=48, nudge icon/16, section row/2, label row−pad, rail row+2·pad | bahan/alat skill | SKILL.md §2 default check [VERIFIED] |
| Resep region: header/footer/top-bar band, baris gap 0, heading pad+inset+nudge, count tabular di inset, monogram icon/radius icon/4, swatch 14px, avatar 24px padding inset−icon/4, stroke ikon 1,5px, overflow-x clip di area scroll | bahan/alat skill | SKILL.md §3 [VERIFIED] |
| Gerak: hover warna saja; lipat seksi 200ms buka/150ms tutup cubic-bezier(0.32,0.72,0,1); chevron −90°→0° 200ms cubic-bezier(0.23,1,0.32,1), fade hover 150ms; reduced-motion | bahan/alat skill | SKILL.md §4 [VERIFIED] |
| Collapse rail: hanya lebar berubah (44/48/56), tombol W−spine→spine, heading fade tinggi tetap, count jadi titik, lebar 200ms strong ease-out | bahan/alat skill | SKILL.md §6 [VERIFIED] |
| Checklist verifikasi §5 + collapse §6.5 | bahan/alat skill | SKILL.md [VERIFIED] |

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

Dibangun ulang gelombang 7 (2026-12-16). Demo lama hanya shell statis 5 baris
dengan toggle mini — itu wilayah `collapsible-sidebar`, bukan polish.
Demo baru app shell interaktif nyata satu berkas:

- Sidebar 240px + top-bar + konten (kartu, tabel) dibangun dari 5 knob di
  root shell (bukan root sidebar, supaya top-bar mewarisi `--sb-band`);
  semua dimensi lain `calc()` turunan persis rumus §2. Region lengkap §3:
  monogram, 3 grup ber-heading lipat, baris ikon 1,5px stroke, swatch
  proyek 14px, count tabular dengan label panjang terpotong sebelum count,
  footer avatar 24px, tombol trailing.
- Toggle sebelum/sesudah per aturan (5 saklar + master): mematikan aturan
  menerapkan offset rusak per elemen, sehingga checklist benar-benar gagal
  terukur (sebaran spine 12px, label 14px, kanan 14px, gap baris 6px,
  selisih garis tengah band 11px), bukan sekadar visual.
- Knob live: `--sb-row` 28/32/40 segmented, slider pad/icon/gap/radius,
  readout 8 token turunan, garis ukur spine/textX/rightItemX/garis tengah.
- Checklist §5 diukur dari DOM (`getBoundingClientRect`) tiap perubahan:
  default spine 24–24, textX 40–40, rightItemX 216–216, gap 0, band
  48 vs 48 — semua sebaran 0px [VERIFIED Chromium headless 2026-12-16].
  Row 40: spine 28, textX 44, rightItemX 212, band 56, tetap 0px sebaran.
- Collapse §6 sebagai bukti geometri: rail 48px (row 32) / 56px (row 40),
  ikon tetap di spine, tombol mendarat persis di spine, count jadi titik,
  heading memudar tingginya tetap. Beda dari demo `collapsible-sidebar`
  gelombang 4 yang membahas mekanika fade label + a11y; di sini fokusnya
  matematika alignment, dinyatakan eksplisit di panel demo.
- Gerak §4 persis angka sumber; `prefers-reduced-motion` dihormati.
- Screenshot: `docs/screenshots/web-ui-gelombang7/sidebar-polish/`
  (desktop 1440×1000, sebelum, rail, mobile 390×844 + full) dan
  `demos/sidebar-polish/screenshot.png` 1200×800 diperbarui.
  Overflow-x terukur 0 di 390px dan 1440px [VERIFIED].

## Deviasi dari 1:1 + alasan

1. Keadaan "sebelum" adalah rekonstruksi offset rusak buatan demo
   (±3–7px per elemen, gap 6px, band +12/−10px, radius pill vs kotak)
   untuk menunjukkan tiap aturan; sumber tidak memberi angka "sebelum"
   selain contoh gagal collapse (spine 28 vs 24, tombol 32 vs 24,
   lompatan heading 24px di §6.1).
2. Slider pad/icon/gap/radius melampaui nilai default sumber (8/16/8/6)
   untuk membuktikan sifat parametrik; default demo persis sumber.
3. Konten workspace (nama grup, proyek, angka kartu/tabel) fiktif buatan
   demo; tidak ada aset/nama dari sumber.
4. Di mobile 390px sidebar tetap 240px (parameter sumber) sehingga kolom
   konten menyempit dan terpotong rapi; sumber tidak mengatur breakpoint
   mobile. Overflow-x tetap 0.
5. Teks SKILL.md sumber diringkas orisinal berbahasa Indonesia, bukan
   verbatim, kecuali istilah teknis dan angka parameter yang memang
   harus persis. Berkas sumber hanya `SKILL.md`; tidak ada yang disalin.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
