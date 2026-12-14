---
name: imagegen-skill
description: Buat/edit gambar raster (foto, ilustrasi, tekstur, sprite, mockup, cutout transparan) dengan skill sistem Codex $imagegen — mode built-in image_gen default tanpa API key, CLI scripts/image_gen.py hanya atas permintaan eksplisit [VERIFIED].
---

# $imagegen skill (openai/skills)

Deep dive 2026-12-15: `research/imagegen-skill.md`. Demo workflow:
`demos/imagegen-skill/index.html`.

## Kapan dipakai / tidak

- Pakai: gambar baru (concept art, product shot, cover, hero), gambar baru
  dengan referensi gaya/komposisi, edit gambar (inpainting, ganti latar,
  hapus objek, komposit, latar transparan), banyak aset/varian.
- Jangan: memperluas sistem ikon/logo vektor yang ada, bentuk sederhana/
  diagram yang lebih tepat SVG/HTML/canvas, edit kecil aset yang sudah ada
  format native-nya, output deterministik code-native.

## Dua mode (tepat dua)

- **Built-in `image_gen` (default, diutamakan)** — tanpa `OPENAI_API_KEY`.
- **CLI fallback `scripts/image_gen.py` (eksplisit saja)** — subcommand
  `generate`/`edit`/`generate-batch`, butuh `OPENAI_API_KEY` + jaringan.
  Jangan beralih otomatis; bila built-in gagal, beri tahu CLI ada dan lanjut
  hanya bila pengguna eksplisit memintanya. Jangan modifikasi skripnya,
  jangan buat runner SDK sekali pakai.

Kebijakan simpan built-in: hasil di `$CODEX_HOME/generated_images/...`;
tujuan disebut pengguna → pindah ke sana; aset proyek → pindah ke workspace
sebelum selesai (jangan tinggalkan hanya di folder default); preview saja →
boleh tinggal. Jangan timpa aset lama tanpa izin — versi sibling
(`hero-v2.png`).

## Workflow

1. Tentukan mode (built-in default), intent (`generate` vs `edit` —
   referensi gaya saja = generate), preview vs aset proyek, strategi (satu
   aset vs banyak varian = **satu panggilan per aset**; `generate-batch`
   hanya CLI eksplisit).
2. Kumpulkan input: prompt, teks verbatim, constraints/avoid, gambar input
   berlabel peran (reference / edit target / insert-style-compositing).
   Edit gambar lokal di jalur built-in: muat dulu dengan `view_image`.
3. Augmentasi sesuai spesifisitas: prompt spesifik → normalisasi saja;
   generik → tambah komposisi/polish/layout/kekonkretan secukupnya.
   Dilarang menambah karakter/objek, brand/slogan/palet, penempatan sisi
   yang tidak tersirat.
4. Generate; inspeksi subjek/gaya/komposisi/teks/invarian; iterasi **satu
   perubahan terarah**, invarian diulang tiap putaran.
5. Simpan sesuai kebijakan di atas; batch: persist hanya final terpilih.
6. Laporkan path final + prompt final + mode yang dipakai.

## Taksonomi use-case (slug persis)

Generate: `photorealistic-natural`, `product-mockup`, `ui-mockup`,
`infographic-diagram`, `logo-brand`, `illustration-story`,
`stylized-concept`, `historical-scene`.
Edit: `text-localization`, `identity-preserve`, `precise-object-edit`,
`lighting-weather`, `background-extraction`, `style-transfer`,
`compositing`, `sketch-to-render`.

## Skema prompt berlabel

```text
Use case: <slug taksonomi>
Asset type: <tempat aset dipakai>
Primary request: <permintaan utama>
Input images: <Image 1: peran; ...> (opsional)
Scene/backdrop: <lingkungan>
Subject: <subjek utama>
Style/medium: <foto/ilustrasi/3D/...>
Composition/framing: <wide/close/top-down; penempatan>
Lighting/mood: <cahaya + mood>
Color palette: <palet>
Materials/textures: <permukaan>
Text (verbatim): "<teks persis>"
Constraints: <wajib dipertahankan/dihindari>
Avoid: <negatif>
```

Urutan pikir: scene → subject → detail → constraints. Teks dalam gambar:
kutip verbatim + tipografi/penempatan; kata sulit dieja huruf-per-huruf.
Edit: `change only X; keep Y unchanged`.

## Parameter CLI fallback (bukan argumen built-in)

Model default `gpt-image-1.5` (keluarga `gpt-image-*`); ukuran
`1024x1024`/`1536x1024`/`1024x1536`/`auto`; `--quality`
low/medium/high/auto; `--background` transparent/opaque/auto (transparan
butuh png/webp); `--output-format` png/jpeg/webp; edit `--input-fidelity`
low/high + `--mask` (PNG), maks 16 gambar input berurutan bermakna,
input/mask < 50MB; batch JSONL `--concurrency` default 5; `--dry-run`
tanpa API/jaringan/kunci; rerun gagal bila berkas ada kecuali `--force`;
intermediate `tmp/imagegen/`, final `output/imagegen/`. Dependensi: paket
`openai` (uv diutamakan), `pillow` opsional untuk downscale. Jangan minta
pengguna menempel kunci penuh di chat; minta set lokal lalu konfirmasi.

## QA / verifikasi

- Periksa subjek, gaya, komposisi, ketepatan teks verbatim, invarian/avoid.
- Pastikan aset proyek benar-benar ada di path workspace dan dirujuk kode.
- Tandai klaim belum terbukti [LIKELY]/[GUESS], bukan [VERIFIED].

## Jebakan umum

- Beralih ke CLI diam-diam; menganggap parameter CLI (`quality`,
  `input_fidelity`, mask, `background`) sebagai argumen built-in.
- `Scene/backdrop` prompt ≠ parameter CLI `background` (transparansi).
- Menjanjikan edit path-filesystem arbitrer lewat built-in (muat dulu
  gambarnya ke konteks).
- Aset proyek tertinggal di `generated_images`; menimpa aset lama.

## Sumber + lisensi

- Sumber tugas: https://t.co/ATvUjnleJ2
- URL ter-resolve:
  https://github.com/openai/skills/tree/main/skills/.system/imagegen
  (HTTP 200) [VERIFIED]; SKILL.md + references dibaca 2026-12-15 (clone
  dangkal HEAD `49f948f`).
- Lisensi: Apache-2.0. Atribusi OpenAI; ringkasan kata sendiri.
