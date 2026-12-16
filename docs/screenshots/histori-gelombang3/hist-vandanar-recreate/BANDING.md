# Banding demo hist-vandanar-recreate — histori gelombang 3

Tanggal: 2026-12-16. Sumber: `~/workspace/vandanar-recreate/` dibaca ulang
hari ini — 29 file / 364.956 B; `site/` 8 file / 90.246 B (index 9.606,
sofiya 7.491, pomu 6.214, known-source 5.872, hacknyu 5.554,
playground 19.028, styles.css 18.976, main.js 17.505), `research/01–20`,
README 1.850 B, zip `~/workspace/vandanar-recreate.zip` 146.336 B.
Dibaca juga katalog slug ini, `research/hist-vandanar-recreate.md`,
`skills/hist-vandanar-recreate/SKILL.md`, dan demo lama.

**Rekreasi ini hanya untuk studi. Bukan situs Vandana Rajesh dan tidak
boleh diterbitkan/dipresentasikan sebagai situsnya.** Desain/teks/gambar
milik pemilik aslinya. Label studi dipasang di bar atas demo, di bawah
name-stack, di menu, dan di footer; data kontak publik asli tidak disalin
ke demo/katalog/dossier (terverifikasi: tidak ada pola email dan tidak ada
URL LinkedIn di demo).

## Vonis demo lama: token disebut, tidak dipakai

- `00-sebelum-screenshot-lama.png` — kulit demo krem/Georgia/hijau generik
  library, mock di dalam kartu membulat: role rata kiri satu baris
  "Design engineer" bold, tanpa ink pool, tanpa name-stack, tanpa nav
  rolling/motion toggle, tanpa statement pinned, tanpa stage work.
- Tiga "proyek" karangan (Proyek A/B + Playground) dengan thumbnail
  gradien pastel biru/hijau/oranye — bukan 5 proyek artefak
  (Sofiya/Pomu/Known Source/HackNYU/Playground), bukan poster dari kasusnya.
- Token asli (#E9E9E6, gutter, mega, Lenis) hanya disebut di kartu teks;
  yang dirender mock orisinal pola saja, persis yang dicatat dossier lama.

## Demo baru

Satu file `demos/hist-vandanar-recreate/index.html` (68.132 B,
SHA-256 `d4526ab609b8e646bb9d2f10be34a27bcf7df835d36c2dd581104e0040fd5090`),
token/layout/motion disalin dari `site/styles.css` + `site/main.js` v3,
bukan dikira-kira:

1. **Bar studi hitam di paling atas** — "STUDI REKREASI — BUKAN SITUS
   VANDANA RAJESH, JANGAN DITERBITKAN SEBAGAI SITUSNYA" + artefak v3.
2. **Hero pool** — ink canvas 190 partikel (stir radius 0,17, klik +30
   maks 460), name-stack 32px + "rekreasi studi", nav rolling stagger
   22 ms + MOTION toggle, role `clamp(64px,11.5vw,165.6px)` uppercase
   baris kedua margin-left 31%, huruf naik stagger 45 ms, berganti
   Product designer ↔ Design engineer tiap 3,5 dtk, toggle blob
   "lights out?"/"lights on?" Caveat, pool-foot persis artefak.
   Terang #E9E9E6/#111111; gelap `html.dark` #0F0F11 aksen champagne
   #C9A86A/#E3CD9C, hint berubah ink → champagne.
3. **Statement pinned** — teks persis artefak, kata menyala mengikuti
   scroll + progress bar (180vh; artefak 200vh).
4. **Selected work stage** — scroll-driven 5 proyek dengan data persis
   `main.js` (judul/peran/badge/line/filter), count 01/05, tab
   01–05, stir-the-water canvas champagne di atas poster, CTA membuka
   panel kasus demo. Poster **kode** per proyek (triage Sofiya,
   sketsa→brief→kartu pabrik Pomu, filter pills Known Source,
   biru/lime/oranye HackNYU, shape study Playground) berlabel
   "poster kode, thumbnail asli tidak disalin" (340vh; artefak 520vh).
5. **Filter statis** — All 5 / Product design 2 / UX research 2 /
   Brand 2 / Design engineering 2, kartu persis data proyek.
6. **Marquee** velocity-reactive: Product design ● Design systems ●
   UX research ● Front-end ● Creative code.
7. **About + ink tray** — "Hi, I'm / Vandana." baris kedua margin 24%,
   tray Drop ink/Stir/Reset dengan `--dev` blur/brightness persis
   artefak, tetapi poster kode berlabel "POSTER KODE — BUKAN POTRET";
   potret asli tidak disalin.
8. **Peta 6 halaman** — tab index/sofiya/pomu/known-source/hacknyu/
   playground, brief/approach/details diparafrase dari halaman artefak,
   angka persis: Sofiya handoff ~30%, Pomu 40% lebih cepat + 10/12
   founder + deposit $8.000, Known Source 60% / 4:20→1:44 /
   1.8→4.8 / 55% menyerah di filter, HackNYU 600+ / 15+ item / 4+1.
   Pomu dinyatakan pencarian pabrik B2B, bukan timer (koreksi v3).
9. **Playground 12 tile** — nama+hint persis `playground.html`
   (Mochi … Split-Flap), tiap tile canvas klik/hover/keyboard;
   poster asli diganti gambar kode, reaksi disederhanakan.
10. **Token & motion** — swatch hex persis, skala tipe, tabel
    Uncut Sans Fontsource @5.2.5 + Caveat 500/600, gutter
    `clamp(20px,4vw,56px)`, maks 1320px, Lenis 1.1.13 duration 1.15,
    ease `cubic-bezier(.2,.7,.2,1)`, ukuran artefak, koreksi README v2,
    dan kotak batas jujur. Footer pool "Let's Connect!" tanpa kontak
    asli: dinyatakan sengaja tidak disalin.

Cacat yang ditemukan dan diperbaiki saat QA sendiri: bar studi wrap
memotong pool-foot; role mobile patah "ENGINEER → R" (skala mobile
`clamp(44px,13.5vw,64px)`); tab stage memakai `offsetTop` relatif ke
`.work` sehingga lompatan tab salah (diganti rect+scrollY); dock mobile
menimpa bar studi/frame (top 54px + padding stage mobile); caption stir
dua baris menekan tab stage.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama 1200×800.
- `01-desktop-awal-hero-terang.png` — hero terang (= `screenshot.png`
  demo 1200×800): bar studi, name-stack, role Product/Designer,
  ink pool, lights out?.
- `02-desktop-hero-gelap-champagne.png` — setelah klik toggle:
  Design/Engineer putih di #0F0F11, glitter champagne, lights on?.
- `03-desktop-statement-menyala.png` — statement 18/30 kata menyala,
  progress bar sebanding.
- `04-desktop-work-pomu.png` — stage scroll ke Pomu, count 02/05,
  tab 02 aktif, poster sketsa→factory cards.
- `05-desktop-kasus-known-source.png` — panel kasus known-source.html,
  brief 55%, approach enam pembeli/tiga pola.
- `06-desktop-playground-12-tile.png` — grid tile 01–04 terlihat
  (Mochi ter-squish setelah klik, Sliced Type, Cat Study, Kinetic Poster).
- `07-desktop-about-tray.png` — tray setelah Stir+Drop ink
  (`--dev` 0,938), poster kode bukan potret, tombol Drop/Stir/Reset.
- `08-mobile-390-awal.png` — mobile 390×844, bar studi satu baris,
  role tidak patah, dock MENU.
- `09-mobile-390-work-sofiya.png` — stage mobile Sofiya 01/05,
  poster triage, tab 01–05 terbaca.

## Verifikasi (Chromium headless shell, CDP)

- 5 tab work, 5 kartu filter, 12 tile playground, 6 tab kasus.
- Tema: klik toggle → `html.dark`, bg `rgb(15,15,17)`, say "lights on?";
  terang bg `rgb(233,233,230)`.
- Statement di 62% scroll intro: 18/30 kata `is-lit`.
- Stage scroll segmen Pomu → judul POMU, count 02/05.
- Filter research → tepat Known Source + Playground.
- Kasus known-source → metrik 60% | 4:20 → 1:44 | 1.8 → 4.8.
- Tray Stir+Drop → `--dev` 0,938. Motion toggle true→false→true.
- Overflow horizontal: 1200px = −15 (scrollbar), 390px = 0.
- Tidak ada email / URL LinkedIn asli di demo.
- Konsol: tanpa exception JS. Satu-satunya error adalah 5 resource CDN
  (Uncut Sans ×3, Caveat, Lenis) gagal dimuat dari sandbox headless
  (`ERR_TUNNEL_CONNECTION_FAILED`), sehingga screenshot memakai font
  fallback Helvetica/Arial dan scroll native; di browser dengan internet
  CDN yang sama dengan artefak yang dipakai. Ini batas lingkungan
  screenshot, bukan cacat demo — tetapi berarti bentuk huruf Uncut Sans
  dan rasa Lenis **belum terverifikasi visual** di bukti ini.
- Screenshot desktop+mobile diperiksa visual sendiri: tidak ada teks
  tenggelam/terpotong setelah perbaikan di atas.

## Deviasi

1. Satu halaman demo menggantikan 6 halaman artefak; halaman kasus
   menjadi panel tab parafrase, bukan salinan halaman aslinya.
2. Thumbnail proyek, potret, favicon, poster playground asli tidak
   disalin — poster kode berlabel. Kontak asli tidak disalin.
3. Stage work 340vh (artefak 520vh), statement 180vh (artefak 200vh),
   hero dikurangi tinggi bar studi; role mobile diskala lebih kecil
   dari clamp artefak agar tidak patah di 390px dengan font fallback.
4. Tile playground reaksi sederhana per kind, bukan 12 canvas asli
   artefak di atas poster art aslinya.
5. Copy kasus parafrase dekat; di artefak sendiri screenshot per figur
   memakai ulang thumbnail (catatan dossier lama tetap berlaku).

Status fidelitas: **1:1 dengan deviasi tercatat** — token, layout,
data proyek/kasus, dan parameter motion persis artefak v3; aset asli
dan kontak sengaja diganti/dihilangkan, presentasi satu halaman demo
studi. Bukan situs Vandana dan bukan bukti layak publish sebagai situsnya.
