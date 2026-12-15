# Audit 1:1 — codex-plugins

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (tetap;
data adalah potret commit yang dicatat, bukan HEAD hari ini).

## Bukti sumber yang dibuka

- [VERIFIED segar] https://github.com/openai/plugins dibuka ulang
  2026-12-15 (crawl browser 08:56 UTC): publik, branch main, **HEAD sudah
  bergerak** ke `b81fd9eb0c96f5cfa06cab4479560bdec4c52592` (316 commit,
  8.834 star, 1.166 fork, tanpa rilis/tag, dibuat 2026-03-04). Root persis
  `.agents/`, `.github/`, `plugins/`, `.gitignore`, `README.md` — tetap
  **tanpa LICENSE akar**.
- README segar persis dossier: "curated collection of Codex plugin
  examples", manifest wajib `.codex-plugin/plugin.json`, permukaan opsional
  `skills/`, `.app.json`, `.mcp.json`, `agents/`, `commands/`,
  `hooks.json`, `assets/`; marketplace `.agents/plugins/marketplace.json`,
  varian API key `api_marketplace.json`; contoh disorot figma, notion,
  build-ios-apps, build-macos-apps, build-web-apps, expo, netlify,
  remotion, google-slides.
- Jumlah 65 plugin di HEAD baru tidak dibaca langsung dari
  marketplace.json sesi ini; dikuatkan sumber sekunder hasil pencarian
  (stackscape.org: "65 plugins", Developer Tools 27) [LIKELY]. Data demo
  tetap potret terverifikasi @ `89a096c` dan kini dilabeli begitu.
- Screenshot sumber: **terhalang egress** Chromium headless lokal
  (`ERR_NO_SUPPORTED_PROXIES` / `ERR_TUNNEL_CONNECTION_FAILED`). PNG blank
  dihapus. Screenshot hasil:
  `docs/screenshots/audit-1-1/codex-plugins-hasil.png` (1200×800).

## Perbandingan terukur (terprogram + headless)

- Array `PLUGINS` demo = dossier persis: 65 entri, **urutan identik**
  marketplace.json, kategori Developer Tools 27, Productivity 12,
  Creativity 9, Communication 5, Education & Research 4,
  Data & Analytics 3, Finance 2, Security 1, Business & Operations 1,
  Scientific Research 1; auth ON_INSTALL 58 / ON_USE 7 dengan daftar
  ON_USE dan 15 entri `products:[CODEX]` persis dossier.
- Render headless: 65 kartu, "65 dari 65 plugin · urutan persis
  marketplace.json"; klik notion/figma membuka detail manifest yang dibaca
  (figma 2.0.20 LicenseRef-Figma-Developer-Terms, build-web-apps 0.1.2 MIT,
  notion 0.1.7 MIT) — cocok dossier.
- Pola perintah `codex plugin marketplace add <owner/repo>` kini
  terkorroborasi README addyosmani/agent-skills yang dibuka segar sesi ini
  (`codex plugin marketplace add addyosmani/agent-skills`) [VERIFIED pola];
  penerapannya ke openai/plugins tetap [LIKELY].

## Perbedaan ditemukan

1. Header demo menampilkan "@ 89a096c · 8.779 star" seolah keadaan repo,
   padahal HEAD/star sudah bergerak (b81fd9e, 8.834). Angka star basi.
2. Header kanan terpotong di viewport 1200px (teks meta overflow).
3. Perintah tambah marketplace tampil tanpa caveat verifikasi.
4. Detail 3 plugin hanya menampilkan deskripsi panjang terjemahan;
   `shortDescription` asli manifest yang sudah dikumpulkan tidak dipakai.

## Perbaikan (slug ini saja)

- Header: "data marketplace @ 89a096c · dicek 2026-12-15" (provenans
  potret, tanpa star basi) + `min-width:0; overflow-wrap:anywhere` —
  terverifikasi `scrollWidth` = 1200, tidak overflow.
- Kotak perintah menambah "(pola perintah marketplace Codex; verifikasi di
  versi Codex-mu)".
- Detail plugin terbaca kini menampilkan `shortDescription` asli sebagai
  ringkasan dan deskripsi panjang terjemahan sebagai baris "Deskripsi".
  Terverifikasi headless (figma: "Figma design-to-code workflows").
- `demos/codex-plugins/screenshot.png` disegarkan (OK 49 KB).

## Deviasi yang tersisa + alasan

1. Demo katalog web atas data marketplace asli, bukan rekreasi UI direktori
   plugin Codex (tidak teramati dari sini; mengarangnya = slop).
2. Manifest 62 plugin lain belum dibaca; demo menyatakannya per kartu,
   tanpa deskripsi karangan. Logo tidak disalin; tile inisial, warna brand
   hanya bila terverifikasi manifest.
3. Data potret @ 89a096c; HEAD bergerak ke b81fd9e sesudahnya. Marketplace
   di HEAD baru belum dibaca ulang — perbarui potret hanya setelah membaca
   marketplace.json pada commit baru, jangan sekadar mengganti label commit.
4. Screenshot sumber tidak ada: egress Chromium lokal terhalang (di atas).

## Vonis

**1:1 dengan deviasi tercatat** — data katalog persis file resmi pada
commit yang dicatat dan kini dilabeli jujur; penyajian orisinal, batas
bacaan manifest dinyatakan.
