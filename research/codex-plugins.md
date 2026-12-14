# Deep Dive — Codex Plugins (openai/plugins)

Status fidelitas: **1:1 dengan deviasi tercatat** — katalog demo adalah isi persis
`.agents/plugins/marketplace.json` (65 plugin, kategori, kebijakan auth, urutan asli);
detail manifest hanya untuk 3 plugin yang benar-benar dibaca, sisanya dinyatakan belum
dibaca. Tampilan direktori plugin di dalam aplikasi Codex tidak direkreasi karena tidak
terbuka dari sini.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] https://github.com/openai/plugins @ `89a096c0a8e28ea159dac28ce1d2313b2045a5fa`
  — publik, branch main, 315 commit, 8.779 star, 1.160 fork, tanpa rilis/tag, dibuat
  2026-03-04. Root: `.agents/`, `.github/`, `plugins/`, `.gitignore`, `README.md`.
  **Tidak ada file LICENSE akar** dan metadata GitHub tidak mendeteksi lisensi repo.
- [VERIFIED] README repo: "curated collection of Codex plugin examples"; tiap plugin di
  `plugins/<name>/` dengan manifest wajib `.codex-plugin/plugin.json` dan permukaan
  pendamping opsional `skills/`, `.app.json`, `.mcp.json`, `agents/`, `commands/`,
  `hooks.json`, `assets/`. Marketplace bawaan `.agents/plugins/marketplace.json`;
  pengguna API key: `.agents/plugins/api_marketplace.json`. Contoh kaya yang disorot:
  figma, notion, build-ios-apps, build-macos-apps, build-web-apps, expo, netlify,
  remotion, google-slides.
- [VERIFIED] `.agents/plugins/marketplace.json` dibaca utuh via GitHub connector
  (SHA blob `ea8a0c4`): nama marketplace `openai-curated`, displayName "Codex official",
  **65 plugin**, semua `policy.installation: AVAILABLE`, `source.source: local`,
  `source.path: ./plugins/<nama>`.
- [VERIFIED] Tiga manifest dibaca utuh via GitHub connector:
  `plugins/figma/.codex-plugin/plugin.json`, `plugins/build-web-apps/…`,
  `plugins/notion/…` (isi di bawah).
- [LIKELY] Perintah `codex plugin marketplace add openai/plugins` dari dokumentasi plugin
  Codex yang terindeks pencarian (halaman resmi developers.openai.com dirujuk hasil
  pencarian; tidak dibuka langsung sesi ini). Format sumber marketplace (shorthand
  `owner/repo`, URL git, path lokal) konsisten di dua sumber sekunder.

## Bahan persis — katalog marketplace (65)

Kategori terukur: Developer Tools 27, Productivity 12, Creativity 9, Communication 5,
Education & Research 4, Data & Analytics 3, Finance 2, Security 1,
Business & Operations 1, Scientific Research 1.
Autentikasi: `ON_INSTALL` 58, `ON_USE` 7 (build-web-apps, build-web-data-visualization,
codex-security, product-design, data-analytics, creative-production,
public-equity-investing). `policy.products: [CODEX]` pada 15 entri (game-studio,
superpowers, build-ios-apps, build-macos-apps, build-web-apps,
build-web-data-visualization, test-android-apps, zotero, expo, coderabbit, remotion,
plugin-eval, hyperframes, codex-security, openai-developers).

Urutan persis marketplace.json: linear, atlassian-rovo, google-calendar, gmail, slack,
teams, sharepoint, outlook-email, outlook-calendar, canva, figma, stripe, vercel,
game-studio, superpowers, github, circleci, google-drive, notion, cloudflare, sentry,
build-ios-apps, build-macos-apps, build-web-apps, build-web-data-visualization,
test-android-apps, life-science-research, zotero, expo, coderabbit, remotion, plugin-eval,
granola, monday-com, temporal, hyperframes, supabase, codex-security, twilio-developer-kit,
openai-developers, datadog, zoom, mixpanel-headless, airtable, nvidia, posthog,
ngs-analysis, shopify, magicpath, openai-ads-conversions, boltz-api-cli, dropbox,
product-design, data-analytics, creative-production, public-equity-investing, adobe,
lovable, clickup, consensus, chatcut, higgsfield, crowdstrike-falcon-foundry,
crowdstrike-falcon-fusion, qodo.

## Bahan persis — tiga manifest yang dibaca

| Plugin | Versi | Penulis | Lisensi manifest | brandColor | Permukaan | Kapabilitas |
|---|---|---|---|---|---|---|
| figma | 2.0.20 | Figma | `LicenseRef-Figma-Developer-Terms` | `#1ABCFE` | skills/, .app.json | Interactive, Read, Write |
| build-web-apps | 0.1.2 | OpenAI | MIT | `#111111` | skills/ | Interactive, Read, Write |
| notion | 0.1.7 | Notion | MIT | `#111111` (dark `#EEEEEE`) | skills/, .app.json, .mcp.json | Interactive, Read, Write |

Struktur manifest [VERIFIED dari ketiganya]: `name`, `version`, `description`, `author`
(name/email/url), `homepage`, `repository`, `license`, `keywords[]`, penunjuk komponen
(`skills`, `apps`, `mcpServers`), dan `interface` {displayName, shortDescription,
longDescription, developerName, category, capabilities[], websiteURL, privacyPolicyURL,
termsOfServiceURL, defaultPrompt[], brandColor, composerIcon, logo, logoDark, screenshots[]}.

Prompt bawaan penulis yang dibagikan untuk dipakai ulang (pendek, berkredit — persis
`interface.defaultPrompt`):

- Figma: "Inspect a Figma design and implement it in code" · "Create Code Connect
  templates for my components" · "Build or update a screen in Figma"
- Build Web Apps (OpenAI): "Design a new landing page for my new SaaS product."
- Notion: "Search Notion workspace content, update pages, or turn specs, notes, and
  meeting context into structured outputs"

## Parameter terukur

- Marketplace: 65 entri; 10 kategori; auth 58/7; semua AVAILABLE; path selalu
  `./plugins/<nama>`. Nama plugin kebab-case = identitas + namespace komponen [LIKELY dari
  dokumentasi terindeks; konsisten dengan semua nama di file].
- Demo: kontainer 1240px, header sticky blur 12px, search 50px radius 14 + kbd `/`,
  chip 34px radius 999 dengan hitungan mono, grid kartu 3 kolom (2 di ≤1000px, 1 di
  ≤560px), tile inisial 40px radius 10, panel detail sticky 360px, badge auth
  ON_INSTALL (amber) vs ON_USE (hijau), transisi 120–150ms cubic-bezier(.2,.8,.2,1),
  hover kartu naik 2px. Parameter UI ini keputusan demo (direktori Codex asli tidak
  teramati), bukan klaim tampilan Codex.
- Warna brand hanya dipakai bila terverifikasi dari manifest (Figma `#1ABCFE`,
  Build Web Apps/Notion `#111111`); 62 plugin lain tile tinta netral — logo tidak disalin
  dan tidak digambar menyerupai logo asli.

## Lisensi

[VERIFIED] Repo tanpa LICENSE akar dan tanpa lisensi terdeteksi GitHub → **jangan anggap
bebas pakai ulang**. Lisensi dinyatakan per plugin di manifestnya (contoh: MIT untuk
build-web-apps/notion, ketentuan developer Figma untuk figma). Nama, kategori, dan
kebijakan marketplace adalah fakta katalog yang ditampilkan dengan atribusi + tautan repo;
logo/aset plugin tidak disalin ke demo.

## Yang tidak terverifikasi

- Manifest 62 plugin lain (versi, lisensi, kapabilitas, permukaan) belum dibaca; demo
  menyatakannya eksplisit per kartu.
- Isi `api_marketplace.json` (varian pengguna API key) tidak dibaca; [GUESS] isinya subset
  atau varian kebijakan dari katalog yang sama.
- Tampilan dan alur direktori plugin di aplikasi/CLI Codex (instalasi, persetujuan hook,
  cache `~/.codex/plugins/cache/…`) tidak dioperasikan; sebagian dari sumber sekunder
  [LIKELY].
- Apakah tautan X asal katalog (`t.co/F1lx5TqPxE`) menunjuk repo ini persis [GUESS];
  URL ter-resolve katalog adalah github.com/openai/plugins.

## Deviasi dari 1:1 + alasan

1. Demo adalah katalog web atas data marketplace asli, bukan rekreasi UI Codex. Alasan:
   UI Codex tidak bisa dibuka/diamati dari lingkungan ini; mengarang tampilannya = slop.
2. Deskripsi panjang 3 plugin diterjemahkan ringkas ke Indonesia; prompt bawaan dikutip
   persis bahasa aslinya karena itu teks yang dibagikan penulis untuk dipakai.
3. Plugin tanpa manifest terbaca tidak diberi deskripsi karangan — hanya nama, kategori,
   auth, folder. Alasan anti-slop: jangan menebak fungsi dari nama.
4. Perintah tambah marketplace ditampilkan dengan status [LIKELY] di dossier ini.

## Status fidelitas

**1:1 dengan deviasi tercatat** — data katalog persis file resmi per 2026-12-15;
penyajian orisinal, batas bacaan manifest dinyatakan.
