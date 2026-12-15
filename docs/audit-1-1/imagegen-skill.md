# Audit 1:1 — imagegen-skill

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (tetap).

## Bukti sumber yang dibuka

- [VERIFIED segar] https://github.com/openai/skills/tree/main/skills/.system/imagegen
  dibuka ulang 2026-12-15 (crawl browser 08:56 UTC): isi folder persis
  `agents/`, `assets/`, `references/`, `scripts/`, `LICENSE.txt`, `SKILL.md`.
- Isi SKILL.md tidak dibuka ulang sesi ini: request lanjutan kena rate-limit
  browser (429) dan tidak diulang sesuai aturan. Isi workflow bersandar
  dossier `research/imagegen-skill.md` (clone dangkal HEAD `49f948f`,
  SKILL.md + 4 references dibaca penuh, Apache-2.0) [VERIFIED di dossier].
- Screenshot sumber: **terhalang egress** Chromium headless lokal
  (`ERR_NO_SUPPORTED_PROXIES` / `ERR_TUNNEL_CONNECTION_FAILED` lewat proxy
  VM). PNG blank dihapus; perbandingan bersandar teks sumber + dossier.
- Screenshot hasil: `docs/screenshots/audit-1-1/imagegen-skill-hasil.png`
  dan `-hasil-edit.png` (1200×800).

## Perbandingan terukur

- Taksonomi demo persis 16 slug dossier, terverifikasi terprogram:
  generate `photorealistic-natural, product-mockup, ui-mockup,
  infographic-diagram, logo-brand, illustration-story, stylized-concept,
  historical-scene`; edit `text-localization, identity-preserve,
  precise-object-edit, lighting-weather, background-extraction,
  style-transfer, compositing, sketch-to-render`.
- Gerbang CLI bekerja: tombol CLI `disabled` sebelum checkbox eksplisit
  dicentang (terverifikasi headless); intent edit memilih
  `precise-object-edit` dan menampilkan invarian.
- Dua mode, satu panggilan per varian, kebijakan simpan sibling
  (`mug-hero.png` → `mug-hero-v2.png`), dan larangan beralih CLI otomatis
  sesuai dossier/skill lokal.

## Perbedaan ditemukan

1. Skema prompt demo kehilangan 2 dari 14 baris skema skill:
   `Color palette` dan `Materials/textures` tidak pernah muncul di prompt
   hasil (11–12 baris, bukan 13–14).
2. Label ukuran mencampur parameter CLI dengan mode built-in, padahal
   dossier mencatat batas ukuran built-in tidak dinyatakan SKILL.md.
3. Mode edit tidak menyebut langkah `view_image` (muat gambar lokal ke
   konteks sebelum edit built-in) yang diwajibkan skill.

## Perbaikan (slug ini saja)

- Prompt kini memuat `Color palette` + `Materials/textures` (mengikuti
  glasir varian terpilih), urutan persis skema: generate 13 baris
  (`Input images` opsional dilewati), edit 14 baris. Terverifikasi
  headless, teks prompt penuh tercetak sesuai skema.
- Label ukuran: "UKURAN KANVAS DEMO (= parameter CLI …; batas ukuran
  built-in tidak dinyatakan SKILL.md)".
- Label invarian edit menyebut `view_image` lebih dulu.
- `demos/imagegen-skill/screenshot.png` disegarkan (OK 112 KB).

## Deviasi yang tersisa + alasan

1. Renderer prosedural canvas menggantikan `image_gen`/GPT Image: tanpa API
   berbayar/kunci. Demo deterministik per varian; model sungguhan tidak.
2. Satu adegan (product-mockup/precise-object-edit) yang dirender; 16 slug
   bisa dipilih dan masuk prompt, renderer tidak berubah per slug.
3. Simpan-ke-workspace disimulasikan log path + sibling; unduhan PNG nyata.
4. CLI hanya ditampilkan sebagai perintah terkunci gerbang eksplisit, tidak
   dijalankan. Variabel `$IMAGE_GEN` pada perintah contoh tidak tercatat di
   dossier — [LIKELY] dari SKILL.md asli, belum terverifikasi ulang sesi ini
   karena 429 di atas.
5. Screenshot sumber tidak ada: egress Chromium lokal terhalang (di atas).

## Vonis

**1:1 dengan deviasi tercatat** — workflow, taksonomi, skema prompt (kini
lengkap), gerbang CLI, dan kebijakan simpan persis skill; mesin gambarnya
prosedural dan dinyatakan terbuka.
