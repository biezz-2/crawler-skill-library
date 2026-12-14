---
name: hatch-pet-skill
description: Buat/perbaiki/validasi/kemas pet animasi kompatibel Codex — atlas spritesheet 8x9 sel 192x208 (1536x1872) sel tak terpakai transparan, generasi visual didelegasikan ke $imagegen, geometri/QA/packaging oleh skrip deterministik [VERIFIED].
---

# $hatch-pet skill (openai/skills)

Deep dive 2026-12-15: `research/hatch-pet-skill.md`. Demo kontrak atlas:
`demos/hatch-pet-skill/index.html`.

## Kapan dipakai

- Pet animasi Codex dari konsep, isyarat brand/perusahaan, atau gambar
  referensi; gaya non-pixel (plush/clay/sticker/flat-vector/3d-toy/
  painterly/brand-inspired/pixel) sama-sama sah asal pet-safe.
- Nama/deskripsi/referensi opsional: infer dari konsep/brand/nama berkas;
  tanpa referensi, generate base dari teks lalu jadikan referensi kanonis.

## Kontrak atlas (persis, jangan diubah)

PNG/WebP **1536×1872**, grid **8×9**, sel **192×208**, latar transparan,
sel tak terpakai transparan penuh tanpa residu RGB, tanpa label/gutter/
border/garis grid/bayangan di luar sel.

| Baris | State | Frame | Durasi/frame (ms) |
|---:|---|---:|---|
| 0 | idle | 6 | 280, 110, 110, 140, 140, 320 |
| 1 | running-right | 8 | 120×7, final 220 |
| 2 | running-left | 8 | 120×7, final 220 |
| 3 | waving | 4 | 140×3, final 280 |
| 4 | jumping | 5 | 140×4, final 280 |
| 5 | failed | 8 | 140×7, final 240 |
| 6 | waiting | 6 | 150×5, final 260 |
| 7 | running | 6 | 120×5, final 220 |
| 8 | review | 6 | 150×5, final 280 |

Semantik: `idle` napas/kedip halus tapi tetap micro-variation, frame 0 =
statis reduced-motion; `running-*` seret direksional cadence bergantian;
`waving` gestur cakar tanpa tanda gelombang; `jumping` posisi badan saja
tanpa bayangan/debu; `failed` merosot, efek hanya menempel siluet;
`waiting` pose memohon persetujuan; `running` kerja fokus (mengetik/
memindai) — **bukan** lari kaki; `review` condong/menyipit tanpa properti
baru. Efek lepas (garis kecepatan, sparkle, bayangan lantai, glow, teks,
grid) = baris gagal.

## Workflow

1. Checklist terlihat 4 langkah: Getting ready → Imagining main look →
   Picturing poses → Hatching. Brand/produk tanpa deskripsi konkret →
   discovery worker dulu (2–4 sumber resmi; handoff ringkas
   `brand_name/brand_brief/avatar_seed/avoid/brand_sources`; jangan salin
   logo/teks/slogan).
2. Muat `$imagegen` dari
   `${CODEX_HOME:-$HOME/.codex}/skills/.system/imagegen/SKILL.md`. Semua
   generasi lewat `$imagegen` — jangan panggil Image API/CLI/generator
   lokal langsung, jangan gambar strip sendiri sebagai pengganti.
3. `prepare_pet_run.py` → folder run, prompt per baris, layout guide per
   state, manifest `imagegen-jobs.json` (1 base + 9 strip; chroma key
   dipilih skrip, jangan paksa hijau).
4. Worker ringan satu per job visual (maks 2 bersamaan), return hanya
   `selected_source=` + `qa_note=`. Urutan: base → idle + running-right
   (cek identitas/gait) → running-left (cermin per-frame hanya bila aman
   identitas/prop/marking; urutan frame dipertahankan) → sisa baris.
   Hanya base boleh prompt-only; strip wajib melampirkan canonical base +
   layout guide (guide tak boleh tampak di hasil). Bad Request → retry
   sekali dengan retry prompt; masih gagal → berhenti + laporkan.
5. Parent menyalin hasil terpilih ke `decoded/`, tandai job complete,
   buat `references/canonical-base.png`, hapus orisinal di
   `generated_images` setelah salinan ada. Parent tidak membuka semua PNG —
   cukup contact sheet final.
6. Pipeline deterministik: `extract_strip_frames.py --method auto` →
   `inspect_frames.py --require-components` → `compose_atlas.py` →
   `validate_atlas.py` → `make_contact_sheet.py` →
   `render_animation_previews.py`. Popping karena ekstraksi padahal strip
   stabil → ulangi `--method stable-slots` + `--allow-stable-slots`
   (koreksi QA disengaja, bukan default).
7. QA visual worker atas contact sheet + GIF preview; validasi deterministik
   perlu tapi tidak cukup. Drift identitas/gaya = blocker meski JSON bersih.
8. Kemas `${CODEX_HOME:-$HOME/.codex}/pets/<pet-id>/pet.json` +
   `spritesheet.webp`; manifest
   `{id, displayName, description, spritesheetPath:"spritesheet.webp"}`.
   Tulis `qa/run-summary.json`, bersihkan intermediate setelah QA lolos.

## Repair

Scope terkecil dulu: frame → satu baris → atlas penuh hanya bila identitas/
layout rusak luas. Regenerasi baris gagal ke path decoded yang sama dengan
canonical base + catatan kegagalan persis. `waiting/running/failed/review/
jumping/waving` tidak boleh diturunkan dari state lain.

## QA / penerimaan

- Atlas tepat 1536×1872, sel terpakai non-kosong, sel kosong transparan,
  jumlah frame per baris persis tabel, `qa/review.json` tanpa error
  (warning wajib ditinjau visual).
- Identitas sama semua baris (siluet/wajah/palet/material/prop); loop tanpa
  pop; arah + cadence benar; idle tidak inert; preview tanpa popping/
  baseline jump.
- Contact sheet + preview diperiksa worker visual sebelum diterima.

## Jebakan umum

- Memanggil Image API/CLI langsung atau mensintesis strip lokal.
- Menyalin logo/teks terbaca brand ke sprite; chroma-adjacent color di pet.
- Mirror strip utuh untuk running-left (membalik timing).
- Membuka semua PNG di konteks parent (rollout membengkak); batch banyak
  job dalam satu worker.
- Mengandalkan gambar hasil generate untuk geometri atlas persis.

## Sumber + lisensi

- Sumber tugas: https://t.co/cDdBUV5L40
- URL ter-resolve:
  https://github.com/openai/skills/tree/main/skills/.curated/hatch-pet
  (HTTP 200) [VERIFIED]; SKILL.md + references dibaca 2026-12-15 (clone
  dangkal HEAD `49f948f`).
- Lisensi: Apache-2.0. Atribusi OpenAI; ringkasan kata sendiri.
