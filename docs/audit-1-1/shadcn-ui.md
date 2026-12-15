# Audit 1:1 — shadcn-ui

Tanggal: 2026-12-15 WIB. Slug ini saja; `catalog.json` tidak diubah, tidak commit.

## Bukti dibuka
- Dossier, skill, demo slug ini.
- Sumber sah https://ui.shadcn.com/docs/theming dibuka ulang 2026-12-15 (teks penuh scaffold neutral). Halaman dialog gagal dimuat ulang (429 upstream browser), tidak diulang; komposisi dialog mengandalkan dossier 2026-12-15.
- Screenshot hasil `docs/screenshots/audit-1-1/shadcn-ui-hasil.png` dilihat visual. Screenshot sumber live tidak tersedia di subagent ini (tanpa live browser); pembanding sumber adalah scaffold token teks resmi, dibandingkan nilai demi nilai secara programatis.

## Cocok [VERIFIED]
- `--radius:0.625rem`, skala sm×0.6 md×0.8 lg=radius xl×1.4 2xl×1.8 3xl×2.2 4xl×2.6; base colors Neutral/Stone/Zinc/Mauve/Olive/Mist/Taupe; style base-nova, baseColor neutral, cssVariables true.
- Seluruh token oklch light/dark demo cocok scaffold (background/foreground/card/popover/primary/secondary/muted/accent/destructive/border/input/ring/chart-1..5/sidebar*).

## Perbedaan ditemukan + perbaikan diterapkan
1. Demo kekurangan `--sidebar-primary-foreground`, `--sidebar-accent-foreground`, `--sidebar-ring` (light+dark) dari scaffold. Ditambah persis nilai scaffold.
2. Demo hanya menampilkan radius sampai 2xl. Ditambah token + kotak demo radius-3xl ×2.2 dan radius-4xl ×2.6, teks skala dilengkapi.
3. Visual hero generik. Ditambah showcase komponen memakai token asli (kartu dialog, swatch chart-1..5, progress+skala radius) — tetap identitas neutral shadcn, tanpa gradien slop. Screenshot hasil layak pajang.

## Deviasi tersisa
Demo HTML/CSS/JS satu file meniru perilaku Radix/Base UI manual (bukan React); font Geist tidak dimuat (offline); ukuran komponen [LIKELY] pola stabil, bukan dibuka satu-satu; lisensi MIT [LIKELY kuat, LICENSE tidak dibuka langsung]; belum perbandingan screenshot live sumber.

## Vonis
**1:1 dengan deviasi tercatat** — token/radius persis docs resmi yang dibuka ulang; perilaku dan font deviasi tercatat.
