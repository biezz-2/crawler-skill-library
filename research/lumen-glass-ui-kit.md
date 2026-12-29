# Dossier Riset & QA — Lumen Glass UI Kit

## Ringkasan Arsitektur
- **Framework**: Vite 5 + React 18 + TypeScript (strict) dengan direktif `'use client'` pada seluruh file komponen sehingga langsung drop-in ke Next.js App Router.
- **Dependensi Runtime**: Hanya `react`, `react-dom`, dan `lucide-react` (zero Framer Motion / zero heavy animation runtime). Animasi memakai CSS transitions + Web Animations API dengan kurva `cubic-bezier(0.22, 0.8, 0.2, 1)`.

## Log Verifikasi Visual & Perbaikan (Critique Loop)
1. **Build & Typecheck**: Memperbaiki tipe `React.RefObject<HTMLInputElement>` pada `FileDropzone` dan `EmailInputCard` agar lolos `tsc --noEmit` ketat di React 18.
2. **Temuan Visual QA v1 → v2 (`AccordionFaq`)**: Baris tertutup (`grid-template-rows: 0fr`) menyebabkan teks jawaban meluap dan menimpa pertanyaan berikutnya karena `min-height: auto` bawaan CSS Grid. Diperbaiki dengan `min-height: 0; overflow: hidden;` pada `.lm-faq-body > small` dan `opacity: 0 -> 1`.
3. **Temuan Visual QA v2 → v3 (`TravelDock`)**: Selektor `.lm-dock .lm-pill` (`0,2,0`) menimpa `position: absolute` pada `.lm-dock-search-input` (`0,1,0`), sehingga input pencarian masuk ke alur flex dan menggeser tab/tombol pencarian. Diperbaiki dengan meningkatkan spesifisitas menjadi `.lm-dock .lm-dock-search-input` serta merapikan jarak vertikal Kolom 3.
4. **Verifikasi Visual Final v3**: Seluruh 35 komponen pada 4 kolom terverifikasi rapi, sejajar, kontras bersih, dan bebas overlap pada render headless Chromium 1520×1020.
