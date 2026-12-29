# Lumen Glass UI Kit (35 Interactive Components)

Pustaka **35 komponen UI interaktif** bergaya Lumen Glass (React 18 + TypeScript, ringan & kompatibel **Next.js App Router** via `'use client'`, hanya `lucide-react` sebagai dependensi ikon) dengan kurva animasi `cubic-bezier(0.22, 0.8, 0.2, 1)`, indikator pill meluncur, angka bergulir, avatar wave magnetik, dan dukungan `prefers-reduced-motion`.

![Lumen Glass UI Kit Preview](../../demos/lumen-glass-ui-kit/screenshot.png)

## Akses Cepat (Preview, Skill & Download)

| Kebutuhan | Tautan Langsung |
|---|---|
| **Live Preview Interaktif (GitHub Pages)** | [Buka Demo Live](https://biezz-2.github.io/crawler-skill-library/demos/lumen-glass-ui-kit/index.html) |
| **Halaman Katalog CSL (GitHub Pages)** | [Buka di Crawler Skill Library](https://biezz-2.github.io/crawler-skill-library/#/entry/lumen-glass-ui-kit) |
| **Download Source Kit Lengkap (`.zip`)** | [Unduh `lumen-glass-ui-kit.zip`](https://github.com/biezz-2/crawler-skill-library/releases/download/lumen-glass-ui-kit-v1.0.0/lumen-glass-ui-kit.zip) |
| **Download Preview Offline (1 file `.html`)** | [Unduh `lumen-glass-ui-preview.html`](https://github.com/biezz-2/crawler-skill-library/releases/download/lumen-glass-ui-kit-v1.0.0/lumen-glass-ui-preview.html) |
| **Skill & Panduan Agent (`SKILL.md`)** | [Baca `SKILL.md`](./SKILL.md) · [Unduh Langsung](https://github.com/biezz-2/crawler-skill-library/releases/download/lumen-glass-ui-kit-v1.0.0/SKILL.md) |
| **Browse Source Code (35 Komponen)** | [`./kit/src/components/lumen/`](./kit/src/components/lumen/) |
| **Semua Aset Release** | [GitHub Release `lumen-glass-ui-kit-v1.0.0`](https://github.com/biezz-2/crawler-skill-library/releases/tag/lumen-glass-ui-kit-v1.0.0) |

## Struktur Folder

```text
skills/lumen-glass-ui-kit/
├── README.md                              # Halaman indeks ini (preview & download)
├── SKILL.md                               # Definisi skill CSL untuk AI agent
├── example.svg                            # Cover visual CSL
└── kit/                                   # Project Vite + React 18 + TypeScript
    ├── README.md                          # Panduan integrasi Vite & Next.js
    ├── package.json
    └── src/
        ├── App.tsx                        # Board showcase 4 kolom (35 komponen)
        ├── styles/lumen.css               # Token desain kaca & micro-interaction
        ├── lib/motion.ts                  # Web Animations API + gliding indicator hook
        ├── data/assets.ts                 # Aset avatar & foto demo
        └── components/lumen/
            ├── index.ts                   # Barrel export (35 komponen)
            ├── GlassTintContext.tsx       # Provider opasitas kaca global
            ├── ModalSheet.tsx             # Dialog & bottom sheet
            ├── NavigationControls.tsx     # SidebarNav, SegmentedControl
            ├── UploadAndTableControls.tsx # UploadProgressCard, TeamTable, FileDropzone, FileStatusPill
            ├── SliderAndActionControls.tsx# GlassTintSlider, ActionPillPair, ControlCenterGrid, Brightness/VolumeSlider, GetStarted, Publish
            ├── BadgeTimerControls.tsx     # QuantityStepper, NotificationBell, ToggleSwitch, PaginationBar, AvatarStack, RememberCheckbox, CountdownTimer, RollingPriceDisplay
            ├── InputAndMediaControls.tsx  # OtpInput, ProgressStepper, EmailInputCard, PhotoCarousel, AccordionFaq, TravelDock
            └── CalendarAndUtilityControls.tsx # CloudStorageRing, TagPills, MonthCalendar, ShareSheetTrigger, ContextActionMenu, PhotoStackDeck, LikeButton, CopyCommandPill
```

## Cara Pakai Cepat

### 1. Jalankan Lokal (Vite)
Unduh [`lumen-glass-ui-kit.zip`](https://github.com/biezz-2/crawler-skill-library/releases/download/lumen-glass-ui-kit-v1.0.0/lumen-glass-ui-kit.zip), ekstrak, lalu jalankan:
```bash
npm install
npm run dev
```

### 2. Pakai di Next.js (App Router)
1. Pasang ikon: `npm install lucide-react`
2. Salin folder `src/components/lumen/`, `src/lib/motion.ts`, dan `src/styles/lumen.css` ke proyek Next.js kamu.
3. Impor `lumen.css` sekali di `app/layout.tsx`, bungkus dengan `<GlassTintProvider>`, lalu impor komponen yang dibutuhkan dari `@/components/lumen`.

## Referensi & Lisensi
- Catatan riset & deviasi: [`research/lumen-glass-ui-kit.md`](../../research/lumen-glass-ui-kit.md)
- Lisensi: MIT (komponen & demo oleh `biezz-2`); Lucide icons (ISC); Portraits by All SVG Icons – Personified Free Avatars.
