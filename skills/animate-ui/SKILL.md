---
name: animate-ui
description: Animasikan primitif shadcn/ui (Radix/Base UI/React Aria) dengan Animate UI + Motion — tukar import, spring Tabs 300/30 dan Switch 300/25 persis dari docs, lisensi MIT + Commons Clause.
---

# Animate UI

## Kapan dipakai

Saat UI shadcn/ui terasa kaku dan kamu ingin transisi matang tanpa menulis
ulang logika/aksesibilitas: primitif yang sama, API yang sama, gerak ditambah
Motion. Dossier: `research/animate-ui.md`; demo clean-room:
`demos/animate-ui/index.html`.

## Bahan asli

- `@animate-ui/react` (React + TypeScript) membungkus primitif Radix UI,
  Base UI, atau React Aria; animasi oleh `motion`; gaya tetap shadcn/ui +
  Tailwind milikmu [VERIFIED docs/repo 2026-12-15].
- CLI `@animate-ui/cli` menukar import primitif dan membuang kelas animasi
  CSS yang digantikan Motion.

## Instalasi asli

```bash
npm install @animate-ui/react motion
npx shadcn@latest add tabs switch
npx @animate-ui/cli@latest animate tabs switch
# semua komponen terpasang sekaligus:
npx @animate-ui/cli@latest animate all
```

Skill untuk agen AI (homepage resmi, audit 2026-12-15): "Ask for motion in
plain words" — `npx skills add imskyleen/animate-ui` (juga pnpm/yarn/bun);
jalan di Claude Code, Cursor, Codex, dan agen pembaca skill lain. Agen
mencari fondasi tiap komponen, menganimasikannya dengan spring Animate UI,
lalu memeriksa detailnya.

Atau tukar import manual, sisanya tetap:

```tsx
// sebelum: import { Accordion as AccordionPrimitive } from 'radix-ui';
import { Accordion as AccordionPrimitive } from '@animate-ui/react/primitives/radix-ui';
import { Tabs } from '@animate-ui/react/primitives/base-ui/tabs';
```

## Parameter gerak persis dari docs [VERIFIED]

### Tabs
- Indikator meluncur: spring **stiffness 300, damping 30**; retarget tengah
  jalan mempertahankan posisi + kecepatan; indikator meniru kelas tab aktif.
- Warna tab: **200ms ease**. Panel berurutan (mode="wait"): keluar **150ms
  cubic-bezier(0,0,0.58,1)** ke blur 5px + geser 12px; masuk **300ms
  cubic-bezier(0.25,0.1,0.35,1)**; tinggi meluncur **450ms
  cubic-bezier(0.4,0,0.1,1)**.
- Ukuran contoh shadcn/ui: TabsList h-8 p-[3px] rounded-lg bg-muted.
- Tanpa animasi saat load; keyboard panah/Home/End = klik; reduced motion:
  indikator/tinggi melompat, panel fade-blur masuk 200ms tanpa geser.

### Switch
- Thumb spring **stiffness 300, damping 25**; ditekan meregang **16px→19px**
  (+3/16) ke tengah track; berpindah sisi sambil lebar kembali; toggle
  tengah luncuran berbalik tanpa lompatan.
- Track diam, warna berubah seketika (CLI membuang `transition-all`).
- Ukuran default: track 32×18.4px, thumb 16px, tempuh 14px; sm 24×14/12px.
- Reduced motion: thumb melompat tanpa regangan.

Prop `transition`/`exitTransition` bisa menimpa default di atas;
`AnimateUIProvider tempo` menskalakan semuanya.

## Workflow

1. Pastikan proyek shadcn/ui + primitif dasar (Radix/Base UI/React Aria).
2. Pasang paket, tambah komponen shadcn, jalankan CLI animate per komponen.
3. Uji keyboard/fokus/screen reader — aksesibilitas milik primitif dasar,
   jangan dikorbankan; uji reduced-motion dan klik cepat beruntun.
4. Jangan tambahkan lagi transisi CSS pada properti yang digerakkan Motion
   (CLI sudah membuangnya; menambahkannya lagi = gerak ganda).

## Lisensi — baca sebelum menyalin ke mana pun

MIT + **Commons Clause** [VERIFIED]: boleh dipakai di aplikasi/situs/produk
apa pun termasuk komersial; **tidak boleh menjual/mendistribusikan ulang
komponennya sendiri**. Pasang ke proyekmu boleh; menyalin source primitifnya
ke repo/kit publik tidak boleh — demo publik harus clean-room dari parameter
terdokumentasi + atribusi.

## Sumber + atribusi

- https://animate-ui.com/ · https://github.com/imskyleen/animate-ui
- Penulis: Skyleen (imskyleen). Kreditkan saat memakai; tautkan sumbernya.
