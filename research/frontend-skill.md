# Dossier: frontend-skill

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/frontend-skill — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/frontend-skill/SKILL.md`
  (1248 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Frontend Skill; Working Model; Beautiful Defaults; Landing Pages; Apps; Imagery; Copy; Utility Copy For Product UI; Motion; Hard Rules; Reject These Failures; Litmus Checks.
- Berkas di folder sumber (3): `LICENSE.txt`, `SKILL.md`, `agents/openai.yaml`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Aturan keras + uji litmus | bahan/alat skill | inventaris clone [VERIFIED] |
| agents/openai.yaml | bahan/alat skill | inventaris clone [VERIFIED] |
| LICENSE.txt Apache-2.0 | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Untuk landing page, situs, aplikasi, prototipe, demo, atau UI game yang kuat secara visual: komposisi terkendali, hierarki dipimpin gambar, struktur konten koheren, gerak sopan, menghindari kartu generik dan kekacauan UI. [VERIFIED frontmatter sumber]

Alur inti: Model kerja: tentukan satu ide visual utama → Terapkan default yang indah (ruang, skala, ritme) → Susun landing/app dengan hierarki gambar → Tulis copy dan utility copy yang ringkas → Jalankan uji litmus, tolak kegagalan generik.

## Lisensi + atribusi

Apache-2.0 (LICENSE.txt di folder skill) [VERIFIED clone b5f7deb].

Atribusi: skill `frontend-skill` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/frontend-skill/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Sedikit elemen, hierarki yang jelas" — Komposisi terkendali · hierarki berbasis gambar. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/frontend-skill/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menampilkan lima prinsipnya; tidak meniru halaman tertentu.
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

## Gelombang 5 web-ui (2026-12-16)

Demo dibangun ulang dari daftar lima prinsip statis menjadi spesimen hidup
satu berkas (`demos/frontend-skill/index.html`, implementasi orisinal;
merek fiktif "Arunika", tanpa aset stok/eksternal):

- **Landing dipimpin gambar**: hero layar penuh berupa lanskap fajar
  prosedural di canvas (langit gradien, matahari+halo, lima punggungan
  berundak berderau ter-seed, kabut antar-lapis, butir halus), judul dua
  baris, copy pendukung 11 kata, satu CTA. Gerak sopan: drift kabut dan
  parallax kursor sangat pelan, reveal sekali saat scroll,
  `prefers-reduced-motion` dihormati.
- **Komposisi terkendali anti-kartu**: lima prinsip sebagai daftar
  editorial berindeks dengan garis rambut; gambar samping berganti palet
  (fajar/siang/senja/malam) mengikuti prinsip yang dipilih.
- **Mode aplikasi**: rel navigasi diam + kanvas gambar dominan, utility
  copy kata kerja (Simpan/Ekspor/Bagikan), empat miniatur suasana
  prosedural yang mengganti kanvas utama.
- **Panel uji litmus interaktif menilai halaman ini sendiri**: 9 cek
  diukur langsung dari DOM/CSS terhitung (porsi layar hero, jumlah CTA,
  baris+kata judul via Range, kata copy, jumlah kartu generik, animasi
  loop <2 dtk, rasio kontras WCAG, skala judul:isi, konsistensi
  wordmark) dengan nilai terukur, skor, dan vonis. Empat saklar sabotase
  (kartu generik, copy bertele-tele, motion pamer, kontras lemah)
  merusak halaman apa adanya dan panel menilai ulang.
- Terverifikasi headless Chromium: skor 9/9 "Lolos litmus — kirim" pada
  1440×1000; keempat sabotase menyala bersamaan → 5/9 "Ditolak —
  generik" dengan tepat 4 cek sasaran gagal (45 kata, 6 kartu, 4 loop,
  kontras 1,6:1). Screenshot
  `docs/screenshots/web-ui-gelombang5/frontend-skill-desktop.png`
  (1440×1000) dan `frontend-skill-mobile.png` (390×844) dilihat dan
  diperbaiki (matahari tertutup punggungan, judul 3 baris, topbar mobile
  terpotong, hint litmus tertimpa bug selector, miniatur tertangkap
  selector canvas stage). `demos/frontend-skill/screenshot.png`
  diperbarui ke tangkapan desktop yang sama.

Deviasi gelombang 5: cek litmus adalah operasionalisasi orisinal dari
tema skill (hierarki gambar, copy ringkas, gerak sopan, tolak kartu
generik), bukan daftar uji verbatim dari SKILL.md sumber; ambang
(≥60% layar, ≤24 kata, kontras ≥4,5:1, skala ≥2,5×) pilihan demo.
Status fidelitas tidak berubah: **1:1 dengan deviasi tercatat**.
