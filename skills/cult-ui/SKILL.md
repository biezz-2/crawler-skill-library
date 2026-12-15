---
name: cult-ui
description: Registry komponen shadcn/ui niche beranimasi (MIT) oleh Jordan Gilliam/Nolly Studio — Texture Button, Shift Card, Dynamic Island, kit Halo, Dock, mockup perangkat; install via shadcn CLI namespace @cult-ui.
---

# Cult UI

## Kapan dipakai

Saat komponen dasar shadcn terasa terlalu netral dan butuh karakter taktil:
tombol bertekstur neumorphic, kartu hover-reveal, pill morphing ala Dynamic
Island, kontrol frosted gradient-rim (Halo), dock membesar, mockup
perangkat, ilustrasi SVG. Bukan untuk primitif form dasar — itu wilayah
shadcn/ui. [VERIFIED karakter dari cult-ui.com + llms.txt, 2026-12-15]

## Prasyarat

- Proyek React (Next.js/Vite/React Router/Astro/TanStack) + Tailwind CSS v4
  yang sudah `npx shadcn@latest init` (ada `components.json`, helper `cn`,
  token tema shadcn). Tanpa itu komponen tidak mewarisi warna/radius/dark
  mode proyekmu.

## Workflow

```bash
npx shadcn@latest add @cult-ui/texture-button
npx shadcn@latest add @cult-ui/shift-card
npx shadcn@latest add @cult-ui/dynamic-island
# CLI lama/MCP: daftarkan di components.json
# "registries": { "@cult-ui": "https://www.cult-ui.com/r/{name}.json" }
# atau langsung: npx shadcn@latest add https://www.cult-ui.com/r/shift-card.json
```

1. Pilih per tugas produk di sidebar docs (Buttons, Cards, Feedback &
   Status, Form Controls/Halo, Media & Mockups, Backgrounds & Effects,
   Typography), bukan asal efek.
2. Baca halaman komponen: peer dependency (biasanya `motion`, kadang
   Base UI/Radix Slot, cobe, Embla) tertera di sana; CLI memasangnya.
3. Pasang satu komponen, ganti konten contoh dengan data nyata, cek ia
   membaca token proyek (`bg-card`, `text-muted-foreground`, `ring-ring`).
4. Hormati `prefers-reduced-motion` dan fokus keyboard — Shift Card resmi
   merespons hover *dan* fokus; tiru itu.
5. Catat nama komponen + tanggal ambil (kode salinan milikmu, tidak
   ter-update otomatis).

## Parameter khas (docs resmi)

- **Shift Card**: `w-[280px] md:w-[300px] min-h-[300px] rounded-xl p-3`,
  shadow inset berlapis, hover `scale 1.02`, panel bawah `height 38→194`
  `duration .3 delay .1 ease circIn`; props `topContent/topAnimateContent/
  middleContent/bottomContent`.
- **Texture Button**: dua lapis gradien `p-[1px]`; varian
  primary/accent(indigo)/destructive(red)/secondary/minimal/icon; sm
  radius 6/4px text-xs, default 12/10px px-4 py-2 text-sm, lg text-base,
  icon rounded-full; transisi 300ms ease-in-out; `asChild` Radix Slot.
- **Dynamic Island**: Provider/Island/Container/Title/Description +
  `useDynamicIslandSize()` (`setSize`, `scheduleAnimation` delay ms,
  `state.isAnimating`); preset default/compact/compactLong/compactMedium/
  large/long/medium/tall/ultra/massive/minimalLeading/minimalTrailing/
  reset/empty (14 preset docs).
  Satu preset = satu tugas (status/CTA/detail/konfirmasi).
- **Halo kit**: gradient rim + frosted fill di atas Base UI (button, input,
  switch spring, segmented, tabs, toast Sonner).
- **Dock**: ikon magnify di bawah kursor, spring Motion.

## Output

Komponen .tsx milik proyek, beranimasi Motion, mengikuti token shadcn.

## QA/verifikasi

- Bandingkan pratinjau docs: hover, fokus, tap, dark mode.
- Bundle: shader/mockup/ilustrasi berat jangan di jalur kritis.
- Reduced-motion, kontras di atas gradien, target sentuh.
- Aset contoh situs (gambar/logo) tidak ikut terbit.

## Jebakan umum

- AI SDK Agents (blok full-stack berbayar) produk terpisah dari registry
  MIT — jangan salin bloknya seolah gratis.
- Menumpuk efek niche = halaman pamer efek; 1–2 aksen per halaman.
- Komponen "use client" + Motion bukan Server Component murni.

## Sumber + lisensi

- https://www.cult-ui.com/ · https://www.cult-ui.com/llms.txt
- Repo https://github.com/nolly-studio/cult-ui — **MIT** [VERIFIED
  2026-12-15], bebas personal/komersial, atribusi tidak wajib (tetap
  cantumkan Jordan Gilliam / Nolly Studio).
- Dossier: `research/cult-ui.md`.

## Checklist rilis

- [ ] shadcn init + token terverifikasi di proyek.
- [ ] Peer dependency tercatat; hover/fokus/tap/dark/reduced-motion diuji.
- [ ] Konten contoh diganti data nyata, aset contoh dibuang.
