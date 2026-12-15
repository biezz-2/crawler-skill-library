# Dossier: agent-qa-testing

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/agent-qa-testing — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/agent-qa-testing/SKILL.md`
  (702 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): agent-qa testing; Establish the target; Validate and select; Execute within the agreed scope; Read the result and its memory; Correct and report.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| agent-qa (eksternal, tidak termasuk repo) | bahan/alat skill | inventaris clone [VERIFIED] |
| Memori memidex per uji | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Menjalankan uji web agent-qa terpilih dan menafsirkan hasil terekamnya, termasuk memori uji dan run yang ter-heal sendiri. Untuk proyek yang sudah memakai agent-qa atau yang dipilih pengguna. [VERIFIED frontmatter sumber]

Alur inti: Tetapkan target dan cakupan uji bersama pengguna → Validasi konfigurasi lalu pilih uji yang relevan → Eksekusi hanya dalam cakupan yang disepakati → Baca hasil dan memori uji untuk run gagal/ter-heal → Koreksi lalu buktikan dengan run ulang.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `agent-qa-testing` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/agent-qa-testing/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Jalankan uji terpilih, baca memori hasilnya" — Uji web bahasa alami · memori memidex. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/agent-qa-testing/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. agent-qa dan memori memidex tidak ada di repo sumber; demo menunjukkan alur keputusan lima tahapnya saja.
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
