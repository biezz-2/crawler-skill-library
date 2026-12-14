---
name: sora-sample-app
description: Aplikasi contoh resmi OpenAI (Next.js, MIT) untuk Sora Video API — generate/remix klip sora-2 & sora-2-pro dari prompt + gambar referensi, Versions Count, polling status, judul & optimasi prompt otomatis, gambar awal gpt-image-1. Pakai sebagai titik awal integrasi Video API.
---

# Sora Sample App

Sample app resmi OpenAI: Next.js 15.5.9 + React 19 + TypeScript +
Tailwind 4 + Radix/shadcn + lucide, di atas Sora Video API dan OpenAI
SDK [VERIFIED clone 2026-12-15, commit 1bd8b5c]. MIT © 2025 OpenAI —
lisensi kode, **bukan** akses API: Sora akses terbatas (account team /
waitlist), berbayar per generate. Dossier: `research/sora-sample-app.md`.

## Menjalankan

```bash
git clone https://github.com/openai/openai-sora-sample-app
npm install
# OPENAI_API_KEY di env atau .env.local — hanya di server, jangan commit
npm run dev   # http://localhost:3000
```

Arsitektur: browser → route handler Next (`app/api/*`) → API OpenAI.
Kunci tidak pernah ke frontend. Route: `generate-video`, `remix-video`,
`videos/[id]`, `videos/[id]/content`, `generate-images`,
`suggest-prompt`, `video-title`.

## Parameter persis [VERIFIED kode]

| Parameter | Nilai |
|---|---|
| Model | `sora-2`, `sora-2-pro` |
| Size sora-2 | `720x1280` (portrait), `1280x720` (landscape, default) |
| Size sora-2-pro | + `1024x1792`, `1792x1024` |
| Durasi | `"4"`, `"8"`, `"12"` detik |
| Versions Count | 1–4 variasi sekali antre |
| Gambar referensi | upload png/jpeg/webp (di-crop ke rasio) atau hasil `gpt-image-1` (`1024x1536`/`1536x1024`), dikirim `input_reference` |
| Status job | `queued → in_progress → completed/succeeded \| failed` |
| Polling | tiap 10 detik untuk queued/in_progress; error polling ditelan |
| Persistensi | riwayat + preferensi di `localStorage` (`sora.items`, `sora.versions`, …) |
| Unduhan | bisa kedaluwarsa ±1 jam; nama file dari judul (sanitasi, ≤60 char) |

Generate: POST `${OPENAI_BASE_URL||https://api.openai.com/v1}/videos`
JSON `{prompt,model,size,seconds}`, atau multipart FormData +
`input_reference` bila ada gambar. Header opsional
`OpenAI-Organization` / `OpenAI-Project`. Remix: POST dengan `video_id`
sumber + prompt/parameter baru; riwayat induk–remix tetap terhubung.
Bantuan AI: optimasi prompt via Responses API `gpt-4.1-mini`, judul
otomatis via Responses API, gambar awal hanya `gpt-image-1`.

## Alur UI (yang dicontoh untuk aplikasi sendiri)

1. Sidebar kiri "Library / Your generations": kartu riwayat (thumbnail,
   badge status, progress "Processing N%", Download/Remix/Retry/Refresh/
   Remove), Download all, overlay preview prev/next antar klip selesai.
2. Main: H1 "Sora API Demo"; kartu form berisi baris Remix-from-video-ID,
   textarea prompt (placeholder "Describe the scene you want Sora to
   create...") + thumbnail referensi, pill Add image / Model / Size
   (grup Portrait–Landscape) / Seconds / Versions, aksi Generate prompt,
   Generate image, Generate video.
3. Submit mengantre N versi, sidebar polling sampai completed, lalu
   preview/download/remix/retry tanpa pindah halaman.

Contoh README (OpenAI): prompt "A sweeping drone shot over neon-drenched
Kyoto at night", `sora-2-pro`, 8 dtk, Versions 3; remix "with a vintage
film grain feel".

## Adaptasi ke aplikasi sendiri

- Pertahankan pola server-proxy: validasi/sanitasi model-size-seconds di
  server (allowlist + fallback), normalisasi respons (status, progress
  0–100, download/thumbnail URL) sebelum ke UI.
- Tangani job failed/timeout, biaya per generate (Versions 4 = 4× biaya),
  dan kedaluwarsa URL unduhan — unduh/simpan segera.
- Gambar input saat retry/remix harus dipilih ulang manual (app memberi
  peringatan khusus untuk ini).
- Kebijakan konten Video API tetap berlaku meski kode MIT.

## Jebakan

- Menganggap clone repo = punya akses/kuota Sora. Tidak.
- Kunci API di frontend / ter-commit.
- Size tidak valid untuk model diam-diam disanitasi ke default —
  tampilkan size efektif ke user.
- Harga per detik tidak diverifikasi di dossier; cek halaman harga
  OpenAI sebelum produksi.

## Sumber + atribusi

- Repo: https://github.com/openai/openai-sora-sample-app (OpenAI, MIT)
- Panduan: https://platform.openai.com/docs/guides/video-generation
