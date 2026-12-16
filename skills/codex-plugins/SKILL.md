---
name: codex-plugins
description: Memilih, meninjau, dan memasang plugin Codex dari marketplace resmi openai-curated (repo openai/plugins, 65 plugin; varian API key 54) — membaca manifest .codex-plugin/plugin.json, kebijakan instalasi/autentikasi, dan lisensi per plugin sebelum menyetujui akses apa pun.
---

# Codex Plugins — katalog openai-curated dan cara meninjaunya

## Kapan dipakai

- Kemampuan Codex perlu diperluas: konektor aplikasi (Figma, Notion, Gmail, Slack…),
  skill terbundel (build-web-apps, build-ios-apps, remotion…), server MCP, atau hook.
- Menilai plugin sebelum memasang: apa yang dibundel, kapan autentikasi diminta, lisensi
  apa yang berlaku.
- Menyusun marketplace sendiri untuk repo/tim mengikuti format yang sama.

## Input

- Codex (CLI/aplikasi) dan kebutuhan konkret: aplikasi yang mau dihubungkan atau workflow
  yang mau dibundel.
- Akun layanan terkait bila plugin meminta autentikasi (58 dari 65 meminta saat instalasi).
- Lingkungan uji untuk pemasangan pertama; data non-sensitif untuk uji alur.

## Fakta katalog [VERIFIED 2026-12-15, openai/plugins @ 89a096c]

- Marketplace bawaan `.agents/plugins/marketplace.json`: nama `openai-curated`,
  displayName "Codex official", **65 plugin**, semua `installation: AVAILABLE`,
  `source.path: ./plugins/<nama>`. Pengguna API key memakai
  `.agents/plugins/api_marketplace.json` terpisah: nama `openai-api-curated`,
  **54 plugin** (ON_INSTALL 50, ON_USE 4), bukan subset murni — 15 plugin hanya di
  bawaan, 4 hanya di varian API (sofa, daybreak-red-team, aws-core, defense-factory)
  [VERIFIED 2026-12-16 @ b81fd9e].
- Kategori: Developer Tools 27, Productivity 12, Creativity 9, Communication 5,
  Education & Research 4, Data & Analytics 3, Finance 2, Security 1,
  Business & Operations 1, Scientific Research 1.
- Autentikasi `ON_INSTALL` 58; `ON_USE` 7 (build-web-apps, build-web-data-visualization,
  codex-security, product-design, data-analytics, creative-production,
  public-equity-investing). `products: [CODEX]` pada 15 entri.
- Contoh kaya yang disorot README: figma (use_figma, Code to Canvas, Code Connect),
  notion, build-ios-apps, build-macos-apps, build-web-apps, expo, netlify, remotion,
  google-slides.
- Anatomi plugin: manifest wajib `.codex-plugin/plugin.json`; opsional `skills/`,
  `.app.json`, `.mcp.json`, `agents/`, `commands/`, `hooks.json`, `assets/`.
  Manifest membawa `name` (kebab-case, identitas + namespace), `version`, `description`,
  `author`, `license`, `keywords`, penunjuk komponen, dan `interface` (displayName,
  short/longDescription, capabilities, defaultPrompt, brandColor, logo, tautan
  privasi/ketentuan).

## Workflow

1. **Inventarisasi dari marketplace, bukan dari ingatan**: baca
   `.agents/plugins/marketplace.json`, saring kategori + kebijakan auth. Catat commit
   repo — katalog berubah.
2. **Baca manifest plugin incaran** (`plugins/<nama>/.codex-plugin/plugin.json`):
   versi, penulis, lisensi, kapabilitas (Interactive/Read/Write), permukaan yang dibundel
   (skills/apps/MCP/hooks), prompt bawaan, tautan privasi dan ketentuan. Contoh
   terverifikasi: figma 2.0.20 (lisensi ketentuan developer Figma, skills + .app.json),
   build-web-apps 0.1.2 (OpenAI, MIT, skills saja), notion 0.1.7 (MIT, skills + .app.json
   + .mcp.json).
3. **Nilai izin sebelum memasang**: `ON_INSTALL` berarti login diminta di muka — pastikan
   akun dan cakupan aksesnya memang mau diberikan ke plugin itu. Plugin berkapabilitas
   Write dan yang membawa hooks/MCP layak tinjauan ekstra; hook tidak jalan sebelum
   ditinjau/dipercaya pengguna.
4. **Tambahkan marketplace** ke Codex: `codex plugin marketplace add openai/plugins`
   [LIKELY — dari dokumentasi plugin Codex terindeks; verifikasi di versi Codex-mu],
   lalu pasang plugin dari direktori plugin.
5. **Uji satu alur** dengan prompt bawaan manifest (mis. Figma: "Inspect a Figma design
   and implement it in code") pada data non-sensitif, di lingkungan uji dulu.
6. **Dokumentasikan**: nama, versi manifest, commit repo, kebijakan auth, lisensi, dan
   tanggal pemasangan — supaya pembaruan katalog bisa diaudit.

## Output

- Plugin terpasang dan teruji satu alur, dengan catatan versi/commit/izin/lisensi.
- Keputusan sadar per plugin: pasang, tunda (auth/izin), atau tolak (lisensi/kapabilitas).

## QA/verifikasi

- Manifest dibaca sebelum instalasi, bukan sesudah; lisensi per plugin dicatat.
- Alur uji tidak menyentuh data produksi; kapabilitas Write terbukti hanya pada target uji.
- Versi terpasang cocok dengan manifest pada commit yang dicatat.

## Jebakan umum

- **Repo tanpa LICENSE akar**: jangan anggap seluruh isi bebas pakai ulang. Lisensi
  berlaku per plugin dari manifestnya (MIT, ketentuan developer vendor, dll).
- Nama plugin tidak menceritakan izinnya: `gmail`/`slack`/`stripe` meminta auth saat
  instalasi dan bisa berkapabilitas Write — baca manifestnya.
- Katalog hidup: 65/54 plugin adalah potret 2026-12-16 @ `b81fd9e` (316 commit,
  9.242 star); selalu catat commit.
- Marketplace API-key berbeda file-nya; jangan campur kebijakan keduanya.

## Sumber + lisensi

- Repo: https://github.com/openai/plugins (OpenAI) @ `b81fd9e`, dicek ulang
  2026-12-16 (sebelumnya `89a096c`, 2026-12-15). Marketplace:
  `.agents/plugins/marketplace.json` + `api_marketplace.json`, keduanya dibaca utuh.
- Lisensi repo: tidak ada LICENSE akar / tidak terdeteksi GitHub — perlakukan per plugin.
- Dossier deep dive: `research/codex-plugins.md`. Demo katalog 65+54 plugin:
  `demos/codex-plugins/index.html`.

## Checklist rilis

- [ ] Manifest + lisensi plugin dibaca dan dicatat.
- [ ] Kebijakan auth dan kapabilitas Write disetujui sadar.
- [ ] Uji alur di lingkungan uji lolos.
- [ ] Versi + commit katalog terdokumentasi.
