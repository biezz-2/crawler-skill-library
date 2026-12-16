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

## Gelombang 5 web-ui (2026-12-16)

Demo dibangun ulang jadi router interaktif nyata (satu berkas, tanpa aset
eksternal), mengikuti struktur SKILL.md sumber persis sebagai alur:
Requirements → How to pick → Map of the emil skills → Proactive passes
(always, unasked) → Second opinion → When delegating.

Yang bisa dilakukan pengunjung:

- Tulis tugas bebas (textarea) — deteksi kata kunci menghidupkan chip jenis
  tugas otomatis (tanda AUTO; pilihan manual yang dimatikan tidak dihidupkan
  ulang oleh deteksi), atau pilih manual dari 10 jenis tugas
  (komponen/motion/layout/tipografi/warna/copy/form/navigasi/state/review);
  urutan pilihan = urutan prioritas. Lima preset skenario (tombol checkout,
  modal kaku, landing, review dashboard, form pendaftaran).
- Sakelar konteks: paket emil-* terpasang (requirement), UI existing, akan
  didelegasikan, permukaan sangat terlihat.
- Keluaran hidup: diagram rute 6 node (tugas → router → skill → pass →
  opini kedua → delegasi) dengan wire beranimasi; peta skill terpilih
  (1 utama + pendukung, alasan + pemeriksaan pertama tiap slot); checklist
  proactive passes (5 pass "selalu" + pass khusus kategori terpilih,
  checkbox + progress bar + keadaan selesai); vonis second opinion Jakub
  Krehel (wajib untuk motion/review/permukaan sangat terlihat, opsional
  selain itu, protokol selisih pendapat berbasis bukti visual); brief
  delegasi ter-generate yang bisa disalin (router ikut terbawa).
- Sakelar paket dimatikan → keadaan "router kosong" persis jebakan yang
  dicatat skill: peringatan muncul, node skill/pass/opini terblokir,
  panel keluaran diredupkan.

Kejujuran fidelitas (status tetap **partial terhalang**): paket emil-*
tidak termasuk repo sumber, jadi nama skill persisnya tidak ada di sini
dan tidak dikarang. Peta memakai **slot fungsional** berlabel
"slot emil-*" (mis. "emil-* · motion & animasi") dengan catatan terbuka di
hero dan di bawah peta bahwa nama asli mengikuti paket terpasang.
Isi pass/checklist adalah implementasi orisinal perpustakaan dari struktur
bagian SKILL.md sumber (judul bagian terverifikasi dari clone b5f7deb),
bukan salinan teks sumber.

Visual: presisi design-engineering — kertas #fafafa, tinta #171717, aksen
biru tunggal, border hairline, mono untuk label teknis, transisi
160–450ms `cubic-bezier(.23,1,.32,1)`, press scale .96–.97, kartu hasil
masuk berjenjang (stagger 70ms), `prefers-reduced-motion` mematikan
animasi, `:focus-visible` terlihat, chip `aria-pressed`, sakelar
`role="switch"`.

Verifikasi [VERIFIED 2026-12-16]: screenshot Chromium headless-shell
dilihat satu per satu — desktop 1440×1000, mobile 390×844, full-page
1440×2600, dan salinan QA keadaan router-kosong; defect yang ditemukan
dan diperbaiki sebelum screenshot final: node Delegasi terpotong di tepi
kanan diagram, judul wrap menyisakan satu kata, celah kosong kartu input,
badge header wrap di mobile, baris terakhir brief delegasi terpotong
setengah. DOM ter-dump memeriksa keadaan awal (contoh SKILL.md: tombol
baru → komponen utama + motion + copy, 12 pass, opini kedua wajib karena
motion).

Screenshot: `docs/screenshots/web-ui-gelombang5/router-desktop.png`
(1440×1000), `docs/screenshots/web-ui-gelombang5/router-mobile.png`
(390×844). `demos/design-engineer-router/screenshot.png` diperbarui
1200×800.
