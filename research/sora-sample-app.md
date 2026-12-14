# Dossier: sora-sample-app

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(UI sample app direkreasi dari kode sumber persis — layout, label, opsi,
alur job/polling/remix; klip hasil diganti animasi canvas prosedural
karena API Sora berbayar/akses terbatas dan tidak ada kunci; screenshot
perbandingan di luar cakupan tugas ini).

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
- `VideoPreviewOverlay.tsx`/`usePreview`/`useThumbnails` hanya dibaca
  sebagian (perilaku prev/next/download dari props App.tsx).

## Deviasi dari 1:1 + alasan

1. Klip hasil = animasi canvas prosedural ber-seed dari prompt (parallax
   berlapis sesuai kata kunci adegan), bukan video Sora. Alasan: API
   berbayar + akses terbatas; tugas melarang API berbayar. Diberi label
   jelas di UI.
2. Polling dipercepat (job selesai ±6–10 dtk simulasi) vs polling asli
   10 dtk per cek dengan job nyata menit-an; status/progress mengikuti
   mesin status asli (queued → in_progress → completed).
3. Generate prompt/image = transformasi lokal deterministik, bukan
   Responses API `gpt-4.1-mini` / `gpt-image-1`; diberi label simulasi.
4. Download menghasilkan WebM dari canvas (MediaRecorder) bila didukung,
   bukan MP4 dari API; nama file mengikuti aturan asli.
5. Satu klip contoh lokal di-seed di sidebar agar alur remix/preview
   langsung bisa dicoba (asli mulai kosong); prompt awal memakai contoh
   README. Label UI tetap Bahasa Inggris asli; catatan deviasi Bahasa
   Indonesia.

## Atribusi

Sora Video API sample app oleh OpenAI (MIT) —
https://github.com/openai/openai-sora-sample-app — panduan API:
https://platform.openai.com/docs/guides/video-generation
