# Deep Dive — Taste Skill (Leonxlnx)

Status fidelitas: **1:1 dengan deviasi tercatat** — aturan, token, palet, pasangan font, dan
parameter gerak diambil persis dari repo; demo menerapkan aturan itu pada satu contoh
sebelum/sesudah buatan sendiri (bukan menyalin halaman contoh penulis), dan checker/gate
aslinya tidak dijalankan penuh pada demo ini.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] Profil katalog: https://github.com/Leonxlnx (Leon Lin, 102 repo publik saat
  dicek via GitHub API). Repo taste skill yang dimaksud teridentifikasi sebagai
  **https://github.com/Leonxlnx/taste-skill** — 129.247 star saat dicek, deskripsi API:
  "Agent skills that give coding agents taste…", lisensi MIT.
- [VERIFIED] Clone dangkal `Leonxlnx/taste-skill` @ `952435f` (2026-11-27). Dibaca:
  `README.md`, `CHANGELOG.md` (2.5.1, 2026-11-07), `LICENSE`,
  `skills/taste-skill/SKILL.md` (381 baris), `references/` (motion, copy, layout-v4,
  system, sections, moments, photos, gate, dll.), `assets/system.css`,
  `library/palettes.json` (64 palet), `library/type.json` (39 pasangan),
  `assets/photos/photos.json` (413 foto terkurasi).
- [VERIFIED] Situs resmi yang dirujuk README: https://tasteskill.dev (tidak dibuka;
  semua klaim di sini dari repo).

## Bahan persis

| Bahan | Versi/isi | Peran | Bukti |
|---|---|---|---|
| Skill `design-taste-frontend` | tasteskill **2.5.1** | Satu-satunya skill di repo; anti-slop frontend | frontmatter `SKILL.md`, README |
| Node.js | 22+ | Menjalankan semua script skill; tanpa API key, tidak memasang apa pun | README "Install" |
| Chrome/Edge/Chromium | terpasang lokal (`CHROME_PATH`) | Checker/gate/screenshot headless | README |
| ffmpeg | opsional | WebP + crop foto hero ponsel | README |
| `scripts/start.mjs` | — | "Deal" palet per trade + pasangan Google Fonts, mencetak token `:root` | README tabel tools |
| `assets/layout/deal.mjs` | 11 hero | split, centred, product, photo, place, collage, editorial, word, film, statement, triptych | README + `assets/layout/hero-*.html` |
| `assets/system.css` + `starter.html` | 1.328 + 493 baris | Satu sistem: grid, skala tipe, radius, tombol, nav, footer | file repo |
| `scripts/consistency.mjs` | >100 cek | Render headless 1440/1024/820/768/390, PASS/WARN/FAIL per aturan | README, CHANGELOG 2.5.0 |
| `scripts/gate.mjs` | — | Finish gate; maks 3 ronde; baris akhir `GATE: PASS/OPEN/FAIL/SETUP/ERROR/OFF`; juga Stop hook Claude Code | `SKILL.md` §4.6, CHANGELOG 2.5.1 |
| `scripts/copy-lint.mjs` | ~30 ms/halaman | Menghitung "tells" copy model; FAIL memblokir gate | `references/copy.md` |
| `scripts/photos.mjs` + `assets/photos/` | 413 entri | Foto Wikimedia Commons/Unsplash terkurasi per trade, kredit satu baris footer | `photos.json` |
| `scripts/icons.mjs` | — | Ikon brand/interface asli jadi SVG lokal | README |
| `scripts/moments.mjs`, `effects.mjs` | — | 1–2 "dealt moment" per halaman; shader hanya tech/gaming/software, maks 4 konteks WebGL | `SKILL.md` house rule 8 |
| Instalasi | `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` | via CLI `npx skills` (vercel-labs/agent-skills); alternatif plugin Claude Code/Codex, `./install.sh` symlink | README "Install" |

Skill lama dipindah: gaya klasik (high-end-visual-design, minimalist-ui,
industrial-brutalist-ui, gpt-taste, stitch-design-taste, v1, v2-experimental) ke
`Leonxlnx/taste-skill-classics`; imagegen ke `Leonxlnx/imagegen-skills` [VERIFIED, README].

## Aturan penulis yang dibagikan untuk dipakai ulang

Skill ini memang diterbitkan untuk dipasang agen lain (MIT). Kutipan pendek berkredit
(Leonxlnx, `SKILL.md`): bar acuannya "professional company websites at the `figma.com`
and `x.ai` level instead of assembling a generic landing page".

Sembilan house rules (ringkasan setia, bukan salinan penuh):

1. Tanpa caption/deskripsi di bawah gambar apa pun; kredit lisensi satu baris di footer.
2. Setiap visual benar-benar ter-render, tidak pernah ground kosong, di 1440/1024/768/390.
3. Satu section per layar: hero sendiri di layar pertama, tiap section tepat 1–2 layar
   di 1440×900, judul section berikutnya tidak mengintip.
4. Tepi kiri dan kanan konten sama rata (equal edges).
5. Mikro-animasi hover wajib: kartu terangkat 2px, foto zoom 1.02–1.03 di dalam frame,
   tombol melangkah saat hover dan tertekan saat klik, underline tergambar; tanpa tilt,
   carousel, atau tab berwaktu. Hero masuk sekali saat load; 1–2 dealt moment per halaman.
6. Foto asli lebih banyak dan lebih baik di tempat yang cocok.
7. Ikon asli full-colour (tidak pernah digambar menyerupai logo); diagram kecil di kartu.
8. Shader/scene hanya untuk halaman tech/AI/dev-tool/gaming/fintech/hardware; kafe,
   bakery, guesthouse, toko lokal mendapat foto, nol WebGL.
9. Alamat hanya jalan + distrik (tanpa nomor rumah/kode pos/koordinat), kontak `.example`.

Jenis bisnis menentukan segalanya: `software`, `gaming`, `tech`, `product`, `service`,
`place`. Palet/font/hero/moment **di-deal, bukan dipilih menurut selera** ("Deal, never
choose by taste"), ambil hasil pertama; tidak pernah violet/lavender dalam desain halaman
sendiri. Copy: h1 menyebut kategori + pembeli/tempat (2–8 kata; place ≤40 karakter),
layar pertama memuat satu fakta keras (angka/tempat/harga/tanggal), tiap heading punya
kata benda, tombol = kata kerja + objek ("Book a room"), maks 2 aksi di hero, satu
wording untuk aksi utama. Dilarang antara lain: fade-in saat scroll, parallax teks,
scroll-jacking, foto stok diakui sebagai milik klien, logo tiruan gambar tangan, ulasan/
angka karangan, menyalin kode/copy/gambar situs referensi.

## Parameter terukur (dari `assets/system.css` + `references/motion.md`)

- Grid: `--container:1280px`, `--gut:80px` desktop (x 80–1360 di 1440), 48px ≥640,
  24px ponsel; place: container 1200px, gut 120px. Gutter kolom 24px (12 ponsel).
- Ritme: nav tetap 72px (56 ponsel); section padding atas 120px, bawah 72px
  (96/48 ponsel); hero mulai 48px di bawah header, berakhir 64px di atas fold.
- Skala tipe satu-satunya: label 13, small 14, body 16, lead 18→20, card 18→20,
  h3 24→28, h2 `clamp(30px,…,48px)`, h1 `clamp(38px,…,72px)`; place lebih kecil:
  h1 `clamp(32px,…,48px)` lh 1.104, h2 `clamp(24px,…,32px)` lh 1.25.
  Headline weight 400 (500 tech), tracking −0.025em.
- Spacing 4/8: 4,8,12,16,24,32,48,64,96,128. Tombol tinggi 44px (sm 36px).
- Radius satu skala: sharp 4/6/8/4, soft 8/12/20/8, round 10/16/24/999;
  place: foto & kartu persegi (0), tombol 2px. Radius sharp untuk fintech/dev-tool,
  soft default, round consumer app.
- Warna default sistem: bg `#ffffff`, surface `#f4f4f4`, ink `#111111`, muted `#6b6b6b`,
  accent `#1a4be0`. Palet di-deal per trade dari 64 palet; contoh terverifikasi dari
  `palettes.json`: `flour-terracotta` (bakery/cafe/restaurant) bg `#f6f1e7`,
  surface `#ebe3d4`, ink `#2b241e`, muted `#6a5f54`, accent `#a3472b` — "terracotta red
  is the main button and the brand band, never a second fill".
- Font di-deal dari 39 pasangan Google Fonts; contoh `nunito` (soft sans, display 400,
  tracking −0.02em, "cafes, bakeries, kids and wellbeing").
- Gerak: satu ease-out UI `cubic-bezier(.2,.8,.2,1)`; entrance
  `cubic-bezier(.22,1,.36,1)`; travel `cubic-bezier(.65,0,.35,1)`; tanpa bounce/overshoot.
  Durasi: hover-in 150ms, hover-out 120ms, press 90ms, panel 200ms, close 120ms,
  slide 240ms, foto 600ms masuk/400ms keluar, loop kartu 2.5–4s (token 3.2s).
  Jarak: kartu naik 2px, foto zoom 1.02–1.03, panah 3px, menu drop 6px, tombol naik 1px
  (2px xl), press turun 1px + scale .985. Fill tombol melangkah 14% ke arah ink.
  Focus ring 2px warna aksi, offset 2px, tanpa transisi. Hero entrance ±1.1 detik:
  h1 naik per baris, lead + tombol menyusul, gambar menetap dari scale 1.05.
  Scroll tidak menggerakkan apa pun selain dealt moment di section-nya sendiri.
- Checker: lebar 1440/1024/820/768/390 (+ jalan 320 untuk overflow/collide/tap-size;
  target sentuh 44px). Copy tech 60–80 kata per layar di luar mock UI.

## Lisensi

[VERIFIED] MIT, © 2026 Leonxlnx (`LICENSE`). Foto contoh di repo berasal dari arsip
terbuka dan dikreditkan (`examples/v2/CREDITS.md`, Wikimedia Commons CC BY-SA/PD dll.);
foto pustaka skill membawa lisensi per foto di `photos.json`. Demo ini memakai foto
CC0 dari pustaka itu dengan kredit di footer demo.

## Yang tidak terverifikasi

- [GUESS] Apakah tautan X asal katalog memang menunjuk repo ini: katalog hanya menyimpan
  profil; `taste-skill` adalah repo taste skill Leonxlnx yang dominan (129k star,
  satu-satunya bernama itu), jadi identifikasinya [LIKELY] kuat, bukan bukti dari tautan.
- Checker/gate tidak dijalankan pada demo (butuh Chrome headless + kit penuh);
  kepatuhan demo dinilai manual terhadap token/aturan di atas.
- Isi `tasteskill.dev` dan film peluncuran v2.0.0 tidak dibuka.

## Deviasi dari 1:1 + alasan

- Demo adalah halaman perbandingan sebelum/sesudah, bukan situs perusahaan utuh hasil
  skill: satu layar hero place (kafe) yang menerapkan token persis (palet
  flour-terracotta, Nunito, skala tipe place, radius persegi/2px, equal edges,
  entrance 1.1s, hover terukur, copy h1 kategori+tempat + fakta keras, tanpa caption,
  kredit satu baris) melawan versi generik yang melanggar aturan yang sama.
- Foto: CC0 Wikimedia dari pustaka skill (stand-in terlisensi, sesuai aturan skill
  sendiri), disalin lokal ke `demos/taste-skill-leonxlnx/img/` (WebP hasil resize) agar demo offline.
- Tidak ada dealt moment terpisah, section penuh, atau gate run; daftar aturan di demo
  menandai mana yang diterapkan dan mana yang di luar cakupan satu layar.

## Pembangunan ulang 2026-12-16 (web-ui gelombang 2, 1:1)

- Sumber dibuka live kali ini (dossier lama belum membuka situsnya):
  https://www.tasteskill.dev + https://github.com/Leonxlnx/taste-skill,
  screenshot 1440×900 via Chrome di host biezz (OmniGate server-ops tier-1;
  Chrome lokal VM terhalang proxy egress, `web_site_open` Craft tier-2 butuh
  approval manusia sehingga tidak dipakai). Bukti:
  `docs/screenshots/webui-gelombang2/taste-skill-leonxlnx/source.png`
  (sha256 `861b9e72…`) + `source-github.png` (`b952c999…`).
- Repo di-clone ulang dangkal, commit sama `952435f` (2026-11-27);
  diverifikasi sebagai teks: frontmatter tasteskill 2.5.1, MIT © 2026
  Leonxlnx, 64 palet (`flour-terracotta` persis seperti dossier), 39
  pasangan font. Script repo (checker/gate) tidak dijalankan.
- Token terukur dari piksel sumber: gradien hero `#170b06 → #2f1409 →
  #702107 → #9c3009 → #f85d15 → #ff9557 → #fbe0cb`, nav pill melayang
  ±724×52 radius 14 `rgba(50,35,29,.82)`, pill TasteCode, H1 dua baris
  ±76px `#fff6ef`, pill perintah `$ npx skills add Leonxlnx/taste-skill`
  + tombol putih "Open documentation", tab Pulsefeed/Saltmarsh/
  Architecture/Oriel, mock browser gelap miring (rotateX) mengintip di
  bawah fold, pill GitHub "129.7k" [VERIFIED screenshot + HTML situs].
- Nilai demo lama: bukan slop (token repo diterapkan benar), tetapi tidak
  menyerupai material sumber sama sekali — hanya contoh sebelum/sesudah
  kedai kopi. Dibangun ulang: hero rekreasi tasteskill.dev di atas,
  section "How your agent works" (pustaka foto CC0 lokal, panel
  pemeriksaan interaktif FAIL/WARN → Fixed dua ronde meniru panel situs,
  deal palet/font/hero), lalu sebelum/sesudah place lama dipertahankan
  ringkas di bawahnya. Tab karya mengganti mock, tombol salin perintah
  bekerja; diuji Playwright lokal tanpa error halaman.
- Font di-vendor lokal agar offline: Nunito + JetBrains Mono (OFL,
  `demos/taste-skill-leonxlnx/vendor/` + lisensi).
- Verifikasi visual: `result.png` 1440×900 berdampingan dengan
  `source.png` (komposisi, gradien, posisi tab/mock cocok; subjudul
  membungkus 3 baris di keduanya), `result-mobile.png` 390×844,
  `result-compare.png` mode Bandingkan.
- Deviasi jujur: (1) font sumber Google Sans Flex diganti Nunito —
  H1 sedikit lebih membulat/lebar; (2) logo Taste Skill digambar ulang
  sederhana (bukan aset asli), ikon GitHub SVG standar; (3) isi mock
  Saltmarsh/Architecture/Oriel karangan demo berbahasa Indonesia dengan
  foto CC0 lokal, hanya Pulsefeed yang meniru yang terlihat di sumber
  ("SDKs for JavaScript," + tombol oranye); (4) sponsor, blog, dan
  section bawah situs asli tidak direkreasi; (5) panel pemeriksaan
  simulasi, bukan checker/gate asli; (6) angka star 129.7k per
  2026-12-16, akan basi.
- agy CLI di biezz terverifikasi ada (1.5.31); tidak ada subcommand
  kuota di `agy --help`, dan tidak dipakai agar tidak membakar kuota.
- Fidelitas usulan tetap: **1:1 dengan deviasi tercatat**.
