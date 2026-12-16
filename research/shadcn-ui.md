# Dossier: shadcn-ui

Tanggal riset: 2026-12-15, bangun ulang gelombang 2: 2026-12-16.
Status fidelitas usulan: **1:1 dengan deviasi tercatat** (demo kini
cermin homepage ui.shadcn.com: header/hero/showcase 4 kolom persis
screenshot sumber 1440x900; token/radius persis docs; demo HTML/CSS/JS
mandiri meniru perilaku Radix/Base UI, bukan React).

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

**MIT** (repo shadcn-ui/ui) [VERIFIED 2026-12-16: LICENSE.md raw
GitHub dibuka, "MIT License, Copyright (c) 2023 shadcn"]. Kode komponen yang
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

## Gelombang 2 — bangun ulang 1:1 homepage (2026-12-16)

Sumber yang benar-benar dibuka sesi ini:

- https://ui.shadcn.com/ (resolved_url katalog) — screenshot headless
  lokal 1440x900 + 1440x2600 dan HTML mentah 720 KB dianalisis
  class-nya [VERIFIED]. Bukti:
  `docs/screenshots/webui-gelombang2/shadcn-ui/source.png`.
- https://ui.shadcn.com/docs/theming — token neutral tidak berubah
  (`--background`/`--primary`/`--radius: 0.625rem` sama) [VERIFIED].
- https://raw.githubusercontent.com/shadcn-ui/ui/main/LICENSE.md —
  MIT [VERIFIED].

Temuan baru dari class resmi homepage (style base-nova, menggantikan
ukuran [LIKELY] lama untuk homepage): header h-16 tanpa logo, nav
Home/Docs/Components/Blocks/Charts/Directory/Typeset/Create, search
"Search documentation...", GitHub 131k, toggle tema, tombol "+ New"
h-[31px]; hero container py-20 text-center gap-4, badge secondary
bg-muted "Trace, Code Block and AI Elements", h1 text-5xl
font-semibold tracking-tight max-w-4xl, sub text-lg text-foreground,
CTA pill; Button `rounded-4xl` h-[35px] px-3 text-sm font-medium
hover:bg-primary/80; showcase `bg-muted p-6 gap-6` (dark:bg-background)
dengan fade bawah; Card `rounded-[min(var(--radius-4xl),24px)]`
ring-1 ring-foreground/5 shadow-sm `--card-spacing: 20px`; input
terisi bg-muted pill. Isi showcase 4 kolom persis urutan sumber:
kontrol (Button/Secondary/Outline, Name, Message, badge/radio/
checkbox/switch, Alert Dialog, Button Group), menu Planning/Support
dan Overview/Account, Savings Targets; Contribution History,
Claimable Balance, Q2 Dividend Income; Set a new milestone, Payout
Threshold, Account Access; QR Ledger, New Chat, Payments.

Perubahan demo: ditulis ulang dari halaman docs-ish menjadi cermin
homepage di atas. Interaksi nyata: toggle tema .dark, command palette
Cmd+K (filter + panah + Enter), Alert Dialog (Esc/backdrop/fokus
kembali), dropdown Button Group, radio/checkbox/switch, menu aktif
per kartu, form milestone/akun + toast ala Sonner, slider threshold
$50-$10.000 live, chat kirim + balasan, dismiss kartu, Get Code
dialog salin perintah CLI (muncul setelah scroll, di sumber tak
terlihat di fold pertama), animasi bar/progress CSS. Screenshot hasil
1440x900 + banding berdampingan dilihat visual dan cacat diperbaiki
(Outline wrap, baris badge wrap, tombol x wrap, label KV uppercase,
composer chat, animasi vs screenshot):
`docs/screenshots/webui-gelombang2/shadcn-ui/{result,comparison}.png`.
Dark mode dan mobile 390px juga dicek visual. `demos/shadcn-ui/
screenshot.png` diperbarui 1200x800. SKILL.md diperbarui parameter
base-nova terverifikasi.

Deviasi jujur gelombang 2:

1. Bukan React/Tailwind/Base UI; perilaku (dialog, palette, switch,
   toast) ditiru manual HTML/CSS/JS satu file.
2. Font Geist tidak dimuat (offline); stack sistem — lebar teks
   sedikit beda, dirapatkan padding/gap agar baris tidak wrap.
3. Pola QR dekoratif deterministik di canvas, bukan kode valid yang
   bisa dipindai (dinyatakan di footer demo).
4. Angka showcase (131k, $420,000, $1,211.29, dll.) menyalin tampilan
   sumber saat screenshot; bukan data live.
5. Nav/search/CTA tidak menavigasi ke docs asli; membuka palette,
   dialog, atau scroll ke showcase (toast menyatakan simulasinya).
6. Kolom showcase sumber di layar sangat lebar punya rail skeleton
   tambahan (>=2200px) dan versi mobile sumber memakai gambar
   dashboard; demo memakai grid responsif 4/2/1 kolom yang sama.
7. Ikon digambar ulang gaya Lucide (ISC), bukan aset resmi.
