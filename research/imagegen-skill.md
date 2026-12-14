# Dossier: imagegen-skill

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(workflow, taksonomi, skema prompt, gerbang CLI, dan kebijakan simpan persis
SKILL.md; renderer gambar prosedural canvas menggantikan model GPT Image —
tanpa API berbayar, sesuai instruksi tugas).

## Sumber yang benar-benar dibuka

Clone dangkal `openai/skills` ke /tmp 2026-12-15 (HEAD `49f948f`, 2026-06-23),
dibaca sebagai teks (tidak dijalankan):

- `skills/.system/imagegen/SKILL.md` — penuh [VERIFIED].
- `skills/.system/imagegen/references/prompting.md` — penuh [VERIFIED].
- `skills/.system/imagegen/references/sample-prompts.md` — penuh [VERIFIED].
- `skills/.system/imagegen/references/cli.md` — penuh [VERIFIED].
- `skills/.system/imagegen/references/image-api.md` — penuh [VERIFIED].
- `skills/.system/imagegen/LICENSE.txt` — Apache-2.0 [VERIFIED].
- Tidak dibaca: `references/codex-network.md`, isi `scripts/image_gen.py`
  (peran/parameternya terverifikasi lewat cli.md + image-api.md).

URL katalog: https://github.com/openai/skills/tree/main/skills/.system/imagegen

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Tool bawaan `image_gen` | Mode default generate/edit, tanpa `OPENAI_API_KEY` | SKILL.md [VERIFIED] |
| `scripts/image_gen.py` | CLI fallback eksplisit: `generate`/`edit`/`generate-batch` | SKILL.md + cli.md [VERIFIED] |
| Model GPT Image (`gpt-image-1.5` default CLI; juga `gpt-image-1`, `gpt-image-1-mini`) | Mesin CLI fallback | cli.md + image-api.md [VERIFIED] |
| `view_image` | Muat gambar lokal ke konteks sebelum edit built-in | SKILL.md [VERIFIED] |
| `$CODEX_HOME/generated_images` | Tujuan simpan default built-in; aset proyek wajib dipindah ke workspace | SKILL.md [VERIFIED] |
| Paket Python `openai` (+ `pillow` opsional downscale), `uv` diutamakan | Dependensi CLI fallback | SKILL.md [VERIFIED] |

## Parameter / aturan terukur

- Tepat **dua mode**: built-in (default) dan CLI fallback (eksplisit saja).
  Jangan beralih otomatis; bila built-in gagal, beri tahu CLI ada + butuh
  `OPENAI_API_KEY`, lanjut hanya atas permintaan eksplisit. Jangan modifikasi
  `scripts/image_gen.py`; jangan buat runner SDK sekali pakai [VERIFIED].
- Kebijakan simpan built-in: tujuan disebut pengguna → pindah ke sana; aset
  proyek → pindah ke workspace sebelum selesai; preview saja → boleh tinggal
  di `$CODEX_HOME/*`. Jangan timpa aset lama tanpa izin — versi sibling
  (`hero-v2.png`, `item-icon-edited.png`) [VERIFIED].
- Decision tree: intent (generate vs edit; referensi gaya = generate) ×
  strategi (satu aset vs banyak varian = **satu panggilan per aset** di
  built-in; `generate-batch` JSONL hanya di CLI eksplisit) [VERIFIED].
- Workflow 17 langkah: mode → intent → preview/proyek → strategi → kumpulkan
  input (prompt, teks verbatim, constraints/avoid, gambar berlabel peran) →
  augmentasi sesuai spesifisitas → generate → inspeksi → iterasi satu
  perubahan → simpan → laporkan path final + prompt final + mode [VERIFIED].
- Taksonomi slug persis — generate: `photorealistic-natural`,
  `product-mockup`, `ui-mockup`, `infographic-diagram`, `logo-brand`,
  `illustration-story`, `stylized-concept`, `historical-scene`; edit:
  `text-localization`, `identity-preserve`, `precise-object-edit`,
  `lighting-weather`, `background-extraction`, `style-transfer`,
  `compositing`, `sketch-to-render` [VERIFIED].
- Skema prompt berlabel: Use case / Asset type / Primary request / Input
  images / Scene-backdrop / Subject / Style-medium / Composition-framing /
  Lighting-mood / Color palette / Materials-textures / Text (verbatim) /
  Constraints / Avoid. `Asset type` + `Input images` adalah scaffolding
  prompt, bukan flag CLI [VERIFIED].
- Spesifisitas: prompt sudah spesifik → normalisasi saja; prompt generik →
  augmentasi selera secukupnya (komposisi, polish, layout, kekonkretan
  adegan). Dilarang menambah karakter/objek, brand/slogan/palet, atau
  penempatan sisi yang tidak tersirat [VERIFIED].
- Edit: invarian agresif (`change only X; keep Y unchanged`), diulang tiap
  iterasi; gambar diberi label indeks + peran [VERIFIED].
- Parameter CLI/API (fallback saja, bukan argumen built-in): ukuran
  `1024x1024`/`1536x1024`/`1024x1536`/`auto`, `quality`
  low/medium/high/auto, `background` transparent/opaque/auto (transparan
  butuh png/webp), `output_format` png/jpeg/webp, `output_compression`
  0–100, `moderation` auto/low, `n` 1–10, edit: maks 16 gambar input,
  `mask`, `input_fidelity` low/high (1.5: 5 gambar pertama fidelitas lebih
  tinggi), input/mask < 50MB, output `b64_json`; batch `--concurrency`
  default 5; `--dry-run` tanpa API/jaringan/kunci; rerun gagal bila berkas
  ada kecuali `--force`; intermediate `tmp/imagegen/`, final
  `output/imagegen/` [VERIFIED cli.md + image-api.md].
- Kapan tidak dipakai: memperluas sistem ikon/logo vektor yang ada, bentuk
  sederhana/diagram yang lebih tepat SVG/HTML/canvas, edit aset native yang
  sudah ada, output deterministik code-native [VERIFIED].

## Prompt yang dibagikan (pendek, berkredit)

Resep copy/paste dibagikan skill di `references/sample-prompts.md` untuk
dipakai ulang [VERIFIED]. Contoh terpendek (product-mockup, diparafrasekan
seperlunya di demo): "Use case: product-mockup / Primary request: premium
product photo of a matte black shampoo bottle with a minimal label / … /
Constraints: no logos or trademarks; no watermark" — imagegen skill,
openai/skills. Demo memakai skema yang sama untuk mug kopi, bukan menyalin
resepnya verbatim.

## Lisensi

**Apache-2.0** (`LICENSE.txt` di folder skill) [VERIFIED]. Boleh dipakai/
dimodifikasi/didistribusikan dengan pemberitahuan lisensi + atribusi;
merek dagang tidak dilisensikan. Keluaran model gambar tunduk ketentuan
layanan OpenAI terpisah [LIKELY — di luar berkas yang dibaca].

## Deviasi demo dari 1:1 + alasan

1. **Renderer prosedural canvas** (mug keramik digambar deterministik per
   varian glasir) menggantikan `image_gen`/GPT Image: tugas melarang API
   berbayar. Konsekuensi jujur: demo deterministik, model sungguhan tidak;
   kualitas fotorealistik tidak diklaim.
2. Hanya satu adegan (product-mockup / precise-object-edit) yang dirender;
   16 slug taksonomi ditampilkan + bisa dipilih dan masuk skema prompt,
   tetapi renderer tidak berubah per slug.
3. Simpan-ke-workspace disimulasikan sebagai log path + versi sibling;
   unduhan PNG ukuran penuhnya nyata dari canvas.
4. CLI hanya ditampilkan sebagai perintah (terkunci sampai checkbox eksplisit,
   persis gerbang skill); tidak dijalankan, tidak ada kunci diminta/disimpan.
5. Teks antarmuka Bahasa Indonesia + baris atribusi/deviasi.

## Yang tidak terverifikasi

- Isi `scripts/image_gen.py` dan `references/codex-network.md`.
- Perilaku/kualitas tool built-in `image_gen` di Codex live (tidak dijalankan
  dalam riset ini); batas ukuran built-in tidak dinyatakan SKILL.md.
- Harga per gambar API dan ketentuan keluaran model saat ini.
