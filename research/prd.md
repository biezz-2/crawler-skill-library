# Dossier: prd

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/prd — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/prd/SKILL.md`
  (648 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Product Requirements Document (PRD); Overview; When to Use; Operational Workflow; PRD Quality Standards; Vague (BAD); Concrete (GOOD); Strict PRD Schema; Implementation Guidelines; Example: Intelligent Search System.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Skema PRD 5 bagian | bahan/alat skill | inventaris clone [VERIFIED] |
| Contoh Intelligent Search System | bahan/alat skill | inventaris clone [VERIFIED] |
| Standar kualitas kebutuhan | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Menghasilkan Product Requirements Document berkualitas untuk sistem perangkat lunak dan fitur AI: ringkasan eksekutif, user story, spesifikasi teknis, kebutuhan sistem AI, risiko dan roadmap, dengan standar kebutuhan konkret yang bisa diuji. [VERIFIED frontmatter: license MIT]

Alur inti: Discovery: wawancara kebutuhan → Analisis dan scoping prioritas → Drafting teknis mengikuti skema ketat → Tulis kebutuhan konkret, hindari kata sifat kabur → Sertakan risiko, roadmap, dan metrik.

## Lisensi + atribusi

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb].

Atribusi: skill `prd` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/prd/index.html`)

Dibangun ulang gelombang 3 referensi, 2026-12-16. Demo lama dinilai
jujur **AI slop**: template generik 11.941 byte yang sebagian besar CSS
scene tak terpakai, interaksinya hanya menyorot 5 kartu teks berurutan,
tanpa isian dan tanpa dokumen PRD yang dihasilkan.

Demo baru adalah builder PRD interaktif satu berkas (24.363 byte),
Bahasa Indonesia, mengikuti workflow sumber: (1) masalah & ringkasan
eksekutif, (2) tujuan & di luar cakupan, (3) user story berkriteria
terima, (4) requirement berprioritas MoSCoW + cara uji, (5) kebutuhan
sistem AI (model, data, evaluasi, fallback) bila toggle AI aktif,
(6) metrik baseline→target→cara ukur, (7) risiko/mitigasi & roadmap.
Baris US-/FR-/M-/R- dinamis (tambah/hapus, penomoran ulang). Panel
kelengkapan skema memberi skor % + checklist; pemeriksa kualitas
menandai kata kabur ("cepat", "intuitif", dst.), requirement tanpa
angka/cara uji, story tanpa kriteria terima, metrik tanpa baseline,
dan AI tanpa rencana evaluasi. Pratinjau Markdown langsung, bisa
disalin dan diunduh sebagai berkas .md. Preset contoh "Pencarian
Cerdas Katalog" (teks orisinal demo) termuat saat dibuka.

Verifikasi Chromium headless (CDP) 2026-12-16: preset skor 100% dan
Markdown 76 baris; uji lint kata kabur menghasilkan 3 temuan;
tambah/hapus baris dan kosongkan (skor 0%) bekerja; overflow
horizontal 1200px = 0 dan 390px = 0; konsol bersih. Bukti banding di
`docs/screenshots/referensi-gelombang3/prd/` (`lama-desktop.png`,
`baru-desktop.png`, `baru-mobile.png`, `BANDING.md`); screenshot
katalog `demos/prd/screenshot.png` (1200×800) diperbarui dari demo baru.

## Deviasi dari 1:1 + alasan

1. Wawancara discovery sumber diganti isian terpandu; tidak ada agen
   yang bertanya balik seperti saat skill dijalankan.
2. Contoh PRD sumber (Intelligent Search System) tidak disalin; preset
   pencarian cerdas ditulis orisinal untuk demo ini.
3. Pemeriksa kata kabur memakai daftar kata tetap, bukan penilaian
   model bahasa.
4. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
5. Berkas pendukung sumber tidak disalin ke perpustakaan; tautan
   sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
