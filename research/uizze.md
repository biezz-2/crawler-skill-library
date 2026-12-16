# Dossier: uizze

Status fidelitas: `1:1 dengan deviasi tercatat` — dibangun ulang gelombang 3
2026-12-16 dari screenshot + markup/CSS sumber asli (lihat bawah); panel
MCP/CLI dan harga tampil dari browser live 2026-12-15; struktur kerja dari
docs + repo resmi yang dibuka sebelumnya hari yang sama.

## Sumber yang benar-benar dibuka

- [VERIFIED] Browser live Maringai 2026-12-15 02:32–02:39 WIB (hanya baca):
  uizze.com — pustaka referensi UI nyata web+mobile untuk agen AI coding via
  MCP/CLI/plugin; tab Explore Mobile/Web, Connect, Agent SDK, Pricing, Docs;
  harga tampil Rp129.000/bulan (lokalisasi IDR), tingkat gratis terbatas.
- [VERIFIED] https://uizze.com/ (alat teks): judul “UI taste for agents”,
  slogan “Show AI what good looks like”, perbandingan Without/With Uizze,
  meta “UI reference tools for AI coding agents with real screens, journeys,
  and licensed design materials”.
- [VERIFIED] https://uizze.com/docs: tool MCP, alur 01 Connect → 02 Inspect
  → Reference → 04 Materials → 05 Build → 06 Review.
- [VERIFIED] https://github.com/uizze/uizze: repo publik MIT, 5 skill gratis,
  perintah instal, koneksi MCP (detail di bawah).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| MCP `uizze.com/mcp` dengan OAuth | Agen meminta konteks desain referensi | Live + docs [VERIFIED] |
| CLI `npx uizze` | Jalan masuk terminal | Live [VERIFIED] |
| Plugin Codex | Integrasi agen Codex | Live [VERIFIED] |
| Tool `get_design_context` | Mengambil konteks desain pack/referensi | Live [VERIFIED] |
| Kompatibel Claude Code/Cursor/Copilot/ChatGPT/Gemini/DeepSeek | Agen yang disebut | Live [VERIFIED] |
| Harga tampil Rp129.000/bulan + gratis terbatas | Paket (lokalisasi IDR; cek ulang) | Live [VERIFIED tampil] |
| 5 skill gratis: `uizze-ui`, `ui-design`, `anti-ui-slop`, `image-to-ui`, `ui-radar`; instal `npx skills@latest add uizze/uizze` | Panduan tanpa akun/MCP | README repo [VERIFIED] |
| `find_ui_references` (≤3 layar nyata + screenshot + teks/layout), `find_ui_materials` (font/ikon/animasi/Web Pack berlisensi + tanda terima) | Tool docs; nama bisa berubah/bertambah — panel live menyebut `get_design_context` | Docs [VERIFIED] |
| Pack → `DESIGN.md` (usul ≤3, tunggu pilihan, file lama tak ditimpa diam-diam) | Fondasi web UI baru | Docs [VERIFIED] |
| Ukuran katalog ratusan ribu layar dsb. | Klaim ukuran | Hanya pihak ketiga [LIKELY] — tidak dikutip sebagai fakta |

## Parameter desain teramati

- [VERIFIED 2026-12-16] Sumber dibuka ulang: HTML SSR + CSS Next.js diunduh
  via curl (proxy egress menolak Chromium langsung: `ERR_TUNNEL_CONNECTION_FAILED`
  / `ERR_NO_SUPPORTED_PROXIES`), aset same-origin dimirror lokal, script
  dilepas, lalu di-screenshot headless 1440x900 + 390x844 — jadi screenshot
  sumber adalah render statis SSR, bagian yang digerakkan JS (grid ikon
  aplikasi hero, ikon agen di scarf, kartu katalog, ponsel Without/With)
  tidak tampil di screenshot sumber dan direkonstruksi dari markup/kelasnya.
- Token terukur dari CSS sumber: bg `#fafafa`, fg `#0a0a0a`, muted `#737373`,
  border `#e4e4e4`, secondary `#f2f2f2`, brand-blue `#3476d8` (hover
  `#2868c7`), brand-yellow `#f8c808` (hover `#f0c106`, teks `#241900`),
  brand-red `#b91c1c`, brand-green `#087868`. Font Figtree (variabel) +
  Caveat untuk caption tulisan tangan; demo memuat keduanya dari Google
  Fonts (OFL).
- Header 64px sticky: logo UIZZE huruf miring bergantian, pill pencarian
  tengah "Search UI references ⌘K", grup pill Log in + Get Full Access
  (putih, bayangan).
- Hero: pola grid sel 64px (kotak 48px rx12, stroke fg ~3–5%, mask fade
  horizontal), padding xl 128px, H1 Figtree 900 80px (xl) "UI taste/for
  agents" dengan "taste" merah red-700 miring -2° per huruf, sub 28px
  muted "Show AI what good looks like.", tombol CONNECT biru 240x56 pill
  ikon plug + Explore kuning 144x56.
- Scarf merah red-700 menggantung dari hero (-mt-4, rounded-b, pt-20 pb-6,
  animasi ayun perspective): "Works with" + ikon Claude Code, ChatGPT,
  Cursor, GitHub Copilot, DeepSeek, Gemini (mobile: ikon saja).
- Tab: grup pill secondary radius 1.45rem tinggi 44px (mobile 56px,
  label Agent/Mobile/Web), aktif putih radius 1.1rem: Agent SDK (default),
  Explore Mobile, Explore Web; grup Latest/Recommended hanya di luar
  tampilan Agent.
- Tampilan Agent: dua ponsel miring -2,8°/+2° maks 324px, caption Caveat
  29px miring -2° bergaris bawah coretan "Without Uizze"/"With Uizze",
  panah coretan di antaranya; isi Without = aplikasi tugas generik, With =
  detail cerita "The Boy and The Mountain Bear" (teks/angka dari markup).
- Markup juga memuat klaim "800,000+ designs for free" (klaim situs, tidak
  dikutip demo sebagai fakta) dan metadata harga 9 USD — berbeda dari
  harga tampil Rp129.000/bulan hasil observasi live 2026-12-15; demo tetap
  menampilkan yang teramati tampil + peringatan cek ulang.

## Lisensi

- Repo: kode/teks Uizze MIT; playbook bawaan Apache-2.0 + notice pihak
  ketiga (`LICENSING.md`); konten layanan mengikuti ketentuan Uizze.
- Material MCP berlisensi dengan cakupan terverifikasi + tanda terima;
  dependensi eksternal tetap eksternal. Screenshot referensi adalah bukti
  belajar, bukan aset untuk dikirim ulang / templat salin piksel.
- Token/OAuth hanya di konfigurasi lokal agen; tidak di repo/URL/log.

## Deviasi dari 1:1 + alasan

- Screenshot sumber = render statis SSR lokal (proxy menolak Chromium ke
  uizze.com langsung); bagian JS sumber tidak terverifikasi visual live
  2026-12-16, direkonstruksi dari markup/kelas Tailwind + token CSS.
  Bukti: `docs/screenshots/web-ui-gelombang3/uizze-{sumber,demo-sebelum,
  hasil,banding-sumber-hasil}*.png` (+ mobile 390x844).
- Grid ikon aplikasi hero: tile prosedural ber-glif generik, bukan ikon
  aplikasi asli (merek pihak ketiga); posisi/ukuran sel 64/48px mengikuti
  pola sumber.
- Ikon agen di scarf: chip inisial teks, bukan logo SVG agen asli; nama
  agen persis dari markup.
- Ponsel With: sampul ilustrasi SVG prosedural (gunung/hutan/beruang/anak),
  bukan webp `after-uizze-story-v1.webp` asli; teks detail cerita mengikuti
  markup sumber. Ponsel Without: rekonstruksi teks markup, bukan SVG asli.
- Kartu Explore prosedural CSS (mock ponsel/web), bukan screenshot katalog
  asli; nama pack contoh demo berlabel jujur; drawer detail pack, palette
  pencarian ⌘K (memfilter pack contoh), sort Latest/Recommended fungsional.
- Panel Connect MCP/CLI + harga Rp129.000/bln + gratis terbatas di bawah
  fold adalah ringkasan fungsional dari temuan live 2026-12-15, bukan
  seksi landing asli (landing asli berlanjut ke katalog + footer tautan;
  footer demo meniru daftar tautan footer sumber).
- Alur 6 langkah docs dan 5 skill gratis diringkas di SKILL, tidak semua
  dijadikan seksi demo.

## Yang tidak terverifikasi

- Kualitas hasil MCP nyata (tidak ada akun/token dipakai), batas persis
  tingkat gratis, harga di wilayah/periode lain, ukuran katalog resmi.
