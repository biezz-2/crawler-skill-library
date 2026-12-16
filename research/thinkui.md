# Dossier: thinkui

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **1:1 dengan deviasi tercatat**
(struktur/prinsip/angka dari teks resmi terverifikasi; visual situs asli tidak
terukur — tidak ada screenshot/CSS yang dibuka, jadi warna/font demo adalah
keputusan editorial sendiri, bukan klaim meniru tampilan thinkui.xyz).

## Sumber yang benar-benar dibuka

- https://thinkui.xyz/ — dibuka 2026-12-15 [VERIFIED]: janji utama "UI agen
  berhenti terlihat vibecoded", perbandingan prompt sama tanpa/dengan
  (dashboard analitik SaaS), daftar klien, statistik korpus, harga, galeri
  Motion 36 animasi, 4 kelompok hasil, 3 langkah, blok konfigurasi MCP,
  7 pasangan before/after, FAQ lisensi/pembatalan.
- https://thinkui.xyz/docs — dibuka 2026-12-15 [VERIFIED]: quickstart
  3 langkah (kunci → blok konfigurasi → tanya), varian per klien, OAuth,
  tabel 5 tool + `corpus_stats`, contoh respons, aturan lisensi, troubleshooting.
- https://thinkui.xyz/examples — dibuka 2026-12-15 [VERIFIED]: contoh respons
  nyata `find_ui_references`, `find_ui_elements` (dua tahap), `find_animated_icons`
  (SVG 418 byte), `corpus_stats`, dan penegasan "bukti, bukan templat".
- Pencarian web 2026-12-15 (direktori MCP/skill pihak ketiga) [LIKELY]:
  skill resmi `npx skills add https://thinkui.xyz --skill thinkui -y`,
  aturan "tanya keputusannya, bukan kata kunci", `limit` 1–5 default 3,
  `platform` default `any`, `find_ui_materials` memakai parameter `role`
  bukan `query`. Tidak dibuka dari halaman resmi dalam riset ini.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| MCP server hosted `https://thinkui.xyz/mcp` (streamable HTTP) | Satu URL, tanpa SDK/build/daemon di proyek | Homepage + docs [VERIFIED] |
| Auth: header `Authorization: Bearer <YOUR_KEY>` atau OAuth 2.1 (PKCE, scope `mcp:read`, discovery `/.well-known/oauth-protected-resource`) | Kunci dari halaman akun (login Google/GitHub); OAuth untuk ChatGPT/Claude web/OpenCode | Docs [VERIFIED] |
| Klien: Claude Code, Cursor, Claude Desktop, VS Code (kunci `servers`), Windsurf, Zed, OpenCode (`{env:NAME}`), framework MCP apa pun | Blok konfigurasi sama, hanya nama file/kunci atas yang beda | Homepage + docs [VERIFIED] |
| `find_ui_references` | Layar/alur nyata + aplikasi asal + pola + alasan kecocokan; hasil lemah tetap ditandai lemah | Docs + examples [VERIFIED] |
| `get_ui_flow` | Satu alur terekam sebagai daftar layar berurutan | Docs [VERIFIED] |
| `find_ui_elements` | Komponen HTML+CSS siap tempel; dua tahap: digest murah dulu, lalu `slug` + `include_source=true` untuk sumber | Docs + examples [VERIFIED] |
| `find_animated_icons` | SVG beranimasi mandiri (SMIL di dalam SVG), tanpa runtime/font ikon | Examples: spinner EOS Icons 418 byte, `dur="1s"`, loop tak terbatas [VERIFIED] |
| `find_ui_materials` | Font/set ikon/design system per peran + status pemeliharaan + sumber | Docs [VERIFIED] |
| `corpus_stats` | Laporan isi korpus; docs menyebutnya tool keenam di luar lima utama | Docs + examples [VERIFIED] |
| Motion gallery: 36 animasi UI (React component atau satu file HTML), 6 gratis, sisanya Pro; tool `find_ui_animations`/`get_ui_animation` | Disebut di homepage; tidak ada di tabel docs — inkonsistensi penamaan dicatat apa adanya | Homepage [VERIFIED sebagai klaim] |
| Harga: 12 panggilan gratis tanpa kartu (total, tidak reset, maks 5/menit) atau trial 3 hari; Monthly $7.99/bln (coret $9.99) unlimited; Pro $15.99/bln (coret $19.99) + kode 36 animasi; Lifetime $152 sekali | Pembatalan via portal billing, kunci hidup sampai akhir periode, parsial tidak refund, minggu pertama tidak berguna → refund bulan itu bila menulis | Homepage + docs [VERIFIED] |

## Parameter terukur (dari teks/docs resmi)

- Korpus (`corpus_stats`, dikutip apa adanya di examples): 1.114 referensi
  (component=14, flow=251, screen=849) di 73 flow dan 80 kategori; 119 material;
  1.698 ikon beranimasi di 6 set (MIT); 3.802 elemen UI HTML+CSS (MIT);
  1.565 screenshot di 277 produk — 428 berlisensi permisif, 1.137 referensi
  riset/perbandingan, 15 render skematik tidak pernah dilampirkan [VERIFIED].
- Perilaku kegagalan: `find_ui_elements` tanpa kecocokan → kosong + daftar
  kategori yang ada; `find_ui_references` → kecocokan terdekat + alasan,
  supaya hasil lemah terlihat lemah [VERIFIED].
- Privasi klaim: agen hanya mengirim pertanyaan desain; kode/file/repo proyek
  tidak dikirim dan server tidak bisa menjangkaunya [VERIFIED sebagai klaim].
- Struktur halaman homepage (urutan terukur dari teks): hero + perbandingan
  dashboard → klien → statistik → harga → Motion → "apa yang didapat agen"
  (4 kelompok) → 3 langkah → blok konfigurasi → 7 pasangan before/after
  (landing, settings, pricing, chat, CRM, checkout, sign up) → FAQ 6 soal →
  CTA penutup [VERIFIED].
- Contoh prompt resmi (pendek, berkredit ThinkUI): "Build a SaaS analytics
  dashboard for a subscription business." dan pertanyaan keputusan
  `find_ui_references(query="how a paywall frames its free trial")` [VERIFIED].
- Warna hex/font/ukuran/easing situs asli: **tidak terukur** dalam riset ini
  (hanya teks yang dibuka). Demo tidak mengklaimnya.

## Lisensi

- Komponen, ikon, material: MIT, boleh dikirim ke produk [VERIFIED homepage].
- Screenshot campuran: 428/1.565 permisif (MIT/Apache/BSD/CC0/OFL disebut di
  docs), sisanya study-only bertanda *do not ship*; tiap hasil menyebut sumber
  + lisensi sebelum dipakai [VERIFIED].
- Servernya sendiri komersial/proprietary [LIKELY dari direktori pihak ketiga];
  skill pendamping disebut MIT [LIKELY]. Jangan salin screenshot study-only
  ke repo publik ini — demo memakai mock buatan sendiri.

## Yang tidak terverifikasi

- Tampilan visual persis (warna, font, spacing, animasi halaman) thinkui.xyz.
- Isi galeri Motion 36 animasi dan apakah tool-nya dihitung di luar lima utama.
- Kualitas hasil nyata di agen mana pun (tidak ada kunci/akun yang dipakai).
- Aturan query craft (`limit`, `platform`, `role`) hanya dari pihak ketiga.

## Deviasi dari 1:1 + alasan

- Demo bukan landing page ThinkUI; demo adalah meja kerja interaktif yang
  mengikuti struktur buktinya: prompt sama → perbandingan tanpa/dengan,
  perutean pertanyaan ke 5 tool, kartu hasil berlabel lisensi + peringatan
  kecocokan lemah, statistik korpus sebagai batang terukur, blok konfigurasi
  yang bisa disalin. Semua teks Indonesia ditulis ulang; angka/harga/tool
  persis dari sumber; mock dashboard digambar sendiri (bukan screenshot asli).
- Palet kertas koran + merah bata + serif Georgia adalah keputusan demo,
  bukan token ThinkUI (tidak terukur).

## Status fidelitas

**1:1 dengan deviasi tercatat** untuk struktur, prinsip, angka, dan alur;
visual situs asli tidak terverifikasi dan tidak diklaim.

## Audit 1:1 2026-12-15 (sore) — visual sumber kini terukur

Homepage dibuka ulang (HTTP 200, 79.018 byte; 44 aset diunduh via curl ke
mirror lokal lalu dirender headless karena browser subagen tidak menembus
proxy egress). Token CSS asli: `--bg:#141414`, `--cream:#f0dcc8`,
`--text:#f7f7f7`, Instrument Sans, display clamp(44px,7.2vw,92px);
computed h1 92px/500. Hero: kabut plum/magenta, nav pill kaca, CTA pill
krem, slider Without/With, statistik korpus. Demo lama (kertas koran +
Georgia + merah bata) **salah identitas** dan ditulis ulang mengikuti token
ini + slider perbandingan seret. Deviasi tersisa: teks Indonesia, font
stack tanpa bundel berkas, kabut gradien CSS, mock orisinal, Motion Pro
tidak direkreasi, MCP nyata belum teruji tanpa akun.
Laporan: `docs/audit-1-1/thinkui.md`. Vonis: **1:1 dengan deviasi tercatat**.

## Gelombang 2 — 2026-12-16 (WIB)

Sumber dibuka ulang: https://thinkui.xyz/ HTTP 200, HTML 81.824 byte
(last-modified 2026-12-15), teks via browser + mirror aset asli via curl
(65 berkas, 2,4 MB, di /tmp — Chromium headless tidak menembus proxy egress,
jadi screenshot sumber adalah render lokal aset asli, bukan tangkapan live).
Screenshot 1440x900: `docs/screenshots/webui-gelombang2/thinkui/`
(sumber / demo-sebelum / hasil / mobile / banding).

Perubahan sumber sejak audit gelombang 1: hero compare kini konsep desain
Alta Trails (landing pendakian Dolomites, label Before/Drag to compare/After),
bukan dashboard; urutan halaman hero → works with → statistik panel 3x2 →
harga dua kartu (Monthly $7.99 coret $9.99, Pro $15.99 coret $19.99,
Lifetime $152) → Motion 36 (Card Fan, 6 gratis) → 4 kelompok hasil →
3 langkah → konfigurasi → 7+1 pasangan prompt → FAQ 6 → CTA penutup.
Angka korpus dan harga tidak berubah. Token terukur dari CSS asli:
--bg #141414, panel #1b1b1b/#202020, krem #f0dcc8/#f7e8d8/#e3cbb1,
display clamp(44px,7.2vw,92px) lh .99 ls -.038em, wrap 1320px,
kabut hero di atas #1e0d0d dengan overlay radial gelap (sangat tipis,
bukan magenta jenuh), compare aspect 1600/1000 radius 20px handle krem 44px.

Cacat demo gelombang 1 yang diperbaiki: kabut magenta terlalu kuat,
font jatuh ke system-ui (kini Instrument Sans variable OFL 1.1 dibundel
lokal + OFL.txt), H1 3 baris (kini 2), compare dashboard di hero
(kini Alta Trails orisinal, dashboard jadi pasangan kedua), statistik
kartu terpisah (kini panel 3x2 berdivider), tanpa seksi harga/Motion/FAQ
sesuai urutan sumber (kini ada; Card Fan orisinal hover/fokus).

Material + lisensi: foto Dolomites "Dolomite Mountains" CC0 1.0
(Rawpixel via Openverse, landing rawpixel.com/image/5969569) disimpan
`demos/thinkui/alta-dolomites.jpg` (desaturasi ringan); font OFL;
mock/screenshot study-only sumber tidak disalin; teks Indonesia ditulis
ulang, angka/harga/tool persis sumber.

Deviasi tersisa: teks Indonesia (H1 dipendekkan agar 2 baris), kabut
gradien CSS bukan aset fog/WebGL sumber, ikon klien diganti titik krem
(logo pihak ketiga tidak disalin), galeri Motion hanya Card Fan orisinal
bukan 36 animasi Pro, 7 pasangan prompt diringkas jadi 1 compare penuh +
chip prompt, MCP nyata belum teruji tanpa akun/kunci.
Vonis usulan: **1:1 dengan deviasi tercatat**.
