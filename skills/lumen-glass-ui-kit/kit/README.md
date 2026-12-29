# Lumen Glass UI Kit (35 Interactive Components)

A lightweight, zero-bloat React + TypeScript UI component library implementing all **34+ interactive Lumen Glass controls** with crisp `cubic-bezier(0.22, 0.8, 0.2, 1)` micro-interactions, gliding indicators, rolling digits, Gaussian magnetic avatar wave, and full `prefers-reduced-motion` support.

Built with **Vite + React 18 + TypeScript** (only `lucide-react` as an external icon dependency) and marked with `'use client'` directives so every component can be dropped directly into **Next.js (App Router / Pages Router)** or any React project.

## Quick Start (Vite)

```bash
npm install
npm run dev
```

## Using in Next.js (App Router)

1. Install `lucide-react`:
   ```bash
   npm install lucide-react
   ```
2. Copy these folders into your Next.js project (`src/`):
   - `src/components/lumen/`
   - `src/lib/motion.ts`
   - `src/styles/lumen.css` (and optionally `src/styles/lumen-font.css`)
   - `src/data/assets.ts` (optional demo photos & avatars)
3. Import `lumen.css` once in your `app/layout.tsx`:
   ```tsx
   import '@/styles/lumen.css';
   ```
4. Wrap your app (or section) in `<GlassTintProvider>` and import any component:
   ```tsx
   import {
     GlassTintProvider,
     SidebarNav,
     SegmentedControl,
     OtpInput,
     AvatarStack,
     TravelDock,
     MonthCalendar,
   } from '@/components/lumen';
   ```

## Included Components (35 Exports)

- **Navigation & Views**: `SidebarNav`, `SegmentedControl`, `PaginationBar`, `ProgressStepper`, `TravelDock`
- **Data, Files & Cloud**: `UploadProgressCard`, `TeamTable`, `FileDropzone`, `FileStatusPill`, `CloudStorageRing`
- **Sliders & Glass Controls**: `GlassTintProvider`, `GlassTintSlider`, `ActionPillPair`, `ControlCenterGrid`, `VerticalGlassSlider`, `BrightnessSlider`, `VolumeSlider`
- **Buttons, Toggles & Feedback**: `GetStartedButton`, `PublishButton`, `QuantityStepper`, `NotificationBell`, `ToggleSwitch`, `RememberCheckbox`, `ShareSheetTrigger`, `LikeButton`, `CopyCommandPill`
- **Inputs & Pickers**: `OtpInput`, `EmailInputCard`, `TagPills`, `MonthCalendar`, `ContextActionMenu`, `ModalSheet`
- **Media, Social & Readouts**: `AvatarStack`, `CountdownTimer`, `RollingPriceDisplay`, `PhotoCarousel`, `AccordionFaq`, `PhotoStackDeck`

## Attribution & Licenses
- Icons: [Lucide](https://lucide.dev/) (ISC License)
- Avatars: Portraits by All SVG Icons – Personified Free Avatars
