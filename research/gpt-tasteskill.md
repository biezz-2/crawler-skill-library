# Dossier: gpt-tasteskill

Tanggal riset: 2026-12-15, demo dibangun ulang 2026-12-16. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/gpt-tasteskill — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/gpt-tasteskill/SKILL.md`
  (1134 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): CORE DIRECTIVE: AWWWARDS-LEVEL DESIGN ENGINEERING; 1. PYTHON-DRIVEN TRUE RANDOMIZATION (BREAKING THE LOOP); 2. AIDA STRUCTURE & SPACING; 3. HERO ARCHITECTURE & THE 2-LINE IRON RULE; 4. THE GAPLESS BENTO GRID; 5. ADVANCED GSAP MOTION & HOVER PHYSICS; 6. COMPONENT ARSENAL & CREATIVITY; 7. CONTENT, ASSETS & STRICT BANS; 8. MANDATORY PRE-FLIGHT <design_plan>.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| GSAP + ScrollTrigger | bahan/alat skill | inventaris clone [VERIFIED] |
| Randomisasi Python | bahan/alat skill | inventaris clone [VERIFIED] |
| Daftar larangan ketat + arsenal komponen | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Arah rasa visual dan motion tingkat lanjut: randomisasi layout berbasis Python, struktur halaman AIDA ketat, tipografi editorial lebar (melarang bungkus 6 baris), bento grid tanpa celah, GSAP ScrollTrigger ketat, micro-image inline, spacing seksi masif. [VERIFIED frontmatter sumber]

Alur inti: Rencana desain pre-flight wajib → Randomisasi variansi layout dengan Python → Susun halaman AIDA dengan spacing masif → Hero maks 2 baris, bento tanpa celah → GSAP ScrollTrigger: pin/stack/scrub + hover physics.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `gpt-tasteskill` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun ulang (`demos/gpt-tasteskill/index.html`, 2026-12-16)

Demo lama adalah template generik bersama (kartu daftar aturan, tanpa GSAP,
tanpa AIDA/bento/hero nyata) — dinilai AI-slop dan dibuang. Demo baru adalah
halaman yang dibangun mengikuti aturan skill itu sendiri, parameter persis
dari SKILL.md sumber yang dibaca ulang 2026-12-16 via halaman GitHub
(frontmatter sumber bernama `gpt-taste`):

- **Pre-flight `<design_plan>` hidup**: seed = jumlah karakter brief
  (default 85), RNG deterministik (mulberry32, simulasi `random.choice/sample`
  Python di browser) memilih 1 dari 3 arsitektur hero (Cinematic Center
  berbobot 2x karena "highly preferred"), 1 dari 4 stack font (Satoshi,
  Cabinet Grotesk, Outfit, Geist — tidak pernah Inter), 3 dari 4 komponen
  arsenal, 2 dari 4 paradigma GSAP. Tombol "Acak ulang" menaikkan seed dan
  halaman memilih ulang di depan mata; komponen tak terpilih tidak dirender.
- **Verifikasi dihitung dari DOM**, bukan ditulis tangan: baris hero terukur
  (2 di 1440/1200, 3 di 390), sel bento terisi (8/8 desktop 4×2, 8/8 mobile
  2×4), kontras CTA 16,6:1, sapu label terlarang.
- **AIDA + spacing**: nav pill kaca melayang, Attention hero full-bleed wash
  radial gelap + grain, Interest bento `grid-auto-flow:dense` 4 kartu
  (2×2+2×1+1×1+1×1), Desire GSAP, Action CTA masif + footer. Padding seksi
  128px, 192px di ≥768px (py-32 md:py-48). `main{overflow-x:hidden}`.
- **Hero**: wadah max-w-6xl (72rem), `clamp(3rem,5vw,5.5rem)`, tepat dua CTA
  kontras, micro-image pill inline di H1, tanpa stempel/pill-tag/statistik.
  Ketiga arsitektur (cinematic/asymmetry/split) terimplementasi dan
  ter-screenshot QA.
- **GSAP 3.15.1 + ScrollTrigger asli** divendor (`vendor/`, lisensi standar
  GreenSock): pin judul kiri galeri kanan, gambar skala 0.8→1.0 lalu fade ke
  opasitas 0.2, scrub kata 0.1→1.0, card stacking larangan, hover physics
  scale-105/700ms ease-out di wadah overflow-hidden.
- **Material**: foto picsum.photos seed kata kunci persis resep sumber,
  diunduh lokal (`img/`) + filter grayscale/contrast-125/luminosity di CSS.
  Outfit + Geist variable OFL 1.1 divendor; Satoshi + Cabinet Grotesk via
  API Fontshare karena lisensi ITF FFL melarang redistribusi file font.
  Rincian di `demos/gpt-tasteskill/vendor/NOTICE.md`.
- Screenshot `screenshot.png` 1200×800 dari `scripts/demo_screenshots.py`;
  QA CDP desktop 1440 + mobile 390 (overflow-x 0, konsol bersih, 8x acak
  ulang menghasilkan varian cinematic/split/asymmetry x 4 font).

## Deviasi dari 1:1 + alasan

1. Sumber adalah SKILL.md teks tanpa situs/aset visual, jadi tidak ada
   permukaan pixel sumber untuk dibandingkan; "1:1" di sini berarti
   parameter, alur, dan larangan skill dijalankan persis, bukan kemiripan
   visual dengan artefak sumber. Status tetap **1:1 dengan deviasi
   tercatat**, bukan 1:1 penuh terverifikasi.
2. Randomisasi Python disimulasikan deterministik di browser (mulberry32),
   bukan menjalankan Python; seed dari jumlah karakter brief sesuai resep.
3. React/@gsap/react sumber diganti HTML/JS vanilla + GSAP UMD vendor,
   sesuai konvensi repo statis tanpa build step.
4. Satoshi/Cabinet Grotesk butuh jaringan (API Fontshare); offline jatuh ke
   Geist/Outfit. Foto picsum diunduh lokal, bukan hotlink seed URL.
5. Lantai `clamp(3rem,...)` diturunkan di ≤760px menjadi
   `clamp(2.35rem,11.5vw,3rem)` karena 3rem memaksa hero 4 baris di 390px;
   aturan besi 2-3 baris menang atas rumus.
6. Testimoni fiktif berlabel fiktif; lingkaran "potret" adalah crop tekstur
   picsum karena seed picsum bukan wajah. Teks SKILL.md sumber diringkas
   orisinal, bukan verbatim, kecuali istilah teknis dan angka parameter.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
