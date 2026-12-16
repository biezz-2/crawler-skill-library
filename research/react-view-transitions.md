# Dossier: react-view-transitions

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/react-view-transitions — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/react-view-transitions/SKILL.md`
  (1563 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): React View Transitions; When to Animate; Availability; Implementation Workflow; Core Concepts; Styling with View Transition Classes; Transition Types; Shared Element Transitions; Common Patterns; How Multiple VTs Interact; Next.js Integration; Accessibility; Reference Files; Full Compiled Document.
- Berkas di folder sumber (8): `AGENTS.md`, `README.md`, `SKILL.md`, `metadata.json`, `references/css-recipes.md`, `references/implementation.md`, `references/nextjs.md`, `references/patterns.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| references: css-recipes, implementation, nextjs, patterns | bahan/alat skill | inventaris clone [VERIFIED] |
| metadata author vercel v1.0.0 | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Panduan animasi native-feeling dengan View Transition API React: komponen <ViewTransition>, addTransitionType, dan pseudo-element CSS, untuk transisi halaman, shared element, enter/exit, reorder list, dan navigasi direksional di Next.js. [VERIFIED frontmatter: author vercel, license MIT]

Alur inti: Putuskan kapan animasi memang membantu → Bungkus elemen dengan <ViewTransition> → Picu lewat startTransition/Suspense → Gayakan dengan kelas dan pseudo-element CSS → Pakai default="none" secara liberal; cek fallback.

## Lisensi + atribusi

MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.

Atribusi: skill `react-view-transitions` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/react-view-transitions/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Deklarasikan apa, picu kapan, atur bagaimana" — <ViewTransition> · addTransitionType · CSS pseudo. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/react-view-transitions/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo memetakan konsepnya; transisi sungguhan butuh aplikasi React.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.

## Gelombang 4 (2026-12-16) — demo hidup View Transitions nyata

Sumber ditarik ulang via raw.githubusercontent.com branch main (HEAD repo `328d3d9`):
SKILL.md (12.504 byte), metadata.json, references/css-recipes.md, references/patterns.md,
references/implementation.md, references/nextjs.md. Lisensi MIT eksplisit di frontmatter,
author vercel, nama skill sumber `vercel-react-view-transitions` v1.0.0 [VERIFIED].

Parameter resep yang kini dijalankan demo (bukan sekadar disebut):
`--duration-exit:150ms`, `--duration-enter:210ms`, `--duration-move:400ms`, offset slide
direksional 60px, blur fade/via-blur 3px (via-blur di 30%), timing interaksi morph
300–500ms, dukungan Chromium 111+ / Firefox 144+ / Safari 18.2+.

Demo dibangun ulang total (`demos/react-view-transitions/index.html`, satu berkas mandiri):
empat pola prioritas sumber dijalankan dengan `document.startViewTransition` nyata —
(1) shared element galeri→detail (`name item-${id}` kelas `morph`, judul `title-${id}`
kelas `text-morph`), (2) reorder daftar per-item, (3) enter/exit panel + Suspense
skeleton→konten, (4) sekuens direksional dengan transition type `nav-forward`/`nav-back`
(`:active-view-transition-type`). Kontrol: slider durasi morph, easing, kelas share
dengan/tanpa via-blur, simulasi reduced-motion; log `ready`/`finished` tiap transisi.
Fallback jujur: tanpa API, DOM berubah seketika dan dilabeli di lencana + log.

Verifikasi: Chromium headless shell 160 via CDP — klik kartu menghasilkan morph nyata
(frame tengah + detail), kembali ke galeri, reorder, reveal, dan nav-forward tercatat di
log (`selesai dalam 962ms` pada durasi uji 900ms). Bukti banding:
`docs/screenshots/motion-gelombang4/react-view-transitions/` + `BANDING.md`.

Deviasi tersisa: pemicu memakai API browser langsung, bukan komponen React
`<ViewTransition>`/`startTransition`/`addTransitionType` (padanannya ditampilkan sebagai
cuplikan); integrasi Next.js dan pola useDeferredValue/useOptimistic/events tidak
dijalankan. Vonis lama "demo memetakan konsep; transisi sungguhan butuh React" gugur —
mesin transisinya sama, yang diganti hanya lapisan pemicu React-nya.
