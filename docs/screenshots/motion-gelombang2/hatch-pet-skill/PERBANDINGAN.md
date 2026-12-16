# Bukti banding motion gelombang 2 — hatch-pet-skill (2026-12-16)

## Sumber yang benar-benar dipakai

- `research/hatch-pet-skill.md` + `skills/hatch-pet-skill/SKILL.md` (deep dive 2026-12-15).
- Verifikasi ulang hari ini: clone dangkal sparse `openai/skills` HEAD
  `49f948faa9258a0c61caceaf225e179651397431` (2026-06-23, sama dengan riset lama),
  dibaca `references/animation-rows.md` + `references/codex-pet-contract.md` penuh,
  `references/qa-rubric.md` penuh, grep `SKILL.md` (style preset, pet-safe, efek lepas),
  `LICENSE.txt` Apache-2.0 [VERIFIED]. Tidak ada aset pihak ketiga disalin;
  karakter Tunas orisinal katalog ini.
- Kontrak terverifikasi: atlas PNG/WebP 1536×1872, grid 8×9, sel 192×208,
  sel tak terpakai transparan penuh, tanpa label/gutter/border/grid/bayangan luar sel;
  **webview Codex menganimasikan via CSS background positions** dari baris/kolom tetap;
  paket `pets/<nama>/pet.json` + `spritesheet.webp`,
  manifest `{id, displayName, description, spritesheetPath}`.
- Tabel durasi per frame persis animation-rows.md: idle 280,110,110,140,140,320;
  running-right/left 120×7+220; waving 140×3+280; jumping 140×4+280;
  failed 140×7+240; waiting 150×5+260; running 120×5+220; review 150×5+280.

## Vonis demo lama: kontrak benar, pet-nya slop prosedural

`sebelum-desktop.png`: geometri/timing memang persis, tetapi (1) preview besar
digambar ulang canvas terpisah, bukan sprite dari atlas — padahal cara putar
CSS background-position adalah inti kontrak webview; (2) pose antar-state nyaris
satu gambar yang dimiringkan/digeser (waiting/running/review tak terbaca beda),
persis yang ditolak qa-rubric asli: *"Contact sheets must not be accepted if every
used frame is just the reference image with small geometric transforms"*;
(3) label baris wrap jelek ("1 · running-right" patah, "ms/loop" turun),
papan catur gelap mendominasi, screenshot terpotong di bawah.
Fidelitas lama "1:1 dengan deviasi tercatat" hanya benar untuk tabelnya.

## Demo baru

| Aspek | Kontrak/skill asli | Demo lama | Demo gelombang 2 |
|---|---|---|---|
| Cara putar | CSS background-position dari atlas tetap | canvas digambar ulang per frame | pose digambar sekali ke atlas 1536×1872, panggung = div sprite `background-position` per sel |
| Pose | varian animasi tergambar, bukan salinan; state terbaca di ukuran pet | satu pose + transform kecil | 57 keyframe pose tangan: gait kaki/arm berlawanan, jumping jongkok–puncak–settle, failed merosot+telinga jatuh+air mata menempel, waiting cakar memohon, running mengetik+memindai, review cakar di dagu |
| Validasi | validate_atlas + QA visual, alpha sel kosong, frame unik | hitung alpha tersampel | dihitung live dari atlas yang sama: 57/57 sel terpakai non-kosong, 15/15 kosong alpha maks 0, **57/57 frame berbeda piksel** (hash resolusi penuh; awalnya 55–56, dua frame failed kembar ditemukan & diperbaiki) |
| Interaksi | pet di aplikasi Codex; running-* lokomosi direksional | klik tombol state saja | seret pet ↔ memilih running-right/left sesuai arah, lepas → idle, klik → jumping, klik sel atlas melompat ke frame, jeda/langkah frame, timeline durasi proporsional per frame |
| Paket | pet.json + spritesheet.webp | unduh webp/png + pet.json | sama, manifest ditampilkan dengan path `pets/tunas/pet.json` |

## Verifikasi gerak/frame [VERIFIED, Chromium headless CDP lokal]

- `window.__validation = {isi:57, kosong:15, unik:57}`; meta terbaca
  "state running-right frame 3/8 tahan 120 ms loop 1060 ms".
- Overflow horizontal nol: desktop 1440 (`1425==1425`) dan mobile 390
  (`390==390`); screenshot `sesudah-desktop-1440x1000.png`,
  `sesudah-mobile-390x844.png` dilihat sebagai gambar. Cacat yang ditemukan &
  diperbaiki sebelum final: label baris terpotong elipsis, lengan tanpa outline
  membuat cakar terlihat melayang, hint mobile wrap, frame failed 6/7 kembar.
- Reduced-motion (emulasi CDP): diam di idle frame 1/6, catatan tampil,
  meta tidak berubah setelah 1,5 dtk; tombol manual tetap jalan.
- `demos/hatch-pet-skill/example.mp4`: 960×540, 30 fps, 217 frame, 7,233 dtk,
  H.264, 208.806 byte, sha256 `1443861d…` (ffprobe). Frame di-step deterministik
  memakai durasi asli tiap state: running-right 2 loop → jumping 2 loop →
  waving 2 loop → waiting 1 loop → review 1 loop. Contact sheet:
  `sesudah-contact-sheet-mp4.jpg` (pose + bingkai sel bergerak per segmen).
- `demos/hatch-pet-skill/screenshot.png` baru 1440×1000 (339.679 byte,
  sha256 `911891ea…`); `index.html` sha256 `8acdef22…`.

## Deviasi jujur

1. Visual tetap prosedural lokal (pose keyframe canvas gaya stiker, salah satu
   style preset sah), bukan generasi `$imagegen` per strip + skrip Python
   deterministik. Skill asli melarang strip gambar-lokal sebagai pengganti
   produksi, jadi demo ini demonstrasi kontrak + cara putar, bukan pet produksi
   hasil pipeline resmi. Dicatat eksplisit di demo.
2. Tanpa brand discovery, layout guide, chroma key, worker ringan, repair flow
   (tidak relevan tanpa generasi); empat langkah checklist + urutan pipeline
   ditampilkan sebagai padanan dokumentasi.
3. Seret/klik pet adalah interaksi demo untuk menguji arah lokomosi, bukan klaim
   perilaku persis aplikasi Codex live (tidak diverifikasi; kontrak hanya
   menyatakan CSS background positions).
4. Unduhan atlas WebP bila browser mendukung, fallback PNG (keduanya diterima
   kontrak "PNG or WebP").

## Usulan field katalog (belum diterapkan — katalog tidak diedit)

- `materials`: ["Skill hatch-pet Apache-2.0 (openai/skills HEAD 49f948f)",
  "Atlas 1536x1872, grid 8x9, sel 192x208, durasi per frame animation-rows.md",
  "Putar sprite CSS background-position persis kontrak webview Codex",
  "Pose keyframe prosedural orisinal (deviasi dari $imagegen)"]
- `description_id`: "Skill untuk membuat, memperbaiki, memvalidasi, dan mengemas
  pet animasi kompatibel Codex berupa atlas spritesheet 8x9 (1536x1872, sel
  192x208) dengan sel tak terpakai transparan dan durasi per frame tetap per
  state [VERIFIED]. Generasi visual didelegasikan ke $imagegen, geometri/QA/
  packaging oleh skrip deterministik; webview Codex memutarnya via CSS
  background-position. Demo memutar sprite nyata dari atlas dengan pose
  prosedural sebagai deviasi tercatat."
- `outputs`: ["Atlas spritesheet 8x9 transparan 1536x1872 (WebP/PNG)",
  "pet.json (manifest pets/<nama>/)",
  "Contact sheet + preview gerak QA per state"]
- `example_video`: "demos/hatch-pet-skill/example.mp4" (tetap; berkas baru
  960x540@30, 7,233 dtk, sha256 1443861d…)
- `fidelity`: tetap "1:1 dengan deviasi tercatat" — geometri, timing, dan cara
  putar sprite 1:1 kontrak; visual prosedural menggantikan $imagegen.
