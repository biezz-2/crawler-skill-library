# Banding gelombang 4 — react-view-transitions

Tanggal: 2026-12-16. Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/react-view-transitions
(raw SKILL.md + references/css-recipes.md + references/patterns.md + metadata.json ditarik via
raw.githubusercontent.com branch main; HEAD repo saat ditarik `328d3d9`). Skill
`vercel-react-view-transitions` v1.0.0, author vercel, lisensi MIT (frontmatter) [VERIFIED].

## Sebelum vs sesudah

| Aspek | Sebelum (`sebelum.png`) | Sesudah (`sesudah-desktop.png`) |
|---|---|---|
| Bentuk | Dashboard templat: daftar 5 langkah, tombol "Putar urutan" menyorot baris | Galeri hidup 6 kartu yang benar-benar morph ke detail |
| Mesin transisi | Tidak ada; hanya class toggle + transisi CSS biasa | `document.startViewTransition` nyata (mesin yang sama di balik `<ViewTransition>` React) |
| Pola sumber | Disebut sebagai teks | Dijalankan: shared element, reorder, enter/exit + Suspense reveal, navigasi direksional |
| Parameter resep | Tidak ada | exit 150ms, enter 210ms, move 400ms (slider 100–900), slide 60px, blur 3px, via-blur 30% |
| Nama/kelas | Tidak ada | `item-${id}` + `title-${id}`, kelas `morph`/`text-morph`, type `nav-forward`/`nav-back`, `persistent-nav` |
| Fallback | Klaim teks | Deteksi API live + lencana status; tanpa API DOM berubah seketika dan tercatat di log |
| Bukti gerak | Tidak ada | Frame tengah morph/reorder/nav + log `ready`/`finished` dari uji CDP |

## Bukti uji (Chromium headless shell 160, CDP, 2026-12-16)

- `typeof document.startViewTransition === "function"`; lencana dukungan hijau.
- Klik kartu "Arus Biru Dalam" (durasi dinaikkan ke 900ms agar frame tengah tertangkap):
  `sesudah-morph-tengah.png` menunjukkan hero di tengah perjalanan dengan blur via-blur dan
  judul ikut morph; `sesudah-detail.png` keadaan akhir; tombol kembali memulihkan galeri.
- Reorder acak, skeleton→konten, dan sekuens `nav-forward` dijalankan; log mencatat
  `snapshot lama→baru siap · type nav-forward · move 900ms` lalu `selesai dalam 962ms`.
- Mobile 390×844 (`sesudah-mobile-390x844.png`): lencana dukungan sempat terpotong, diperbaiki,
  tidak ada overflow horizontal sesudahnya.

## Deviasi yang tersisa (jujur)

1. Demo memakai API browser langsung, bukan komponen React `<ViewTransition>` +
   `startTransition`/`addTransitionType` — padanan React-nya ditampilkan sebagai cuplikan per pola.
   Mesin, pseudo-element, nama, type, dan angka resep sama; yang berbeda hanya lapisan pemicu.
2. Next.js (`experimental.viewTransition`, `transitionTypes` di `next/link`) dan pola
   `useDeferredValue`/`useOptimistic`/events API tidak dijalankan; diringkas di SKILL/research.
3. `view-transition-class` (kelas `morph`/`text-morph`) butuh Chromium 125+; browser lebih tua
   tetap morph dengan gaya bawaan. Type pada `startViewTransition({types})` juga Chromium;
   di browser lain transisi berjalan tanpa slide direksional (try/catch ke bentuk fungsi).
4. Teks sumber tidak disalin verbatim panjang meski MIT; UI dan penjelasan ditulis ulang
   berbahasa Indonesia, parameter faktual dipertahankan persis.

## Berkas

- `sebelum.png` — screenshot demo templat lama.
- `sesudah-desktop.png` — sama dengan `demos/react-view-transitions/screenshot.png` (1200×800).
- `sesudah-morph-tengah.png`, `sesudah-detail.png`, `sesudah-reorder-tengah.png`,
  `sesudah-skeleton.png`, `sesudah-nav-forward-tengah.png` — frame uji interaksi CDP (1200×900).
- `sesudah-mobile-390x844.png` — tampilan mobile.
