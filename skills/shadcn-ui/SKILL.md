---
name: shadcn-ui
description: Fondasi design system React+Tailwind — komponen aksesibel disalin CLI ke proyek (bukan paket), token oklch + radius 0.625rem persis docs, primitif Radix/Base UI, MIT.
---

# shadcn/ui

## Kapan dipakai

Memulai design system React yang kodenya dimiliki dan diubah sendiri:
dialog, tabs, switch, form, toast konsisten + aksesibel, ditimpa identitas
merek lewat token, bukan edit class satu-satu. [VERIFIED ui.shadcn.com,
2026-12-15]

## Prasyarat

React + Tailwind CSS v4. Inisialisasi sekali, lalu tambah seperlunya:

```bash
npx shadcn@latest init
npx shadcn@latest add button dialog tabs switch sonner
# pnpm: pnpm dlx shadcn@latest add dialog
```

`init` menulis `components.json`, helper `cn`, token tema ke CSS global.
`add` menyalin source komponen + dependensi ke proyek.

## Token persis docs theming (neutral default)

- Pasangan semantik surface/`-foreground`: background, card, popover,
  primary, secondary, muted, accent, destructive, border, input, ring,
  chart-1..5, sidebar*. Dark = override token sama di `.dark`.
- Light: `--background: oklch(1 0 0)`, `--foreground: oklch(0.145 0 0)`,
  `--primary: oklch(0.205 0 0)`, `--primary-foreground: oklch(0.985 0 0)`,
  `--muted: oklch(0.97 0 0)`, `--muted-foreground: oklch(0.556 0 0)`,
  `--destructive: oklch(0.577 0.245 27.325)`,
  `--border/--input: oklch(0.922 0 0)`, `--ring: oklch(0.708 0 0)`.
- Dark: background `oklch(0.145 0 0)`, primary `oklch(0.922 0 0)`,
  border `oklch(1 0 0 / 10%)`, input `oklch(1 0 0 / 15%)`.
- `--radius: 0.625rem`; turunan sm *0.6, md *0.8, lg =radius, xl *1.4,
  2xl *1.8, 3xl *2.2, 4xl *2.6.
- Base colors: Neutral, Stone, Zinc, Mauve, Olive, Mist, Taupe; preset
  visual di shadcn/create.
- Typeset: `--typeset-size` (preset docs 15px), `--typeset-leading:
  1.75`, `--typeset-flow: 1.25em`; Geist/Geist Mono.

## Komposisi resmi

- Dialog: `Dialog > DialogTrigger + DialogContent > DialogHeader
  (DialogTitle + DialogDescription) + DialogFooter`;
  `showCloseButton={false}` menyembunyikan tombol tutup.
- Tabs/Switch/Sonner: keyboard/fokus/ARIA dari Radix/Base UI — jangan
  bangun ulang dengan div klik.
- Ukuran pola base-nova [VERIFIED class homepage ui.shadcn.com
  2026-12-16]: Button pill `rounded-4xl` h-[35px] px-3 text-sm
  font-medium, hover `bg-primary/80` (sm h-[31px] text-[0.8rem]);
  Card `rounded-[min(var(--radius-4xl),24px)]` ring-1
  ring-foreground/5 shadow-sm, `--card-spacing` 20px; Badge
  rounded-full px-2 py-0.5 text-xs. Pola lama (Button h-9 rounded-md,
  TabsList h-9 bg-muted p-[3px], Switch w-8 h-[1.15rem]) masih
  [LIKELY] untuk style selain base-nova.

## Workflow

1. `init`; tentukan baseColor + radius + font sebagai identitas.
2. `add` hanya yang dipakai; hindari `--all` tanpa alasan.
3. Branding lewat token; edit source hanya untuk perilaku baru.
4. Registry pihak ketiga (Cult UI/Magic UI/21st) = kode pihak ketiga:
   audit + lisensi sendiri.
5. Uji a11y: ring fokus, label, kontras muted-foreground, Esc dialog,
   panah tabs.

## Output

Pustaka komponen milik proyek + tema konsisten light/dark.

## QA/verifikasi

- Token merek diterapkan, bukan default generik mentah.
- Dark: tidak ada permukaan bocor/border hilang.
- Keyboard-only penuh untuk dialog/tabs/switch/menu.

## Jebakan umum

- Default tanpa kustomisasi terlihat generik.
- Kode salinan tidak ter-update otomatis; catat tanggal ambil.
- Paket npm lama `shadcn-ui` usang; yang benar `shadcn`.
- `--no-css-variables` pilihan saat install; beralih = install ulang.

## Sumber + lisensi

- https://ui.shadcn.com/ · /docs/theming · /docs/components/dialog
  [VERIFIED 2026-12-15].
- github.com/shadcn-ui/ui — **MIT** [LIKELY kuat; simpan notice MIT].
- Dossier: `research/shadcn-ui.md`.

## Checklist rilis

- [ ] Token/radius/font merek light & dark.
- [ ] Hanya komponen terpakai; a11y lolos.
- [ ] Versi CLI + tanggal ambil tercatat.
