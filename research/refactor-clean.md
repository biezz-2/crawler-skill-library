# Dossier: refactor-clean

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/refactor-clean — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/refactor-clean/SKILL.md`
  (832 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Refactor Clean; Workflow; Establish A Baseline; Detect Dead Code; Categorize Findings; Safe Deletion Loop; Handle Caution Items; Consolidate Duplicates; Reporting; Rules.
- Berkas di folder sumber (2): `SKILL.md`, `agents/openai.yaml`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Workflow deteksi-kategori-loop | bahan/alat skill | inventaris clone [VERIFIED] |
| Aturan penghapusan aman | bahan/alat skill | inventaris clone [VERIFIED] |
| agents/openai.yaml | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Mengidentifikasi dan menghapus dead code dengan aman, verifikasi tes di setiap langkah: ekspor, berkas, dependensi, helper, wrapper, re-export, dan kode duplikat dibersihkan tanpa risiko regresi. [VERIFIED frontmatter sumber]

Alur inti: Tetapkan baseline tes hijau → Deteksi dead code dan dependensi tak terpakai → Kategorikan temuan: aman vs hati-hati → Loop penghapusan aman dengan tes tiap langkah → Konsolidasi duplikat dan laporkan.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `refactor-clean` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/refactor-clean/index.html`)

Dibangun ulang 2026-12-16 (gelombang 3 referensi). Vonis demo lama jujur:
**AI slop** — template generik berisi CSS tak terpakai (browser/sidebar/
film/morph/dither/grain) dan interaksi hanya menyorot 5 kartu langkah;
tidak ada codebase, pemindaian, penghapusan, verifikasi, atau diff nyata.

Demo baru menjalankan workflow sumber sungguhan pada contoh codebase
orisinal **toko-mini** (8 berkas, Bahasa Indonesia):

1. **Baseline** — gerbang build (resolusi impor/re-export) + 4 tes JS nyata
   dieksekusi pada model codebase; tanpa hijau, pindai terkunci.
2. **Deteksi** — referensi masuk tiap ekspor/wrapper/re-export/berkas/
   dependensi dihitung dari graf impor: 9 kandidat (6 aman, 2 hati-hati,
   1 duplikat), baris kandidat ditandai di penampil berkas.
3. **Kategorikan** — aman vs hati-hati diturunkan aturan: 0 referensi statis
   tetapi nama muncul sebagai string (handler registry, dependensi dimuat
   dinamis) = hati-hati, jangan hapus.
4. **Loop hapus aman** — centang satu kelompok, hapus, gerbang build + tes
   memverifikasi; merah = rollback otomatis. Terbukti: menghapus ekspor mati
   tanpa re-export-nya ditolak build; memaksa hapus item hati-hati ditolak
   tes; kelompok aman diterima hijau.
5. **Konsolidasi + laporan** — duplikat `bulatkan()` lokal diganti impor
   `bulatkanHarga` kanonik dengan verifikasi yang sama; laporan akhir berisi
   statistik dan diff sebelum→sesudah yang digenerate dari model
   (hasil uji: 7 item terhapus, diff −9/+1 baris, 2 langkah hijau,
   2 item hati-hati dipertahankan).

Verifikasi 2026-12-16 via Chromium headless (CDP): alur penuh diklik
programatik, 15/15 asersi PASS, 0 error konsol, overflow 390px = 0 dan
desktop 0. Screenshot `demos/refactor-clean/screenshot.png` (1200×800,
keadaan sesudah baseline + pindai). Bukti banding:
`docs/screenshots/referensi-gelombang3/refactor-clean/`
(`lama-desktop.png`, `baru-desktop.png`, `baru-mobile.png`).

## Deviasi dari 1:1 + alasan

1. Codebase-nya contoh orisinal toko-mini, bukan repo pengguna; deteksi,
   gerbang build/tes, rollback, konsolidasi, dan diff-nya nyata di halaman,
   tetapi alat eksternal deteksi dead code tidak dijalankan.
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
