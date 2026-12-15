# Dossier: 21st-dev

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(alur galeri + copy prompt + perintah install sesuai situs resmi; kartu demo
adalah contoh orisinal berlabel jelas, bukan katalog live 12.000+ komponen;
screenshot sumber vs hasil dibandingkan pada audit 2026-12-15, lihat docs/audit-1-1/21st-dev.md).

## Sumber yang benar-benar dibuka (2026-12-15)

- https://21st.dev/ — H1 "Just copy-paste real designs.", sub "Find
  components, copy prompts, and ship polished UI with your AI agent.",
  klaim 12.000+ komponen/template/tema, 5.194.947 builders (fetch audit 2026-12-15; dossier awal mencatat 5.174.794 di hari yang sama, angka live berubah); contoh kode
  `shimmer-button.tsx` (cn, rounded-full bg-neutral-950, px-7 py-3 text-sm
  font-medium, hover:scale-105); Number Ticker 12.4k installs, bookmark/
  lists ("Landing v2", "Inspiration"); FAQ alur Copy prompt + shadcn CLI
  [VERIFIED].
- https://21st.dev/pricing — Free: browse semua, copy 2 komponen/hari,
  5 Design Bug Bot reviews, tanpa kartu; Builder $6/bln tahunan ($72,
  kuartalan $8/bln): unlimited copy/install, 17.500+ ikon, MCP+CLI,
  shader/gradient/ASCII; Builder+AI $15/bln tahunan 500 kredit; Team
  $7.50/seat/bln tahunan (2–50 seat); top-up +100 kredit $5 [VERIFIED].
- Pencarian web 2026-12-15: format install registry
  `npx shadcn@latest add "https://21st.dev/r/<author>/<component>"`,
  kategori /s/<slug> (hero, pricing, testimonial…), CLI
  `npx @21st-dev/cli add`, MCP 21st (dulu Magic MCP) untuk Cursor/Claude
  Code/Windsurf/VS Code [LIKELY dari sumber pihak ketiga + konsisten
  dengan pricing resmi; halaman komponen individual tidak dibuka karena
  copy/install dibatasi akun].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + TypeScript + Tailwind, format registry shadcn | Kode komponen mendarat sebagai source di repo pemakai | Homepage+FAQ [VERIFIED] |
| Copy prompt | Prompt siap tempel ke Claude Code/Cursor/Codex/Lovable; agen membangunnya dengan tema proyek | FAQ homepage [VERIFIED] |
| shadcn CLI command per komponen | Jalur install kedua selain prompt | FAQ [VERIFIED] |
| 21st CLI `npx @21st-dev/cli add` + `init` untuk MCP | Install dari terminal/editor | Pricing [VERIFIED] |
| Bookmark + lists (pribadi/tim) | Simpan komponen, ambil lagi satu klik | Homepage [VERIFIED] |
| Banyak kreator, banyak gaya | Bukan satu kit; lisensi/kualitas per kreator | FAQ [VERIFIED] |
| Templates, themes, live shaders, icons | Di luar komponen satuan | Homepage [VERIFIED] |

Kategori yang disebut sumber: heroes, pricing, testimonials, navigation,
footers, forms, buttons, cards, docks, backgrounds, shaders, gradients,
tabs, modals, tables, text effects, sign-ins [LIKELY gabungan pihak ketiga;
hero/pricing/dock/shader terkonfirmasi di pricing resmi].

## Parameter terukur / perilaku khas

- Batas Free: **2 copy/install per hari** lintas web+MCP+CLI; berbayar
  menghapus batas [VERIFIED pricing].
- Kartu galeri menampilkan pratinjau hidup, nama, kreator, jumlah install
  (contoh homepage: Number Ticker 12.4k, 454 bookmark, 25.431 installs
  minggu ini) [VERIFIED sebagai contoh tampilan homepage].
- Contoh komponen homepage Shimmer Button: `rounded-full bg-neutral-950
  px-7 py-3 text-sm font-medium text-white transition-transform
  hover:scale-105` + span `shimmer-ring` [VERIFIED kode homepage].
- Stack target: Next.js, Vite, Remix, Astro — "anywhere React runs"
  [VERIFIED FAQ].
- Harga persis di atas [VERIFIED 2026-12-15; berubah sewaktu-waktu].

## Lisensi

Platform berbayar berlangganan; komponen karya kreator individual —
**lisensi tiap komponen tidak seragam dan tidak terverifikasi menyeluruh**
dalam riset ini. Jangan anggap semua bebas komersial: periksa halaman
komponen + kreator sebelum memakai, catat atribusi. Demo ini tidak
menyalin komponen kreator mana pun; kartu adalah contoh orisinal yang
meniru *alur* situs (galeri, copy prompt, copy install, bookmark),
berlabel contoh, dengan tautan ke 21st.dev.

## Deviasi dari 1:1 + alasan

1. Katalog live 12.000+ tidak direplikasi (akun/batas copy); 10 kartu
   contoh orisinal mewakili kategori nyata situs.
2. Nama kreator pada kartu adalah handle contoh (`@contoh-…`), bukan
   kreator asli — menghindari atribusi palsu.
3. Prompt yang disalin ditulis orisinal mengikuti fungsi Copy prompt
   situs; isi prompt asli per komponen berada di balik batas akun.
4. Penghitung "2 copy/hari" disimulasikan lokal untuk menunjukkan batas
   Free; tidak terhubung akun.
5. Perbandingan screenshot live dilakukan audit 2026-12-15: nav Library/Product/Pricing + Search ⌘K, CTA biru, frame aplikasi sidebar Explore + Top today ditiru; isi katalog tetap contoh.
