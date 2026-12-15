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

1. Putuskan kapan animasi memang membantu
2. Bungkus elemen dengan <ViewTransition>
3. Picu lewat startTransition/Suspense
4. Gayakan dengan kelas dan pseudo-element CSS
5. Pakai default="none" secara liberal; cek fallback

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
- Deviasi demo perpustakaan: Demo memetakan konsepnya; transisi sungguhan butuh aplikasi React.
