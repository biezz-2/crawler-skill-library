# Dossier: shadcn-ui

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(nilai token/radius/typography persis docs resmi yang dibuka; demo
HTML/CSS/JS mandiri meniru perilaku Radix/Base UI, bukan React; belum
dibandingkan screenshot live karena screenshot di luar cakupan).

## Sumber yang benar-benar dibuka (2026-12-15)

- https://ui.shadcn.com/ — "The Foundation for your Design System",
  "Composable, accessible components with thoughtful defaults. Build your
  own component library with code you can customize, extend, and make
  your own." [VERIFIED].
- https://ui.shadcn.com/docs/theming — scaffold tema neutral penuh
  (semua nilai oklch di bawah), skala radius turunan, base colors
  Neutral/Stone/Zinc/Mauve/Olive/Mist/Taupe, `components.json`
  style `base-nova`, baseColor `neutral`, cssVariables true [VERIFIED].
- https://ui.shadcn.com/docs/components/dialog — komposisi
  Dialog>Trigger+Content>Header(Title+Description)+Footer, install
  `pnpm dlx shadcn@latest add dialog`, `showCloseButton={false}`,
  rujukan Base UI [VERIFIED].
- https://ui.shadcn.com/docs/components/typography — kini halaman
  Typeset: satu file CSS, tiga kontrol `--typeset-size` (default 1em;
  preset docs 15px), `--typeset-leading` 1.75, `--typeset-flow` 1.25em;
  font Geist/Geist Mono pada preset contoh [VERIFIED].
- https://ui.shadcn.com/llms.txt (hasil pencarian) — daftar komponen,
  Switch/Tabs/Dialog/Sonner ("Toast … using Sonner") [VERIFIED dari
  cuplikan pencarian].
- Pencarian web 2026-12-15: repo github.com/shadcn-ui/ui MIT, CLI
  `npx shadcn@latest init` lalu `add <komponen>`, primitif Radix dan
  Base UI (Base UI default sejak 2026 menurut pihak ketiga) [LIKELY
  untuk detail versi/default; MIT konsisten di banyak sumber].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + Tailwind CSS v4 (`@import "tailwindcss"`, `shadcn/tailwind.css`, `@custom-variant dark`) | Styling komponen salinan | Theming docs [VERIFIED] |
| CSS variables semantik oklch, pasangan surface/`-foreground` | Tema; dark = override token sama di `.dark` | Theming docs [VERIFIED] |
| shadcn CLI (`init`, `add`) + registry | Menyalin source komponen ke proyek; bukan paket npm UI | Dialog docs + pencarian [VERIFIED/LIKELY] |
| Primitif aksesibel Radix / Base UI | Perilaku dialog/tabs/switch (fokus, keyboard, ARIA) | Dialog docs menyebut Base UI [VERIFIED]; Radix [LIKELY] |
| `cn` (clsx+tailwind-merge), CVA | Komposisi class + varian | Pola ekosistem [LIKELY, tidak dibuka langsung] |
| Geist + Geist Mono | Font preset Typeset/docs | Typography docs [VERIFIED] |
| Sonner | Toast | llms.txt [VERIFIED] |

## Parameter terukur — token neutral default [VERIFIED theming docs]

`--radius: 0.625rem`; skala turunan: sm `*0.6` (0.375rem), md `*0.8`
(0.5rem), lg `=radius`, xl `*1.4`, 2xl `*1.8`, 3xl `*2.2`, 4xl `*2.6`.

Light `:root`: background `oklch(1 0 0)`, foreground `oklch(0.145 0 0)`,
card/popover `1 0 0` / fg `0.145`, primary `oklch(0.205 0 0)`, primary-fg
`oklch(0.985 0 0)`, secondary/muted/accent `oklch(0.97 0 0)`, secondary-fg
& accent-fg `0.205`, muted-fg `oklch(0.556 0 0)`, destructive
`oklch(0.577 0.245 27.325)`, border/input `oklch(0.922 0 0)`, ring
`oklch(0.708 0 0)`, chart-1..5 `0.646 0.222 41.116 / 0.6 0.118 184.704 /
0.398 0.07 227.392 / 0.828 0.189 84.429 / 0.769 0.188 70.08`, sidebar
`0.985`, sidebar-primary `0.205`.

Dark `.dark`: background `oklch(0.145 0 0)`, foreground `0.985`, card/
popover/secondary/muted/accent `0.205–0.269`, primary `oklch(0.922 0 0)`,
primary-fg `0.205`, muted-fg `0.708`, destructive
`oklch(0.704 0.191 22.216)`, border `oklch(1 0 0 / 10%)`, input
`oklch(1 0 0 / 15%)`, ring `0.556`, sidebar `0.205`, sidebar-primary
`oklch(0.488 0.243 264.376)`. (Nilai lengkap diterapkan persis di demo.)

Typography: Typeset size/leading/flow di atas [VERIFIED]. Skala heading
klasik halaman Typography lama (h1 text-4xl extrabold tracking-tight
lg:text-5xl; h2 text-3xl semibold; lead text-xl muted; small text-sm
medium; muted text-sm) [LIKELY — halaman kini Typeset, skala lama dari
pengetahuan umum, ditandai di demo sebagai pola, bukan kutipan docs].

Ukuran komponen pola shadcn yang diterapkan demo [LIKELY pola stabil
lintas versi, tidak dibuka satu-satu]: Button h-9 px-4 py-2 rounded-md
text-sm font-medium, sm h-8 px-3, lg h-10 px-8, icon h-9 w-9; hover
primary `bg-primary/90`; Input h-9 rounded-md border-input px-3 text-sm,
focus ring 3px ring/50; Tabs list h-9 bg-muted rounded-lg p-[3px],
trigger rounded-md text-sm font-medium, aktif bg-background shadow;
Switch track w-8 h-[1.15rem] rounded-full, thumb size-4, checked
bg-primary; Dialog overlay hitam 50%, content max-w-lg rounded-lg border
p-6 shadow-lg, title text-lg font-semibold, description text-sm
muted-foreground; Badge rounded-full px-2 py-0.5 text-xs font-medium;
Card rounded-xl border shadow-sm, header p-6, title font-semibold.

## Lisensi

**MIT** (repo shadcn-ui/ui) [LIKELY kuat: konsisten di pencarian;
file LICENSE tidak dibuka langsung dalam riset ini]. Kode komponen yang
disalin CLI menjadi milik proyek pemakai; simpan notice MIT bila
mendistribusikan ulang. Registry pihak ketiga di atasnya berlisensi
sendiri-sendiri.

## Deviasi dari 1:1 + alasan

1. Demo HTML/CSS/JS satu file; perilaku dialog (Esc, klik overlay,
   fokus awal, kembalikan fokus), tabs (panah keyboard), switch
   (role=switch), toast (tumpuk, auto-dismiss, aksi) ditiru manual —
   bukan Radix/Base UI asli.
2. Font Geist tidak dimuat dari CDN (offline); stack sistem mendekati,
   variabel `--font-geist` tetap dinamai sesuai docs.
3. Ukuran komponen [LIKELY] di atas; token/radius/Typeset [VERIFIED].
4. Belum perbandingan screenshot live (di luar cakupan).

Audit ulang 2026-12-15 vs scaffold theming yang dibuka ulang: demo kekurangan token sidebar-primary-foreground, sidebar-accent-foreground, sidebar-ring (light+dark) dan radius-3xl/4xl — ditambah persis scaffold; sisa token oklch cocok nilai demi nilai.
