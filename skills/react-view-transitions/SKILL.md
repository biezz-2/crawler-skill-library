---
name: react-view-transitions
description: Panduan animasi native-feeling dengan View Transition API React: komponen <ViewTransition>, addTransitionType, dan pseudo-element CSS, untuk transisi halaman, shared element, enter/exit, reorder list, dan navigasi direksional di Next.js.
---

# React View Transitions

Panduan animasi native-feeling dengan View Transition API React: komponen <ViewTransition>, addTransitionType, dan pseudo-element CSS, untuk transisi halaman, shared element, enter/exit, reorder list, dan navigasi direksional di Next.js.

Ringkasan orisinal berbahasa Indonesia dari skill `react-view-transitions` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/react-view-transitions.md`. Demo: `demos/react-view-transitions/index.html`.

## Alur kerja

1. Putuskan kapan animasi memang membantu — tiap transisi harus menyampaikan relasi spasial/kelanjutan
2. Terapkan semua pola yang cocok, urut prioritas: shared element (`name`) → Suspense reveal → identitas daftar (key per item) → enter/exit → route change
3. Bungkus elemen dengan <ViewTransition> sebelum node DOM apa pun (dibungkus <div> mematikan enter/exit)
4. Picu lewat startTransition/useDeferredValue/Suspense — setState biasa tidak menganimasikan
5. Gayakan dengan kelas dan pseudo-element CSS; pakai default="none" secara liberal; cek fallback

## Parameter resep

- `--duration-exit: 150ms`, `--duration-enter: 210ms`, `--duration-move: 400ms`
- Slide direksional offset 60px (hanya navigasi hierarkis/sekuens, bukan tab lateral); type `nav-forward`/`nav-back` via addTransitionType
- Kelas `morph`: via-blur 3px di 30%; teks bersama pakai `text-morph` agar tidak ter-scale raster
- Nama unik global, pola `photo-${id}`; `share` mengalahkan enter/exit
- Timing: toggle 100–200ms, route 150–250ms, Suspense reveal 200–400ms, morph 300–500ms
- Dukungan: Chromium 111+, Firefox 144+, Safari 18.2+; Next.js tidak perlu react@canary, di luar Next.js wajib canary
- Reduced motion: nolkan durasi/delay semua pseudo-element view-transition

## Masukan

- Aplikasi React/Next.js

## Keluaran

- Transisi native tanpa library animasi

## Contoh pakai

Kartu produk membesar jadi halaman detail sebagai shared element transition.

## Bahan / alat

- references: css-recipes, implementation, nextjs, patterns
- metadata author vercel v1.0.0

## Jebakan umum

- Penempatan komponen yang salah memutus transisi
- Mengganimasikan semua hal sampai membingungkan
- Lupa tipe transisi untuk arah navigasi

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/react-view-transitions
- Lisensi: MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.
- Deviasi demo perpustakaan: demo menjalankan `document.startViewTransition` nyata (mesin yang sama di balik komponen React) untuk empat pola prioritas dengan parameter resep persis; lapisan pemicu React/Next.js ditampilkan sebagai cuplikan, bukan dijalankan. Bukti: docs/screenshots/motion-gelombang4/react-view-transitions/BANDING.md.
