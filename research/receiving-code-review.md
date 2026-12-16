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

Dibangun ulang 2026-12-16 (referensi gelombang 3). Demo lama dinilai AI slop:
5 kartu langkah yang di-highlight bergantian plus CSS sisa template tak
terpakai (browser/sidebar/film/morph/dll.), tanpa komentar review yang
diproses. Demo baru meja triase interaktif: skenario fiktif PR ekspor CSV
dengan 4 komentar masuk (bug valid, kabur, saran plugin/YAGNI dari bot,
saran menghapus validasi yang keliru); per komentar berurutan klasifikasi →
verifikasi teknis → keputusan (implementasikan/klarifikasi/push back) →
draf balasan thread yang diperiksa linter pola terlarang (persetujuan
performatif mengunci tombol selesai). Keputusan implementasi masuk antrean
satu per satu, akhir ada tabel ringkasan triase, plus panel komentar sendiri
dengan klasifikasi heuristik kata kunci yang dinyatakan terbuka.
Screenshot `demos/receiving-code-review/screenshot.png` (1200×800) diperbarui;
bukti banding + verifikasi (alur 4/4, overflow 390 = 0, konsol bersih) di
`docs/screenshots/referensi-gelombang3/receiving-code-review/BANDING.md`.

## Deviasi dari 1:1 + alasan

1. Skenario/komentar/kode contoh fiktif orisinal; tidak ada review nyata atau
   thread GitHub yang diproses/diposting. Klasifikasi panel komentar sendiri
   heuristik kata kunci, bukan penilaian model.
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
