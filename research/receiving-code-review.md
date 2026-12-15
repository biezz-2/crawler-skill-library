# Dossier: receiving-code-review

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/receiving-code-review — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/receiving-code-review/SKILL.md`
  (929 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Code Review Reception; Overview; The Response Pattern; Forbidden Responses; Handling Unclear Feedback; Source-Specific Handling; YAGNI Check for "Professional" Features; Implementation Order; When To Push Back; Acknowledging Correct Feedback; Gracefully Correcting Your Pushback; Common Mistakes; Real Examples; GitHub Thread Replies.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Pola respons + respons terlarang | bahan/alat skill | inventaris clone [VERIFIED] |
| Penanganan per sumber reviewer | bahan/alat skill | inventaris clone [VERIFIED] |
| Contoh nyata + balasan thread GitHub | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Menerima umpan balik code review dengan rigor teknis: verifikasi sebelum implementasi, bukan persetujuan performatif atau implementasi buta, terutama bila umpan balik kabur atau meragukan secara teknis. [VERIFIED frontmatter sumber]

Alur inti: Baca seluruh umpan balik tanpa bereaksi → Pahami dan verifikasi tiap poin terhadap kode → Klarifikasi yang tidak jelas → Nilai YAGNI untuk saran fitur tambahan → Implementasi berurutan atau push back berbukti.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `receiving-code-review` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/receiving-code-review/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Verifikasi dulu, baru implementasi" — Rigor teknis · bukan persetujuan performatif. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/receiving-code-review/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menampilkan pola responsnya; tidak ada review nyata yang diproses.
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
