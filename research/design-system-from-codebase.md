# Dossier: design-system-from-codebase

Tanggal riset: 2026-12-15, bangun ulang gelombang 5: 2026-12-16. Status fidelitas: **1:1 dengan deviasi tercatat**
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

Gelombang 5 (2026-12-16): demo lama (peta alur statis) diganti situs design
system hidup kelas docs Radix/shadcn — hasil "ekstraksi" dari codebase contoh
fiktif **nara-app** (dinyatakan terbuka di halaman). Satu berkas mandiri
(±75 KB, tanpa aset eksternal):

- Chrome docs: topbar (nav, status sinkron commit, pencarian ⌘K yang memfilter
  token/komponen, toggle mode Build/Maintain, toggle tema terang/gelap),
  sidebar dokumentasi dengan scrollspy, breadcrumb + badge fidelitas.
- Sumber ekstraksi: pohon berkas yang diaudit read-only + cuplikan
  `tokens.css`; tiap token menunjuk asal barisnya (`src/styles/tokens.css:3`)
  dan jumlah pemakaiannya — tidak ada token karangan.
- Token nyata bisa disalin: 14 token warna semantik (klik kartu menyalin
  `var(--…)`/hex/nama token sesuai format terpilih; nilai hex mengikuti tema
  aktif), skala primary 100–900, 8 skala tipografi dirender ukuran asli
  (salin kelas), 8 spacing basis 4px + 4 radius (klik menyalin var).
- Komponen interaktif semua state: Button 5 varian × 3 ukuran + tab
  Pratinjau/Kode + matriks state (default/hover/focus-visible/active/
  disabled/loading, bisa dipaksa tampil bersamaan) + tabel props; Input
  dengan validasi email langsung (error/valid/disabled); Card paket bisa
  dipilih; Badge 6 varian + chip filter bisa dihapus/diatur ulang.
- Mode build vs maintain: Build menampilkan manifest scaffold 9 berkas;
  Maintain mengganti statistik/banner/status sinkron dan menampilkan diff
  6 drift (3 berubah, 2 baru, 1 dihapus; nilai lama dicoret → baru, swatch
  sebelum/sesudah, dampak) dengan keputusan Terima/Tolak per baris yang
  menggerakkan hitungan drift dan checklist PR.
- Alur audit → scaffold → review PR: stepper 5 langkah (Intake, Audit
  read-only, Scaffold, Review, Ship PR) bisa diklik dan dijalankan sebagai
  simulasi berlog; kartu PR dengan checklist (audit read-only, drift
  diputuskan, polish diperiksa manusia, satu PR) — merge terkunci sampai
  semua cek lolos + approve reviewer, lalu status sinkron diperbarui.
- Aturan keras skill sebagai tiga kartu: jangan mengarang token, audit
  read-only, satu perubahan satu PR.

Verifikasi gelombang 5: screenshot Chromium headless 1440×1000 + mobile
390×844 dilihat dan diperbaiki (drift mode build sempat tampil 6 → 0;
deskripsi swatch tidak lagi uppercase semua; nama `--radius-full` tidak
lagi patah), halaman penuh + mode maintain + tema gelap diperiksa visual,
uji interaksi headless lolos (maintain → terima semua → approve → merge
terbuka; validasi email error; state paksa nyala). Bukti:
`docs/screenshots/web-ui-gelombang5/ds-desktop.png` (1440×1000) dan
`ds-mobile.png` (390×844); `demos/design-system-from-codebase/screenshot.png`
diperbarui ke tangkapan desktop yang sama.

## Deviasi dari 1:1 + alasan

1. Tidak ada codebase nyata yang diaudit; demo mengekstrak dari codebase
   contoh fiktif "nara-app" yang dibuat untuk demo ini (dinyatakan di
   halaman), dan PR/diff-nya simulasi lokal. Alur, mode, dan aturan keras
   mengikuti skill sumber.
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
