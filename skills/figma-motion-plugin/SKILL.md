---
name: figma-motion-plugin
description: Terjemahkan animasi Figma menjadi kode produksi lewat skill figma-implement-motion di plugin Figma resmi openai/plugins — get_design_context untuk struktur, get_motion_context sebagai sumber kebenaran motion, merge per node id. Bukan produk mandiri bernama Figma Motion [VERIFIED].
---

# Figma Motion (plugin Figma di openai/plugins)

Deep dive 2026-12-15: `research/figma-motion-plugin.md`. Demo alur:
`demos/figma-motion-plugin/index.html`.

## Kapan dipakai

- Pengguna minta implementasi animasi dari desain Figma, memberi URL Figma
  yang nodenya beranimasi, atau `get_design_context` mengembalikan data
  motion / menyuruh memanggil `get_motion_context`.
- Deliverable-nya kode motion di repo pengguna (motion.dev, CSS keyframes,
  atau library framework yang sudah dipakai).
- Buat/edit animasi **di dalam** Figma → bukan skill ini: pakai `figma-use`
  + `figma-use-motion` lewat `use_figma` (lihat Jebakan).

## Prasyarat + input

- Figma MCP server terhubung; URL Figma berisi node-id; codebase target.
- Parse URL `https://figma.com/design/:fileKey/:fileName?node-id=1-2` →
  `fileKey` (segmen setelah `/design/`) + `nodeId` (query `node-id`,
  mis. `42-15`).

## Workflow (persis figma-implement-motion)

1. `get_design_context(fileKey, nodeId)` — struktur, aset, styling, marker
   `data-node-id` (+ `data-motion-keys`/`data-motion-wrapper-for`/
   `data-motion-transform-template` pada node split). Pakai ulang bila sudah
   dipanggil untuk node itu.
2. `get_motion_context(fileKey, nodeId, recursive=true)` — inventaris node
   beranimasi + nilai; `recursive` dibatasi 500 node. Respons per node:
   `codeSnippets` (CSS + motion.dev, pakai langsung), `keyframeBindings`
   (fallback hanya bila kedua snippet hilang), `motionSummary` (hanya tanpa
   snippet), `fallbackNodeId`. Top-level `timelineCohorts`
   `{rootNodeId, durationMs, loopMode: once|loop|boomerang, memberNodeIds[]}`
   — gerakkan member dari satu lifecycle bersama.
3. Merge mulai dari `get_motion_context.nodes` (setiap node yang kembali
   beranimasi, termasuk yang tampak plain). Cocokkan exact `nodeId` →
   `data-node-id` dulu; `fallbackNodeId` hanya bila exact gagal (fallback
   adalah id komponen backing yang dipakai bersama semua instance — exact
   menang, kalau tidak semua instance ikut beranimasi). Nama/posisi
   screenshot hanya setelah kedua id gagal.
4. Pasang motion: elemen plain → bungkus/konversi `motion.{tag}` sambil
   mempertahankan teks, anak, class/style, atribut, `data-node-id`.
   Node split: track transform (`x/y/rotate/scaleX/scaleY/skewX`) di wrapper
   luar, sisanya di inner; terapkan ulang `data-motion-transform-template`;
   offset animasi = absolut − base statis (rotate `[45,125,125]` di atas
   `rotate-45` → `[0,80,80]`, jangan dobel). Grup statis `display: contents`
   dipertahankan; grup beranimasi diganti wrapper berposisi nyata.
   Motion path SVG → inline SVG, animasikan `<path>` asli.
   Node tanpa elemen (mis. mask ter-flatten) → komentar
   `// TODO: <nodeId> motion unsupported` + sebut di ringkasan, jangan
   dibuang diam-diam.
5. Format keluaran: snippet motion.dev apa adanya untuk React (import
   `motion/react`) kecuali codebase sudah punya Framer Motion/React Spring/
   GSAP — adaptasikan. CSS keyframes untuk vanilla/non-React (dan format
   yang diterima SwiftUI/iOS). Tanpa snippet → bangun dari
   `keyframeBindings` + `motionSummary` + cohort.
6. Validasi satu animasi end-to-end (build, reload, tonton satu loop penuh)
   sebelum batch ke banyak node.

## Aturan kritis

1. Hormati **nilai** snippet (timing, easing, keyframe, `transformOrigin`
   per elemen — termasuk scaler bersarang), bukan layout-nya; jangan
   regenerasi dari `keyframeBindings` bila snippet ada (kehilangan easing
   bezier kustom/spring/overshoot). Field hilang saat snippet ada ≠ tidak
   ada animasi.
2. Ikuti stack motion pengguna; jangan paksa motion.dev.
3. Hormati `prefers-reduced-motion` (render resting state / durasi ~nol) —
   default aksesibilitas, bukan opt-in.
4. Validasi satu dulu, baru batch.
5. Jangan mengarang motion: node tanpa data dibiarkan statis.
6. Jangan unduh aset hanya untuk dibaca; referensikan URL-nya. Pengecualian:
   path-level SVG wajib di-inline.
7. Faktorkan motion berulang (komponen reusable/`variants`, konstanta
   bernama) — nilai verbatim, kode DRY; snippet sama didedupe tool.

## Contoh panggilan

```text
get_design_context(fileKey=":fileKey", nodeId="42-15")
get_motion_context(fileKey=":fileKey", nodeId="42-15", recursive=true)
# merge tiap node ke elemen ber-data-node-id yang cocok (exact dulu)
```

## Output

- Kode animasi produksi terpasang di node yang cocok + ringkasan node yang
  tidak terdukung (bila ada).

## QA / verifikasi

- Tonton loop penuh pada kecepatan nyata; tiap node muncul pada waktu yang
  dikatakan track-nya. "Render tanpa error" ≠ "render benar".
- Cek pivot rotasi/scale per elemen, konflik transform layout (Tailwind
  `-translate-x-1/2`) vs transform Motion, dan reduced-motion.
- Tandai klaim belum terbukti [LIKELY]/[GUESS], bukan [VERIFIED].

## Jebakan umum

- Lisensi bukan open source bebas: Figma Developer Terms, beta, bisa
  diubah/dihentikan. README plugin tertinggal dari isi repo — percayai tree.
- `get_design_context` saja tidak memuat nilai animasi.
- Edit di dalam Figma (`figma-use-motion`): API digerbangi flag `metronome`;
  error "not a supported API" = berhenti, bukan retry. Easing publik
  `EASE_IN_AND_OUT` (alias `EASE_IN_OUT` invalid), field publik
  `TRANSLATION_X/Y`, `ROTATION`, `SCALE_X/Y/XY` — bukan nama internal
  scenegraph. Screenshot hanya resting state; cek motion via export video.

## Sumber + lisensi

- Sumber tugas: https://t.co/T059mQDvqN
- URL ter-resolve: https://github.com/openai/plugins/tree/main/plugins/figma
  (HTTP 200) [VERIFIED]; SKILL.md dibaca 2026-12-15 (clone dangkal HEAD
  `89a096c` + pratinjau publik teks skill).
- Lisensi: LicenseRef-Figma-Developer-Terms.
- Ringkasan ditulis ulang dengan kata sendiri; atribusi Figma/OpenAI.
