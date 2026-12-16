# Dossier: sora-sample-app

Tanggal riset: 2026-12-15, dibangun ulang gelombang 1 video 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (UI direkreasi ulang dari
JSX/CSS sumber persis — layout, label, opsi, default, alur job/remix/
overlay; klip hasil diganti animasi canvas prosedural berlabel jujur
karena API Sora berbayar/akses terbatas dan tidak ada kunci; bukti
screenshot di `docs/screenshots/video-gelombang1/sora-sample-app/`).

## Sumber yang benar-benar dibuka

- Clone dangkal `https://github.com/openai/openai-sora-sample-app` ke
  `/tmp/sora` 2026-12-15, commit `1bd8b5cd47064cfd55b1ee31c7c8e7a6c558889b`
  (2025-12-16) [VERIFIED].
- Dibaca: `README.md`, `LICENSE`, `package.json`, `app/layout.tsx`,
  `app/globals.css`, `components/App.tsx` (783 baris), `VideoForm.tsx`
  (620), `VideoSidebar.tsx` (169), `VideoCard.tsx` (sebagian),
  `utils/video.ts`, `lib/sora.ts`, `services/soraApi.ts`,
  `hooks/useVideoPolling.ts`, `app/api/generate-video/route.ts`, dan
  grep route API lain [VERIFIED].
- URL katalog: https://github.com/openai/openai-sora-sample-app

## Bahan persis + bukti

Stack [VERIFIED package.json]: Next.js 15.5.9, React 19.1.0, TypeScript 5,
Tailwind CSS 4 (`@tailwindcss/postcss`), Radix UI (label/select/separator/
slot/tooltip), lucide-react 0.460.0, openai SDK ^4.70.0, clsx +
tailwind-merge + class-variance-authority (pola shadcn/ui), Geist +
Geist Mono via next/font. Skrip: `dev/build/start/lint` (next/eslint).

Fitur README [VERIFIED]: generate/remix lewat endpoint `/videos`; antre
banyak variasi sekali klik (**Versions Count**) + polling otomatis; judul
otomatis; optimasi prompt otomatis; gambar awal `gpt-image-1` sebagai
`input_reference`; preview/download/remix/retry dari panel riwayat;
preferensi + riwayat persisten di `localStorage`. Akses Sora terbatas —
minta lewat account team / waitlist; kunci `OPENAI_API_KEY` via env atau
`.env.local`; jalan di `http://localhost:3000`.

Arsitektur [VERIFIED kode]: browser → route handler Next (`app/api/*`) →
API OpenAI; kunci hanya di server. Route: `generate-video`,
`remix-video`, `videos/[id]`, `videos/[id]/content`, `generate-images`,
`suggest-prompt`, `video-title`. `generate-video` POST ke
`${OPENAI_BASE_URL||https://api.openai.com/v1}/videos` — JSON
`{prompt,model,size,seconds}` atau multipart FormData + `input_reference`
bila ada gambar; header opsional `OpenAI-Organization`/`OpenAI-Project`.
`suggest-prompt` memakai Responses API model `gpt-4.1-mini`;
`generate-images` hanya mengizinkan `gpt-image-1`; judul otomatis via
Responses API (`TITLE_MODEL` di utils/titles).

Parameter terukur [VERIFIED utils/video.ts + lib/sora.ts]:

- Model: `sora-2`, `sora-2-pro` (fallback `sora-2`).
- Size: sora-2 → portrait `720x1280`, landscape `1280x720` (default);
  sora-2-pro menambah `1024x1792` dan `1792x1024`. Size tak valid untuk
  model disanitasi ke landscape pertama.
- Durasi: `"4" | "8" | "12"` detik (fallback `"4"`).
- Versions Count: opsi `[1,2,3,4]`, default 1, persisten `sora.versions`;
  gambar saran dibatasi 1–4, ukuran `1024x1536` (portrait) / `1536x1024`.
- Status job: `queued | in_progress | completed | succeeded | failed`;
  polling tiap **10.000 ms** hanya untuk queued/in_progress, error polling
  ditelan agar loop jalan terus [VERIFIED useVideoPolling.ts].
- Progress dinormalisasi 0–100 (nilai ≤1 dianggap fraksi); status jadi
  completed bila progress ≥100 atau ada download_url.
- Unduhan bisa kedaluwarsa setelah satu jam (teks sidebar); nama file dari
  judul disanitasi, maks 60 karakter + `.mp4`.
- Riwayat persisten kunci `sora.items`; preferensi form juga persisten.

UI terukur [VERIFIED JSX + globals.css]:

- Layout: sidebar kiri `lg:w-[30rem] xl:w-[32rem]`, sticky, header
  "LIBRARY / Your generations" + hint unduhan + tombol pill "Download
  all"; daftar kartu di `bg-muted/40`; keadaan kosong ikon PlayCircle
  "No videos generated yet". Di mobile sidebar jadi overlay fixed.
- Main: `bg-neutral-100 dark:bg-neutral-800`, `max-w-5xl`, H1
  `text-3xl font-semibold` "Sora API Demo", subjudul "Try Sora models in
  the API, with different parameters and text + image inputs."
- Form: kartu `rounded-xl border-border/60 bg-card/80 p-5 backdrop-blur`;
  baris "REMIX FROM VIDEO ID" label 11px uppercase + input underline
  placeholder `video_...` maks `max-w-xs`; textarea prompt placeholder
  "Describe the scene you want Sora to create..." dengan thumbnail gambar
  referensi 64×64 di kiri atas + tombol X bulat kanan atas; baris kontrol
  pill: "Add image" (dashed border, terima png/jpeg/webp), select Model /
  Size (grup Portrait/Landscape) / Seconds (label Duration) / Versions —
  tiap select berlabel kecil uppercase di dalam trigger; aksi kanan:
  "Generate prompt" (Sparkles), "Generate image" (ImageIcon) pill
  `bg-muted/60`, "Generate video" (Wand2) pill primer; tooltip delay
  150 ms; spinner Loader2 saat proses; "Generating version X of Y...".
- Kartu riwayat: thumbnail + overlay preview, badge status, progress bar
  "Processing N%", aksi Download/Remix (completed), Retry (failed),
  Refresh, Remove. Overlay preview: prev/next antar klip completed,
  download, spinner "Loading preview…".
- Tema: token shadcn oklch, radius `0.625rem`, light `--background:
  oklch(1 0 0)`, foreground `oklch(0.145 0 0)`, muted-foreground
  `oklch(0.556 0 0)`, border `oklch(0.922 0 0)`; dark mengikuti
  `prefers-color-scheme` via skrip inline; font Geist/Geist Mono.

Contoh prompt README (pendek, berkredit OpenAI) [VERIFIED]:
"A sweeping drone shot over neon-drenched Kyoto at night" (sora-2-pro,
8 dtk, Versions 3); remix "with a vintage film grain feel";
"A playful golden retriever in the snow" untuk suggest-prompt.

## Lisensi

- MIT, Copyright (c) 2025 OpenAI [VERIFIED LICENSE + badge README].
- Lisensi kode ≠ akses API: Sora akses terbatas, berbayar per generate,
  kebijakan konten API berlaku. Demo tidak memakai kunci/API apa pun dan
  tidak menyalin aset `public/sora-demo-visual.jpg` / `sora-2.png`.

## Yang tidak terverifikasi

- Aplikasi asli tidak dijalankan (butuh kunci + akses Sora); tampilan dari
  pembacaan JSX/CSS, bukan screenshot live.
- Harga per detik sora-2/sora-2-pro dan kuota saat ini tidak dicek.
- `usePreview`/`useThumbnails` hanya dibaca sebagian; perilaku
  prev/next/download/preview dari `VideoPreviewOverlay.tsx` + props
  App.tsx (dibaca penuh 2026-12-16).

## Pembangunan ulang gelombang 1 (2026-12-16)

Sumber dibuka lagi: halaman GitHub repo (commit sama
`1bd8b5cd47064cfd55b1ee31c7c8e7a6c558889b`, MIT, 98 stars saat dicek) dan
clone dangkal dibaca sebagai teks — `App.tsx`, `VideoForm.tsx`,
`VideoSidebar.tsx`, `VideoCard.tsx`, `VideoPreviewOverlay.tsx`,
`components/ui/{button,empty,select,input-group}.tsx`, `globals.css`,
`layout.tsx`, `hooks/useVideoForm.ts`, `utils/video.ts` [VERIFIED].
Aplikasi asli **tidak dijalankan**: butuh `OPENAI_API_KEY` + akses Sora
terbatas, dan clone hasil unduhan gagal pemeriksaan risiko eksekusi
sehingga tidak di-install/di-build; screenshot halaman GitHub dari
Chromium headless lokal juga gagal (tunnel proxy), jadi pembanding
visualnya adalah pengukuran JSX/CSS sumber vs screenshot demo, bukan
screenshot aplikasi asli. Itu batas bukti fidelitas entri ini.

Vonis demo lama: **bukan AI slop total** (struktur, label, dan alur
dasarnya benar), tetapi menyimpang nyata dari sumber: kartu thumbnail
penuh di atas (asli grid `200px_1fr` tinggi 260px), badge
"Completed"/kuning/biru (asli Ready emerald/Queued biru/Processing
amber), progress hitam (asli amber), sidebar selalu tampil di mobile
(asli tersembunyi, dibuka tombol Menu jadi overlay fixed), textarea
118px putih (asli min-220px `bg-muted/40`), select native, ikon glyph
Unicode, banner deviasi kuning besar + footer, default
sora-2-pro/8s/Versions 3 + prompt terisi + 1 klip seed (asli kosong,
sora-2/1280x720/4s/Versions 1), overlay preview beda total, tanpa
copy id/prompt, meta completed, dan kunci remix.

Demo baru (`demos/sora-sample-app/index.html`, satu file) mengikuti
sumber: token oklch + radius persis, tema gelap via
`prefers-color-scheme`, sidebar `lg:w-[30rem] xl:w-[32rem]` sticky /
overlay mobile + tombol Menu/Close, empty state PlayCircle dalam
lingkaran dashed, kartu grid 200px/260px + play button tengah + badge
Ready/Queued/Processing/Failed + chips `8s·sora-2-pro·1280x720` + meta
Completed + copy id/prompt + progress amber + aksi
Download/Remix/Processing…+Refresh/Failed+Retry, form remix underline,
textarea 220px, thumbnail referensi 64×64 + meta crop, kontrol pill
Add image dashed + select kustom meniru Radix (label di dalam trigger,
panel rounded-xl, grup Portrait/Landscape, header Duration), tooltip
150ms, aksi Generate prompt/image/video pill, blok Generating title /
Generated title / Generated suggestions (jumlah = Versions) /
Generating version X of Y, overlay Previewing h-90vh rounded-3xl +
chevron prev/next + kotak Prompt + Esc/panah, persistensi kunci
`sora.items/model/size/seconds/versions`, `remixDisabled` mengunci
Add image + Model/Size/Seconds + Generate image. Keadaan awal persis
sumber: library kosong, prompt kosong, Generate video nonaktif;
contoh alur README tersedia sebagai tautan di catatan kaki.

Bukti `docs/screenshots/video-gelombang1/sora-sample-app/`:
`sebelum-desktop/mobile.png` (demo lama), `sesudah-desktop.png`
(1440×900 keadaan awal), `sesudah-mobile.png` (390×844),
`sesudah-processing.png`, `sesudah-terisi.png` (3 versi Ready),
`sesudah-overlay.png`, `sesudah-mobile-sidebar.png`,
`sesudah-failed.png`, `sesudah-select.png`,
`sesudah-saran-gambar.png`, `sesudah-dark.png`. Uji CDP Chromium
headless: overflow horizontal **0** di 1440×900 dan 390×844 pada semua
keadaan di atas; interaksi terverifikasi — contoh README mengisi
sora-2-pro/1280x720/8/3, 3 job Processing → Ready, overlay terbuka +
Next berpindah id, Esc menutup, sidebar mobile terbuka/tertutup,
state Failed + Retry muncul, panel Size berisi Portrait 720x1280 /
Landscape 1280x720, saran gambar dipilih jadi referensi
(`suggestion_1.png • 1280x720`), kunci remix benar, dark mode aktif.
Screenshot katalog diperbarui via `scripts/demo_screenshots.py
sora-sample-app` (1200×800; baris kontrol terpotong kanan karena
`overflow-x-auto` — perilaku sumber yang sama).

## Deviasi dari 1:1 + alasan

1. Klip hasil = animasi canvas prosedural ber-seed dari prompt (parallax
   berlapis sesuai kata kunci adegan), bukan video Sora. Alasan: API
   berbayar + akses terbatas; tugas melarang API berbayar. Diberi label
   jelas di catatan kaki + overlay.
2. Polling dipercepat (job selesai beberapa detik simulasi) vs polling
   asli 10 dtk per cek dengan job nyata menit-an; status/progress
   mengikuti mesin status asli (queued → in_progress → completed).
3. Generate prompt/image/judul = transformasi lokal deterministik,
   bukan Responses API `gpt-4.1-mini` / `gpt-image-1`; diberi label
   simulasi. Jumlah saran gambar = Versions, seperti sumber.
4. Download menghasilkan WebM 2,5 dtk dari canvas (MediaRecorder) bila
   didukung, bukan MP4 dari API; nama file mengikuti aturan asli.
5. Catatan kaki Bahasa Indonesia di bawah form (label jujur simulasi,
   tautan contoh README, pemicu `simulasi gagal` untuk state
   Failed+Retry, atribusi) dan baris status error — sumber hanya
   `console.log`. Label UI tetap Bahasa Inggris asli.
6. Preview overlay memakai canvas + tombol pause/waktu kecil berlabel
   simulasi, bukan elemen `<video controls>` asli.
7. Ikon Lucide digambar ulang sebagai SVG inline (ISC); path Wand2/
   Sparkles pendekatan visual, bukan salinan persis lucide-react.
8. Aplikasi asli tidak pernah dijalankan/difoto (kunci + akses Sora +
   pemeriksaan risiko eksekusi clone); fidelitas dinilai dari JSX/CSS
   sumber, bukan perbandingan pixel dengan aplikasi berjalan.

## Atribusi

Sora Video API sample app oleh OpenAI (MIT) —
https://github.com/openai/openai-sora-sample-app — panduan API:
https://platform.openai.com/docs/guides/video-generation
