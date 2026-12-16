# Dossier: requesting-code-review

Tanggal riset: 2026-12-15; demo dibangun ulang gelombang 4 pada 2026-12-16. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/requesting-code-review — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/requesting-code-review/SKILL.md`
  (395 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Requesting Code Review; When to Request Review; How to Request; Example; Integration with Workflows; Red Flags.
- Berkas di folder sumber (2): `SKILL.md`, `code-reviewer.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| code-reviewer.md (prompt reviewer) | bahan/alat skill | inventaris clone [VERIFIED] |
| Panduan integrasi workflow | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Meminta code review saat menyelesaikan tugas, mengimplementasikan fitur besar, atau sebelum merge, untuk memverifikasi pekerjaan memenuhi kebutuhan, lengkap dengan prompt reviewer dan red flag yang harus dihindari. [VERIFIED frontmatter sumber]

Alur inti: Selesaikan pekerjaan dan tes sendiri dulu → Siapkan ringkasan perubahan dan titik ragu → Minta review ke reviewer/prompt khusus → Tindak lanjuti temuan → Merge setelah gerbang review lolos.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `requesting-code-review` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Vonis demo lama (gelombang 4, 2026-12-16)

**AI slop templat generik — ya.** Demo lama memakai kerangka bersama
(stage gelap + 5 item bernomor + tombol "Putar urutan"/"Langkah berikut"
yang hanya memindahkan highlight) lengkap dengan CSS scene tak terpakai
(browser/sidebar/film/morph/dither/grain). Alur skill tidak dijalankan:
tidak ada BASE/HEAD SHA, empat placeholder template, dispatch reviewer,
lima area cek, kategori Critical/Important/Minor, vonis
"Ready to merge? Yes | No | With fixes", red flag, maupun integrasi
workflow. Screenshot lama disimpan sebagai
`docs/screenshots/referensi-gelombang4/requesting-code-review/00-sebelum-demo-lama.png`.

Sumber dibuka ulang 2026-12-16: halaman GitHub folder skill +
`SKILL.md` + `code-reviewer.md` dibaca penuh sebagai teks
(2 berkas, sesuai inventaris clone b5f7deb).

## Demo yang dibangun ulang (`demos/requesting-code-review/index.html`)

Simulator dispatch review interaktif nyata, satu berkas, Bahasa
Indonesia, branding netral, mengikuti parameter sumber persis:

- Mode workflow (Subagent-driven / Executing Plans / Ad-Hoc) mengubah
  daftar pemicu wajib vs opsional-tapi-berharga dan aturan integrasi.
- Langkah 1: input `{BASE_SHA}`/`{HEAD_SHA}` (awal: contoh sumber
  `a7981ec`/`3df7661`), validasi hex 7–40 dan rentang kosong, perintah
  `git rev-parse` + `git diff --stat`/`git diff` terakit langsung.
- Langkah 2: `{DESCRIPTION}` + `{PLAN_OR_REQUIREMENTS}` (awal: contoh
  Task 2 sumber); prompt reviewer terakit langsung di panel kanan
  mengikuti struktur template `code-reviewer.md` (yang diimplementasikan,
  kebutuhan/rencana, rentang git, lima area cek, kalibrasi, format
  keluaran Strengths/Issues/Recommendations/Assessment, aturan
  LAKUKAN/JANGAN) dalam parafrase orisinal; tombol salin prompt nyata.
  Toggle "sertakan riwayat sesi" memicu peringatan red flag dan prompt
  tetap hanya konteks terkurasi. Dispatch terkunci sampai empat
  placeholder valid.
- Reviewer memeriksa lima area berurutan (keselarasan rencana, kualitas
  kode, arsitektur, pengujian, kesiapan produksi), lalu temuan contoh
  sumber tampil (Important: progress indicator hilang; Minor: magic
  number 100). Pengguna bisa menambah temuan sendiri per keparahan.
- Langkah 3: tindakan per temuan mengikuti aturan sumber (Critical
  segera, Important sebelum lanjut, Minor catat nanti, bantah wajib
  alasan teknis); gerbang menghitung vonis Yes / No / With fixes.
- Empat red flag sumber sebagai checklist: satu tercentang mengunci
  gerbang ke No sampai dilepas.

Kutipan verbatim hanya prinsip pendek "Review early, review often."
dengan atribusi di halaman; selebihnya parafrase orisinal.

Verifikasi visual 2026-12-16 (Chromium headless shell lokal):
`docs/screenshots/referensi-gelombang4/requesting-code-review/`
01 desktop awal, 02 dispatch + temuan + vonis With fixes,
03 vonis Yes, 04 red flag terkunci No, 05 mobile 390,
06 mobile 390 proses dispatch. Overflow mobile ditemukan pada
screenshot pertama dan diperbaiki (`min-width:0` pada grid), lalu
screenshot diambil ulang. `demos/requesting-code-review/screenshot.png`
diperbarui 1200×800 dari demo baru.

## Deviasi dari 1:1 + alasan

1. Tidak ada repo, subagent, atau PR nyata: reviewer disimulasikan
   dengan temuan contoh sumber + temuan tambahan pengguna. Validasi
   SHA/placeholder, perakitan prompt, aturan tindak lanjut, red flag,
   dan perhitungan vonis berjalan sungguhan di halaman.
2. Teks SKILL.md/code-reviewer.md sumber diparafrase orisinal berbahasa
   Indonesia, bukan verbatim, kecuali istilah teknis, nama placeholder,
   perintah git, contoh SHA, dan kutipan prinsip pendek ber-atribusi.
3. Berkas pendukung sumber tidak disalin; tautan sumber adalah rujukan
   resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill tidak dijalankan.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.
- Tidak ada bukti perbandingan pixel-per-pixel terhadap sumber
  (sumber berupa teks Markdown, bukan antarmuka), jadi fidelity tidak
  dinaikkan ke terverifikasi penuh.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada
SKILL.md + code-reviewer.md yang dibaca; runtime reviewer diganti
simulasi orisinal yang dinyatakan terbuka.
