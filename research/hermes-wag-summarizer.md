# Dossier: hermes-wag-summarizer

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/hermes-wag-summarizer — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/hermes-wag-summarizer/SKILL.md`
  (446 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Hermes WAG Summarizer; Tujuan Skill; Fitur Utama; Cara Menggunakan (Plug & Play); Struktur Output yang Direkomendasikan; Konfigurasi Default; File yang Disertakan; Catatan Penting; Maintenance.
- Berkas di folder sumber (5): `SKILL.md`, `references/cronjob-example.json`, `scripts/create-group-wrapper.py`, `scripts/whatsapp-group-summary.py`, `templates/default-summary-prompt.txt`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| scripts wrapper + summarizer (tidak dijalankan) | bahan/alat skill | inventaris clone [VERIFIED] |
| templates/default-summary-prompt.txt | bahan/alat skill | inventaris clone [VERIFIED] |
| references/cronjob-example.json | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Skill plug & play membuat cronjob ringkasan grup WhatsApp otomatis memakai Hermes WhatsApp Bridge: wrapper per grup, jadwal cron, prompt ringkasan yang bisa dikustom, struktur output yang direkomendasikan. [VERIFIED frontmatter sumber, berbahasa Indonesia]

Alur inti: Pasang skill di Hermes → Buat wrapper untuk grup baru → Buat cronjob ringkasan → Kustom prompt bila perlu → Pantau output dan maintenance.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `hermes-wag-summarizer` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/hermes-wag-summarizer/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Digest grup terjadwal, plug & play" — Cron ringkasan grup WhatsApp · Hermes. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/hermes-wag-summarizer/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Tidak ada akun WhatsApp/Hermes yang disentuh; demo hanya alur pemasangannya, tanpa data grup nyata.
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
