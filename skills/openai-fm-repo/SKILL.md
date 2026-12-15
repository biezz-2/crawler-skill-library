---
name: openai-fm-repo
description: Kode sumber openai.fm (MIT) — demo interaktif OpenAI Speech API berbasis Next.js 15/React 19/zustand; pelajari arsitektur Board, store, route proxy /api/generate, share Postgres, dan generator snippet sebelum mengadaptasi.
---

# Repositori openai-fm

## Kapan dipakai
Membangun halaman audition suara/TTS internal dengan pola yang sudah
terbukti: pilih suara + vibe, edit teks & instruksi, putar/unduh hasil,
lihat snippet kode py/js/curl, bagikan tautan. Bukan produk produksi —
tidak ada auth/rate-limit bawaan.

## Stack persis [VERIFIED package.json @ 434b7f7]
Next.js 15.3.6 (turbopack), React 19, TypeScript 5, Tailwind 4,
zustand 5 + immer, wavesurfer.js 7.9.1, CodeMirror, Radix UI,
@vercel/postgres. `npm install` lalu `npm run dev` → localhost:3000.

## Arsitektur yang perlu ditiru/dipahami
- `src/app/page.tsx` → dynamic import `TTSPage` dengan `ssr:false`
  (client-only; service worker wajib, tanpanya UI menolak jalan).
- `src/lib/store.ts`: zustand+immer `{voice,input,inputDirty,prompt,
  codeView,selectedEntry,librarySet,latestAudioUrl}`; `#hash` memulihkan
  sesi dari `/api/share`.
- `src/lib/library.ts`: 29 vibe `{name,input,prompt,voice}`, 11 suara
  (tanpa cedar/marin), default `coral`; suara ekspresif ash/ballad/
  coral/sage/verse ditandai bintang di UI.
- `src/app/api/generate/route.ts`: proxy server-side ke
  `POST https://api.openai.com/v1/audio/speech`, model
  `gpt-4o-mini-tts`; input+prompt dipotong 1000 karakter; voice
  divalidasi (400 bila invalid); format `wav` untuk Blink, `mp3`
  selainnya; nama file `openai-fm-<voice>-<vibe>.<ext>`.
- `src/app/api/share/route.ts`: simpan/ambil `{input,prompt,voice}` di
  Postgres; opsional, tanpa DB hanya share yang mati.
- `src/lib/codeSnippet.ts`: snippet py/js/curl dari state yang sama.

## Setup yang benar
1. `git clone https://github.com/openai/openai-fm.git`
2. Buat `.env` berisi `OPENAI_API_KEY=` diikuti kunci Anda. Variabel ini
   **tidak ada di `.env.example`** (isinya hanya `POSTGRES_*`); tambahkan manual.
3. `npm install && npm run dev`.
4. Kunci hanya di server (route handler), jangan pernah ke frontend.

## Jebakan umum
- Deploy publik tanpa auth = siapa pun membakar kuota kunci Anda
  (peringatan eksplisit di README). Tambah auth + rate-limit sendiri.
- Batas 1000 karakter repo ini jauh di bawah batas API 4096 — sesuaikan
  bila mengadaptasi untuk narasi panjang.
- Token visual Board persis repo: latar `#ececec`, teks `#222`, aksen
  `#ff4a00`, JetBrains Mono, kartu putih taktil + LED oranye untuk pilihan.
- Lisensi MIT kode tidak menghapus biaya/ketentuan Speech API.
- Daftar suara repo tertinggal dari API (cedar/marin belum ada).

## Lisensi
MIT, Copyright 2025 OpenAI — pakai ulang dengan atribusi.

## Sumber
- https://github.com/openai/openai-fm · live https://openai.fm
- Dossier: `research/openai-fm-repo.md`. Demo peta arsitektur:
  `demos/openai-fm-repo/index.html`.
