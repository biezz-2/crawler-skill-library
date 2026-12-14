# Dossier: hatch-pet-skill

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(geometri atlas, baris/frame/durasi, semantik state, dan kontrak paket persis
spesifikasi skill; visual pet prosedural menggantikan generasi $imagegen +
pipeline skrip Python).

## Sumber yang benar-benar dibuka

Clone dangkal `openai/skills` ke /tmp 2026-12-15 (HEAD `49f948f`, 2026-06-23),
dibaca sebagai teks (tidak dijalankan):

- `skills/.curated/hatch-pet/SKILL.md` — penuh [VERIFIED].
- `skills/.curated/hatch-pet/references/animation-rows.md` — penuh [VERIFIED].
- `skills/.curated/hatch-pet/references/codex-pet-contract.md` — penuh [VERIFIED].
- `skills/.curated/hatch-pet/references/qa-rubric.md` — penuh [VERIFIED].
- `skills/.curated/hatch-pet/scripts/prepare_pet_run.py` — 220 baris pertama
  (konstanta atlas, ROWS, STATE_PROMPTS/REQUIREMENTS, style presets, chroma
  candidates) [VERIFIED sebagian].
- `skills/.curated/hatch-pet/LICENSE.txt` — Apache-2.0 [VERIFIED].
- Daftar skrip dari tree clone: prepare_pet_run, extract_strip_frames,
  inspect_frames, compose_atlas, validate_atlas, make_contact_sheet,
  render_animation_previews, derive_running_left_from_running_right
  [VERIFIED nama/peran dari SKILL.md; isi selain prepare tidak dibaca].

URL katalog: https://github.com/openai/skills/tree/main/skills/.curated/hatch-pet

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Skill `$imagegen` (`.system/imagegen`) | Satu-satunya lapisan generasi visual; hatch-pet tidak memanggil Image API/CLI langsung | SKILL.md [VERIFIED] |
| Skrip Python deterministik (Pillow) | Layout guide, ekstrak frame, validasi, susun atlas, contact sheet, preview GIF, mirror running-left | SKILL.md + prepare_pet_run.py [VERIFIED] |
| Worker ringan per job visual | 1 base + 9 strip baris; parent tidak membuka semua PNG, cukup contact sheet final | SKILL.md [VERIFIED] |
| Chroma key dari `pet_request.json` | Latar strip yang bisa dihapus bersih; kandidat magenta `#FF00FF`, cyan `#00FFFF`, yellow `#FFFF00`, blue `#0000FF`, orange `#FF7F00`, green `#00FF00` | prepare_pet_run.py [VERIFIED] |
| Paket `${CODEX_HOME:-$HOME/.codex}/pets/<pet-name>/` | `pet.json` + `spritesheet.webp` | codex-pet-contract.md [VERIFIED] |

## Parameter terukur (kontrak atlas — inti 1:1 demo)

Atlas PNG/WebP **1536×1872**, grid **8 kolom × 9 baris**, sel **192×208**,
latar transparan, sel tak terpakai transparan penuh (tanpa residu RGB),
tanpa label/gutter/border/garis grid [VERIFIED].

| Baris | State | Frame | Durasi per frame (ms) | Loop |
|---:|---|---:|---|---:|
| 0 | idle | 6 | 280, 110, 110, 140, 140, 320 | 1100 ms |
| 1 | running-right | 8 | 120×7, final 220 | 1060 ms |
| 2 | running-left | 8 | 120×7, final 220 | 1060 ms |
| 3 | waving | 4 | 140×3, final 280 | 700 ms |
| 4 | jumping | 5 | 140×4, final 280 | 840 ms |
| 5 | failed | 8 | 140×7, final 240 | 1220 ms |
| 6 | waiting | 6 | 150×5, final 260 | 1010 ms |
| 7 | running | 6 | 120×5, final 220 | 820 ms |
| 8 | review | 6 | 150×5, final 280 | 1030 ms |

Total 57 sel terpakai, 15 sel transparan [VERIFIED dari tabel; hitungan
turunan]. Semantik state [VERIFIED SKILL.md + animation-rows.md]:

- `idle`: napas/kedip/bob sangat halus, tetap ada micro-variation (bukan 6
  salinan identik); frame pertama = pet statis reduced-motion.
- `running-right/left`: gerak seret direksional, cadence bergantian jelas;
  left boleh cermin per-frame dari right yang sudah disetujui (urutan frame
  dipertahankan, bukan mirror strip utuh yang membalik timing).
- `waving`: gestur cakar saja — tanpa tanda gelombang/arc/sparkle.
- `jumping`: antisipasi–angkat–puncak–turun–settle lewat posisi badan saja —
  tanpa bayangan/debu/tanda pendaratan.
- `failed`: merosot/mata sedih; air mata/asap/bintang hanya bila menempel
  siluet; tanpa X merah/simbol melayang.
- `waiting`: pose memohon menunggu persetujuan/input, beda dari idle/review.
- `running`: kerja tugas fokus (mengetik/memindai/berpikir) — **bukan** lari
  kaki, tanpa garis kecepatan/debu.
- `review`: condong/kedip/mata menyipit/kepala miring; tanpa properti baru.

Aturan lain: style preset `auto/pixel/plush/clay/sticker/flat-vector/3d-toy/
painterly/brand-inspired`, siluet utuh terbaca di sel 192×208, identitas
(wajah/proporsi/palet/prop) konsisten semua baris, hanya base yang boleh
prompt-only (strip wajib melampirkan canonical base + layout guide per baris,
margin aman guide 18×16 px), maks 2 worker generasi bersamaan, model worker
disarankan `gpt-5.4-mini` medium [VERIFIED]. Brand-only → discovery worker
dari sumber resmi dulu, handoff ringkas `brand_name/brand_brief/avatar_seed/
avoid/brand_sources`, jangan salin logo/teks terbaca [VERIFIED].
Repair = scope terkecil (frame → baris → atlas); `stable-slots` hanya koreksi
QA bila ekstraksi menimbulkan popping [VERIFIED]. Manifest `pet.json`:
`{id, displayName, description, spritesheetPath:"spritesheet.webp"}`
[VERIFIED].

## Prompt yang dibagikan (pendek, berkredit)

Prompt state ringkas dibagikan di `prepare_pet_run.py` untuk dipakai ulang
[VERIFIED]. Contoh: idle — "Calm low-distraction resting loop: subtle
breathing, tiny blink, slight head/body bob…" dan running — "Working loop:
focused active-task processing…; not literal foot-running…" (hatch-pet,
openai/skills). Demo menerjemahkan semantiknya ke pose prosedural, bukan
menyalin prompt-nya ke UI.

## Lisensi

**Apache-2.0** (`LICENSE.txt` di folder skill) [VERIFIED]. Pet hasil demo
adalah karakter orisinal katalog ini; bukan aset/merek Codex. Atribusi +
tautan di kaki demo.

## Deviasi demo dari 1:1 + alasan

1. **Visual prosedural canvas** (kucing oranye bertunas daun, gaya stiker —
   salah satu style preset sah) menggantikan generasi $imagegen per strip:
   tugas melarang API berbayar dan skill sendiri melarang strip gambar-lokal
   sebagai pengganti produksi — demo ini karenanya demonstrasi kontrak,
   bukan pet produksi hasil pipeline resmi. Dicatat eksplisit di demo.
2. Pipeline Python (ekstrak/validasi/contact sheet/GIF) diganti padanan
   browser: atlas digambar langsung per sel, validasi ditampilkan sebagai
   checklist, unduhan `spritesheet.png` 1536×1872 transparan + `pet.json`
   nyata. Format kontrak aslinya WebP; PNG diterima kontrak ("PNG or WebP").
3. `running-left` dicerminkan per-frame saat render (flip sama untuk frame
   berindeks sama) — setara semantik derive script.
4. Tanpa brand discovery, layout guide, chroma key, worker, dan repair flow
   (tidak relevan tanpa generasi); didokumentasikan di dossier + SKILL.md.
5. Label baris di luar atlas (HTML), bukan di dalam sel — sesuai kontrak.
   Teks antarmuka Bahasa Indonesia + atribusi/deviasi.

## Yang tidak terverifikasi

- Isi skrip selain 220 baris pertama prepare_pet_run.py (ambang validasi
  inspect/validate tidak dikutip).
- Perilaku pemutar pet di aplikasi Codex live selain kontrak CSS background
  position yang dinyatakan codex-pet-contract.md.
- Kualitas hasil $imagegen untuk strip (tidak dijalankan).

## Video contoh

`demos/hatch-pet-skill/example.mp4` — 6,0 dtk, H.264 960×540@30, 180 frame,
151.533 byte. Metode: tangkap frame demo lokal via Chromium headless-shell
(cache Playwright) + CDP sederhana — state dilangkahkan deterministik memakai
tabel durasi per frame `ROWS` milik demo sendiri, empat state berurutan
masing-masing 1,5 dtk: `running-right` → `jumping` → `waving` → `review`;
viewport 1200×675 diskala FFmpeg (libx264, CRF 23, yuv420p, faststart) ke
960×540. Tanpa audio. Diverifikasi ffprobe + ekstrak frame tengah tidak kosong.
