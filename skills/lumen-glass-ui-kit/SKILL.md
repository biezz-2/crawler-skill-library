---
name: lumen-glass-ui-kit
description: Pustaka 35 komponen UI interaktif bergaya Lumen Glass (Vite + React 18 + TypeScript, siap pakai di Next.js App Router dengan direktif 'use client') lengkap dengan micro-interaction cubic-bezier(0.22, 0.8, 0.2, 1), indikator pill meluncur, angka bergulir, dan dukungan prefers-reduced-motion.
---

# Lumen Glass UI Kit (35 Interactive Components)

Pustaka komponen UI ringan berbasis React 18 + TypeScript yang mengimplementasikan seluruh 35 kontrol kaca interaktif **Lumen Glass** dengan ketergantungan minimal (hanya `lucide-react`), tanpa runtime animasi berat, serta dilengkapi direktif `'use client'` agar langsung kompatibel dengan **Next.js App Router** maupun **Vite**.

Demo hidup offline: `demos/lumen-glass-ui-kit/index.html`.
Dossier QA & arsitektur: `research/lumen-glass-ui-kit.md`.
Kode sumber proyek siap pakai: `skills/lumen-glass-ui-kit/kit/`.

## Alur kerja

1. Salin `skills/lumen-glass-ui-kit/kit/src/components/lumen/`, `src/lib/motion.ts`, dan `src/styles/lumen.css` ke proyek React atau Next.js Anda.
2. Pasang ikon `lucide-react` (`npm install lucide-react`) dan impor `lumen.css` satu kali pada root layout (`app/layout.tsx` atau `src/main.tsx`).
3. Bungkus aplikasi dengan `<GlassTintProvider initialTint={72}>` agar `GlassTintSlider` dan `ActionPillPair` menyinkronkan opasitas permukaan kaca (`--lumen-glass`) secara global.
4. Impor komponen yang dibutuhkan (`SidebarNav`, `SegmentedControl`, `OtpInput`, `AvatarStack`, `TravelDock`, `MonthCalendar`, dll.) dan hubungkan props state atau callback.

## Masukan

- Proyek React 18+ atau Next.js (App Router / Pages Router)
- Dependensi ikon `lucide-react`

## Keluaran

- 35 komponen UI interaktif bertipe TypeScript ketat (`tsc --noEmit` bersih)
- Token CSS kaca (`--lumen-glass`, `--lumen-shadow`, `--lumen-ease`) dan utilitas Web Animations API (`useGlidingIndicator`, `useRollingEffect`, `animateEl`)

## Contoh pakai

"Pasang `OtpInput`, `TravelDock`, dan `AvatarStack` dari `lumen-glass-ui-kit` di halaman dashboard Next.js saya."

## Daftar 35 Komponen

- **Navigasi & Tampilan**: `SidebarNav`, `SegmentedControl`, `PaginationBar`, `ProgressStepper`, `TravelDock`
- **Data, Berkas & Cloud**: `UploadProgressCard`, `TeamTable`, `FileDropzone`, `FileStatusPill`, `CloudStorageRing`
- **Slider & Kontrol Kaca**: `GlassTintProvider`, `GlassTintSlider`, `ActionPillPair`, `ControlCenterGrid`, `VerticalGlassSlider`, `BrightnessSlider`, `VolumeSlider`
- **Tombol, Toggle & Umpan Balik**: `GetStartedButton`, `PublishButton`, `QuantityStepper`, `NotificationBell`, `ToggleSwitch`, `RememberCheckbox`, `ShareSheetTrigger`, `LikeButton`, `CopyCommandPill`
- **Input & Pemilih**: `OtpInput`, `EmailInputCard`, `TagPills`, `MonthCalendar`, `ContextActionMenu`, `ModalSheet`
- **Media, Sosial & Readout**: `AvatarStack`, `CountdownTimer`, `RollingPriceDisplay`, `PhotoCarousel`, `AccordionFaq`, `PhotoStackDeck`

## Jebakan umum

- Pada `AccordionFaq`, pastikan anak grid (`small`) memiliki `min-height: 0; overflow: hidden;` agar baris tertutup (`grid-template-rows: 0fr`) tidak tumpang tindih dengan item di bawahnya.
- Pada `TravelDock`, pastikan selektor input pencarian (`.lm-dock .lm-dock-search-input`) memiliki spesifisitas lebih tinggi dari `.lm-dock .lm-pill` agar `position: absolute` tidak tertimpa menjadi `relative`.
- Selalu hormati `prefers-reduced-motion: reduce` (sudah ditangani otomatis oleh `lumen.css` dan `motion.ts`).

## Sumber + lisensi

- Sumber: https://github.com/biezz-2/crawler-skill-library/tree/main/skills/lumen-glass-ui-kit
- Lisensi: MIT (Copyright 2026 biezz-2); ikon oleh Lucide (ISC License).
