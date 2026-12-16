# Bukti banding gelombang 2 — imagegen-skill (2026-12-16)

## Sumber yang benar-benar dibuka hari ini

- Clone dangkal sparse `https://github.com/openai/skills` (resolved_url katalog)
  ke `work/imagegen-g2/src` 2026-12-16: HEAD `49f948faa9258a0c61caceaf225e179651397431`
  (2026-06-23), sama dengan dossier `research/imagegen-skill.md` — tidak ada
  perubahan upstream sejak riset [VERIFIED].
- `skills/.system/imagegen/SKILL.md` (279 baris) dibaca penuh hari ini:
  tepat dua mode, decision tree intent × strategi, workflow 17 langkah,
  taksonomi 16 slug persis, skema prompt berlabel 14 baris, kebijakan simpan
  presedensi 3 tingkat, contoh generate `product-mockup` mug keramik hero dan
  contoh edit `precise-object-edit` ganti latar gradien senja [VERIFIED].
- Lisensi Apache-2.0 (`LICENSE.txt` di folder skill) [VERIFIED dari dossier +
  struktur repo hari ini]. Aset ikon `assets/imagegen.png/.svg` tidak disalin
  (merek dagang tidak dilisensikan Apache-2.0).
- Tidak dijalankan: `scripts/image_gen.py`, tool built-in `image_gen` live,
  API berbayar apa pun.

## Vonis demo lama: bukan AI slop, tapi setengah workflow

Demo lama (`demo-lama-1200x800.png`) sudah akurat pada inti: dua mode +
gerbang CLI eksplisit, 16 slug, skema prompt, varian satu panggilan per aset,
simpan sibling, atribusi/deviasi jujur. Bukan templat generik. Kekurangannya
spesifik dan terukur:

1. **Taksonomi kosmetik**: memilih slug selain product-mockup/precise-object-edit
   tidak mengubah renderer sama sekali (diakui dossier deviasi #2).
2. **Statis total** untuk kategori motion-3d: tidak ada reveal generasi, uap
   beku, tidak ada gerak yang bisa diverifikasi frame.
3. Workflow berhenti di langkah ~10: tidak ada inspeksi QA (12), iterasi satu
   perubahan (13), presedensi simpan 3 tingkat (14–15 hanya satu jalur),
   laporan akhir path+prompt+mode (17) hanya teks log.
4. Augmentasi spesifisitas hanya disebut di label, tidak ditunjukkan:
   prompt generik vs spesifik menghasilkan skema yang sama.
5. CLI hanya menampilkan perintah dasar: tanpa parameter
   quality/background/format/input-fidelity, tanpa `generate-batch` JSONL,
   tanpa `--dry-run`, tanpa validasi transparan-butuh-png/webp.
6. Edit tanpa pembanding sebelum/sesudah — invarian tidak bisa diperiksa mata.
7. Mug flat vektor dengan gagang terpisah visual; mengklaim "clean product
   photography" di prompt tanpa tekstur/glasir/bayangan kontak yang meyakinkan.

## Perbaikan gelombang 2

| Aspek | Sumber asli (SKILL.md) | Demo lama | Demo gelombang 2 |
|---|---|---|---|
| Mode | built-in default; CLI eksplisit saja, jangan beralih otomatis | sama | sama + batch ikut terkunci; melepas checkbox mengembalikan ke built-in dengan log |
| Decision tree | intent × strategi; referensi gaya = generate | intent saja | chip langkah 1–17 hidup mengikuti state + strategi single/variants/batch |
| Taksonomi | 8 generate + 8 edit, slug persis | ditampilkan, renderer tetap | **16/16 slug mengubah render** (UI mockup HP, infografis bar, logo mark+grid, ilustrasi flat, konsep isometrik, historis sepia, lokalisasi teks COFFEE→verbatim, identity-lock, ekstraksi alfa, hujan malam, halftone, komposit saucer/sendok, sketsa→render) |
| Augmentasi | generik → tambah selera; spesifik → normalisasi saja | disebut di label | preset generik/spesifik; 7 baris augmentasi oranye muncul/hilang terukur (uji: 7 → 0) |
| Generate | 1 panggilan per aset/varian | thumbnail statis | reveal noise-larut berlabel simulasi + log panggilan bernomor; strategi variants = 3 panggilan berurutan |
| Inspeksi/iterasi | langkah 12 QA subjek/gaya/komposisi/teks/invarian; 13 satu perubahan | tidak ada | checklist QA hidup + 3 tombol iterasi satu-perubahan (cahaya/latar/teks), invarian diulang di log |
| Edit | invarian agresif, `view_image` dulu | label saja | slider sebelum⟷sesudah di kanvas + label SEBELUM/SESUDAH; invarian per slug di prompt |
| Simpan | presedensi: tujuan pengguna > workspace proyek > preview di `$CODEX_HOME` | satu jalur | radio 3 tingkat persis presedensi + sibling `mug-hero-v2.png` + salin laporan akhir (17) |
| CLI fallback | generate/edit/generate-batch; model `gpt-image-1.5`; quality/background/format/input-fidelity; batch concurrency 5; `--dry-run`; tmp/ vs output/ | perintah dasar | panel parameter penuh, perintah + JSONL batch, dry-run mencetak payload JSON lokal, validasi transparent+jpeg ditolak |
| Gerak | — (skill workflow, bukan animasi) | statis | uap beranimasi, hujan `lighting-weather`, bean melayang `stylized-concept`, reveal; `prefers-reduced-motion` mematikan semua |
| Mobile | — | grid runtuh 1 kolom | 390px `scrollWidth <= innerWidth` teruji CDP; 360px screenshot |

## Bukti di folder ini

- `demo-lama-1200x800.png` — screenshot demo lama sebelum dibangun ulang.
- `hasil-1200x800.png` — identik `demos/imagegen-skill/screenshot.png`
  (via `scripts/demo_screenshots.py imagegen-skill`, 104 KB).
- `hasil-mobile-390x844.png` — mobile tanpa overflow horizontal.
- `hasil-edit-sebelum-sesudah.png` — `precise-object-edit` slider di tengah.
- `hasil-background-extraction.png` — checkerboard alfa transparan.
- `mp4-frame-check.png` — frame 12/60/90 dari `example.mp4`:
  reveal noise → sapuan sebelum/sesudah → ekstraksi transparan.
- Uji interaksi Chromium headless via CDP (390×844, klik nyata): overflow
  aman, CLI+batch terkunci awal, badge ekstraksi + slider tampil, prompt
  memuat invarian, **alfa piksel sudut kanvas = 0** (transparan nyata),
  perintah `generate-batch` + JSONL benar, dry-run transparent+jpeg ditolak
  dan transparent+png mencetak `"dry_run": true`, augmentasi 7 baris
  (generik) → 0 (spesifik), simpan dua kali menghasilkan sibling
  `assets/mug-hero-v2.png`, sapuan 16/16 slug render tanpa error.
  Semua lulus 2026-12-16.
- `demos/imagegen-skill/example.mp4`: 96 frame timeline deterministik
  (`?t=0..4`, Chromium headless 1280×720) → ffmpeg libx264.
  ffprobe: h264 1280×720 24fps 96 frame durasi 4,000 dtk 303.283 byte.

## Deviasi yang tetap (jujur)

1. **Renderer prosedural canvas deterministik** menggantikan
   `image_gen`/GPT Image — tugas melarang API berbayar/kredit AI.
   Kualitas fotorealistik model tidak diklaim; reveal noise adalah simulasi
   berlabel, bukan difusi. Satu subjek (mug, contoh resmi skill) untuk semua
   slug; model sungguhan menggambar subjek apa pun.
2. Simpan-ke-workspace disimulasikan log path + sibling; unduhan PNG ukuran
   penuhnya nyata dari canvas (termasuk alfa pada `background-extraction`).
3. CLI tidak dijalankan; `--dry-run` mencetak payload lokal. Tidak ada kunci
   diminta/disimpan.
4. Data infografis kafein adalah ilustrasi demo berlabel, bukan klaim gizi.
5. Teks antarmuka Bahasa Indonesia + atribusi/deviasi di footer.
6. Perilaku/kualitas `image_gen` live dan harga API tidak terverifikasi
   (tidak dijalankan).

## Usulan field katalog persis (untuk koordinator; katalog tidak diedit di sini)

```json
{
  "materials": [
    "Skill imagegen Apache-2.0 (openai/skills HEAD 49f948f)",
    "2 mode built-in/CLI, decision tree intent×strategi, workflow 17 langkah",
    "16 slug taksonomi semua mengubah render prosedural canvas",
    "Skema prompt 14 baris + augmentasi spesifisitas terukur",
    "Slider sebelum/sesudah edit, ekstraksi alfa transparan nyata",
    "Gerbang CLI eksplisit + generate-batch JSONL + dry-run payload lokal"
  ],
  "description_id": "Skill sistem Codex untuk membuat/mengedit gambar raster: foto, ilustrasi, tekstur, sprite, mockup, dan cutout transparan [VERIFIED]. Mode utama memakai tool image_gen bawaan tanpa OPENAI_API_KEY; mode CLI scripts/image_gen.py hanya bila pengguna eksplisit memintanya dan butuh kunci API. Demo gelombang 2 menjalankan workflow 17 langkahnya: decision tree, 16 slug taksonomi yang semua mengubah render, augmentasi prompt sesuai spesifisitas, inspeksi QA, iterasi satu perubahan, slider sebelum/sesudah untuk invarian edit, ekstraksi latar transparan beralfa nyata, dan kebijakan simpan presedensi tiga tingkat — dengan renderer prosedural canvas menggantikan model GPT Image (tanpa API berbayar, deviasi tercatat). Bukan untuk aset vektor/SVG yang lebih tepat dibuat dengan kode.",
  "outputs": [
    "File gambar raster (PNG dsb.)",
    "Varian aset visual (satu panggilan per aset)",
    "Cutout latar transparan beralfa",
    "Prompt terstruktur final + laporan path dan mode"
  ],
  "example_video": "demos/imagegen-skill/example.mp4"
}
```

Field lain (`fidelity: "1:1 dengan deviasi tercatat"`, `license`,
`resolved_url`, `demo`, `demo_screenshot`) tidak perlu berubah.
