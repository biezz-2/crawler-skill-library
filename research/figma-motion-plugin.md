# Dossier: figma-motion-plugin

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(alur skill direplikasi persis sebagai simulasi interaktif; tanpa koneksi
Figma MCP sungguhan, nilai animasi contoh dibuat untuk demonstrasi merge —
bukan data dari file Figma nyata).

## Sumber yang benar-benar dibuka

- https://github.com/openai/plugins/tree/main/plugins/figma — dibuka
  2026-12-15: README plugin (daftar skill di README tertinggal dari isi repo:
  README menyebut figma-implement-design dkk., sedangkan tree aktual memuat
  figma-implement-motion + figma-use-motion), struktur
  `.codex-plugin/plugin.json`, `.app.json`, `skills/`, `commands/`, `hooks.json`,
  `ui/`; catatan lisensi Figma Developer Terms [VERIFIED].
- Clone dangkal `openai/plugins` ke /tmp 2026-12-15 (HEAD `89a096c`,
  2026-12-14): daftar berkas `plugins/figma/` terbaca — 11 skill termasuk
  `figma-implement-motion` (SKILL.md + 6 references) dan `figma-use-motion`
  (SKILL.md + motion-easing.md + motion-patterns.md) [VERIFIED]. Isi berkas
  clone tidak dijalankan; teks SKILL.md dibaca lewat pratinjau publik di bawah
  karena folder /tmp tertimpa agen paralel.
- https://www.agskills.dev/openai/plugins/figma-implement-motion — pratinjau
  read-only SKILL.md figma-implement-motion dari openai/plugins, dibaca penuh
  2026-12-15 (372 baris) [VERIFIED sebagai cermin teks repo; [LIKELY] identik
  byte-per-byte dengan HEAD, tidak dibandingkan hash].
- Pencarian web `figma-use-motion` 2026-12-15: ringkasan SKILL.md-nya
  (flag metronome, API surface, enum easing publik) [VERIFIED dari cuplikan
  pratinjau skill yang sama].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Plugin Figma (`.app.json` app-backed) | Menghubungkan skill ke integrasi Figma terhubung | README plugin [VERIFIED] |
| Figma MCP server | Tool `get_design_context`, `get_motion_context`, `use_figma` | SKILL.md [VERIFIED] |
| Skill `figma-implement-motion` | Terjemahkan animasi Figma → kode produksi (motion.dev/CSS/framework) | SKILL.md [VERIFIED] |
| Skill `figma-use-motion` + `figma-use` | Edit keyframe di dalam Figma via `use_figma` | Cuplikan SKILL.md [VERIFIED] |
| motion.dev (`motion/react`) | Target default React; snippet dikembalikan tool langsung | SKILL.md [VERIFIED] |
| CSS `@keyframes` | Target vanilla/non-React; juga format untuk SwiftUI/iOS | SKILL.md [VERIFIED] |
| 6 references implement-motion | examples-and-anti-examples, gotchas, svg-and-path-motion, framework-recommendations, unsupported-and-fallbacks, motion-lint-rules | Daftar berkas clone + SKILL.md [VERIFIED nama/peran; isi tidak dibaca penuh] |

Bukan produk mandiri bernama "Figma Motion" [VERIFIED]: entri ini adalah
plugin Figma resmi + dua skill motion di dalamnya.

## Parameter / aturan terukur dari SKILL.md

- URL: `https://figma.com/design/:fileKey/:fileName?node-id=1-2` → parse
  `fileKey` + `nodeId` (mis. `42-15`) [VERIFIED].
- `get_motion_context(recursive: true)` dibatasi **500 node** [VERIFIED].
- Respons per node: `codeSnippets` (CSS + motion.dev, pakai langsung, jangan
  regenerasi), `keyframeBindings` (fallback hanya bila kedua snippet hilang),
  `motionSummary` (hanya bila tanpa snippet), `fallbackNodeId` (id komponen
  backing, mis. exact `I4005:6111;30:8005` → fallback `4002:3957`)
  [VERIFIED].
- `timelineCohorts` top-level: `{rootNodeId, durationMs, loopMode:
  'once'|'loop'|'boomerang', memberNodeIds[]}`; satu lifecycle bersama,
  `durationMs/1000` untuk detik [VERIFIED].
- Marker penempatan di design context: `data-node-id`, `data-motion-keys`,
  `data-motion-wrapper-for`, `data-motion-transform-template` (node split
  wrapper > static-transform > inner; track transform di wrapper, sisanya di
  inner; offset = absolut − base statis, contoh rotate `[45,125,125]` di atas
  `rotate-45` → animasikan `[0,80,80]`) [VERIFIED].
- Exact id menang atas fallbackNodeId; fallback hanya setelah exact gagal,
  kalau tidak semua instance komponen ikut beranimasi [VERIFIED].
- `display: contents` dipertahankan untuk grup statis; grup beranimasi diganti
  wrapper berposisi nyata [VERIFIED].
- Path-level SVG: inline SVG, animasikan `<path>` asli (`motion.path`,
  `pathLength="1"`), bukan `<img>` [VERIFIED].
- 7 aturan kritis: hormati nilai snippet (timing/easing/keyframe/
  transformOrigin per elemen), ikuti stack motion pengguna, hormati
  `prefers-reduced-motion`, validasi satu animasi end-to-end sebelum batch,
  jangan mengarang motion, jangan unduh aset hanya untuk dibaca, faktorkan
  motion berulang (variants/komponen reusable, bukan copy-paste 15×)
  [VERIFIED].
- figma-use-motion: API digerbangi flag `metronome`; permukaan API
  `node.manualKeyframeTracks`, `applyManualKeyframeTrack(field, track)`,
  `removeManualKeyframeTrack(field)`, `node.animationStyles`,
  `node.animations` (read-only), `node.timelines` /
  `setTimelineDuration(id, seconds)`; easing publik
  `{type:'EASE_OUT', easingFunctionCubicBezier?, easingFunctionSpring?}`,
  enum `EASE_IN_AND_OUT`/`EASE_IN_AND_OUT_BACK` (alias `EASE_IN_OUT` invalid),
  field transform publik `TRANSLATION_X/Y`, `ROTATION`, `SCALE_X/Y/XY`
  (bukan nama internal `MOTION_*`/`OUT_CUBIC`); `get_screenshot` hanya
  menunjukkan resting state, cek motion via `export_video` (lambat, ~10 dtk–
  menit) [VERIFIED dari cuplikan].

## Prompt/aturan yang dibagikan (pendek, berkredit)

Tidak ada prompt AI untuk dipakai ulang; yang dibagikan adalah aturan skill.
Dua yang paling menentukan, diparafrasekan: (1) "get_motion_context adalah
sumber kebenaran animasi; get_design_context adalah struktur — keduanya
dihubungkan node id" dan (2) "pakai nilai snippet apa adanya, jangan
regenerasi dari keyframeBindings" — figma-implement-motion, openai/plugins
[VERIFIED]. Perintah instalasi skill yang dibagikan pratinjau:
`npx skills add openai/plugins --skill figma-implement-motion` [VERIFIED].

## Lisensi

Penggunaan skill + berkas Figma diatur **Figma Developer Terms** (LICENSE.txt
plugin), bukan open source bebas; status beta, bisa diubah/dihentikan
[VERIFIED README + katalog]. Demo/dossier ini tidak menyalin aset Figma,
logo, atau teks skill verbatim panjang; atribusi + tautan di kaki demo.

## Deviasi demo dari 1:1 + alasan

1. **Tanpa Figma MCP sungguhan**: pipeline disimulasikan pada contoh desain
   buatan sendiri ("Kartu Harga — Kopi Tubruk", node 42-15…42-19, cohort
   1400 ms) karena tidak ada file Figma + koneksi MCP dalam cakupan tugas.
   Langkah, urutan tool, bentuk data (snippet, fallbackNodeId, cohort,
   loopMode), dan aturan merge mengikuti SKILL.md persis.
2. Nilai animasi contoh (delay/durasi/easing per node) adalah data demonstrasi
   [GUESS sebagai contoh], bukan keluaran get_motion_context nyata.
3. Render hasil merge memakai Web Animations API di satu berkas HTML, bukan
   React + motion.dev; kode motion.dev/CSS yang ditampilkan adalah teks hasil
   merge sebagaimana skill menghasilkannya.
4. Cabang figma-use-motion hanya diringkas sebagai peringatan flag metronome;
   tidak ada edit file Figma yang didemokan.
5. Teks antarmuka Bahasa Indonesia + baris atribusi/deviasi (sumber Inggris).

## Yang tidak terverifikasi

- Isi penuh 6 references implement-motion + 2 references use-motion (nama dan
  peran terverifikasi; detail gotcha/lint tidak dikutip dari sini).
- Apakah pratinjau agskills.dev identik byte-per-byte dengan HEAD repo.
- Ketersediaan umum flag metronome / get_motion_context di akun Figma biasa
  (beta; tidak diuji live).
- Versi paket `motion` yang diasumsikan snippet saat ini.

## Pembangunan ulang demo 2026-12-16 (anti AI slop)

Demo lama memakai placeholder gradien berlabel "foto-produk.jpg" dan teks kode
statis. Diganti: ilustrasi cangkir SVG orisinal (uap = `<path>` asli
`pathLength="1"` dianimasikan stroke-dashoffset, sesuai aturan path-level SVG
SKILL.md), editor kurva cubic-bezier dengan handle bisa diseret yang mengubah
animasi WAAPI dan kode motion.dev/CSS yang digenerate dari nilai live yang
sama, playhead + berlian keyframe bisa diklik untuk scrub cohort 1400 ms,
node split badge (rotasi statis wrapper vs track inner), dan node mask
42-20 sebagai `TODO motion unsupported`. Bukti gerak:
`docs/screenshots/motion-gelombang1/figma-motion-plugin/t{0,350,700,1050,1400}.png`
(t=0 kartu kosong, t=700 badge mid-pop + playhead di tengah, t=1400 resting)
dan `demos/figma-motion-plugin/example.mp4` (1280×960, 35 frame @20fps,
1,75 dtk, dirender dari frame scrub nyata demo, bukan rekaman Figma).
Deviasi tetap sama seperti di atas: tanpa MCP/file Figma sungguhan, nilai
animasi contoh buatan, permukaan editor adalah rekreasi workflow orisinal
tanpa logo/aset Figma; fidelitas tidak naik dari "1:1 dengan deviasi tercatat".
