# Deep Dive — Repositori openai-fm

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **1:1 dengan deviasi
tercatat** (demo = peta arsitektur repo asli yang bisa dijelajahi +
generator snippet setia `codeSnippet.ts`; bukan menjalankan Next.js/API).

## Sumber yang benar-benar dibuka
- Clone dangkal `openai/openai-fm` @ `434b7f7622900c7341bfe9f9737858fcfc310e8f`
  (2025-12-04), 2,5 MB [VERIFIED]. README, package.json, LICENSE,
  .env.example, seluruh pohon `src/` (34 file) dibaca/digrep.

## Stack persis [VERIFIED package.json]
Next.js 15.3.6 (`next dev --turbopack`), React 19.0.0, TypeScript 5,
Tailwind CSS 4 (@tailwindcss/postcss), zustand 5.0.3 + immer 10.1.1,
wavesurfer.js 7.9.1, CodeMirror (@uiw/react-codemirror 4.23.10 +
lang-javascript/python), Radix UI (icons/switch/toast), react-hook-form
7.54.2, lz-string 1.5.0, clsx, @vercel/postgres 0.10.0. Versi paket
`0.1.0`, `private: true`.

## Arsitektur asli [VERIFIED dari kode]
- `src/app/page.tsx` → `ClientDynamicTTS` → `dynamic(TTSPage, {ssr:false})`:
  seluruh UI client-only.
- `src/lib/store.ts`: zustand+immer, state `{voice, input, inputDirty,
  prompt, codeView, selectedEntry, librarySet, latestAudioUrl}`; saat load
  mengambil set library acak; bila ada `#hash`, fetch `/api/share?hash=`
  untuk memulihkan input/prompt/voice.
- `src/lib/library.ts` (273 baris): `LIBRARY` 29 entri "vibe"
  `{name,input,prompt,voice}` (Calm, Dramatic, …), `VOICES` 11 suara
  (alloy, ash, ballad, coral, echo, fable, onyx, nova, sage, shimmer,
  verse — tanpa cedar/marin), `DEFAULT_VOICE="coral"`,
  `getRandomLibrarySet(5)`. `TTSPage` menandai suara ekspresif
  ash/ballad/coral/sage/verse dengan bintang.
- `src/app/api/generate/route.ts`: GET (streaming putar) + POST (unduh).
  Memotong input & prompt ke **1000 karakter** (`MAX_INPUT_LENGTH/
  MAX_PROMPT_LENGTH`), validasi voice terhadap `VOICES` (400 bila invalid),
  proxy server-side ke `POST https://api.openai.com/v1/audio/speech`
  model `gpt-4o-mini-tts`, `instructions` hanya bila prompt non-kosong,
  `response_format` = `wav` untuk engine Blink, `mp3` selainnya,
  `Content-Disposition: inline; filename="openai-fm-<voice>-<vibe>.<ext>"`,
  `Cache-Control: no-cache`. Kunci dari `process.env.OPENAI_API_KEY`
  (server saja).
- `src/app/api/share/route.ts`: POST simpan `{input,prompt,voice}` ke
  Postgres (`@vercel/postgres` `sql`), GET ambil by hash. Opsional —
  tanpa DB hanya fitur share yang mati [VERIFIED README].
- `src/lib/codeSnippet.ts`: generator snippet py (AsyncOpenAI +
  LocalAudioPlayer, pcm streaming), js (openai + playAudio), curl
  (`| ffplay -i -`, wav) — semua model `gpt-4o-mini-tts`.
- Komponen: TTSPage (Board/DevMode), PlayButton, DownloadButton,
  ShareButton/Dialog, CodeCopyButton, ui/{Block,Button,DevMode,Footer,
  Header,Icons,Switcher,BrowserNotSupported}; hooks useAudioClip,
  useBodyScrollable, useCopiedDelay, useServiceWorker (service worker
  wajib — tanpa itu muncul BrowserNotSupported; `public/worker-<hash>.js`).
- `.env.example` hanya berisi variabel `POSTGRES_*`; `OPENAI_API_KEY`
  disebut di README tetapi **tidak ada di .env.example** [VERIFIED —
  jebakan setup nyata].
- README memperingatkan: deploy publik = Anda menanggung pemakaian kunci
  API Anda. Tidak ada auth/rate-limit di route generate [VERIFIED dari
  kode route].

## Lisensi
MIT, Copyright 2025 OpenAI [VERIFIED LICENSE]. Kode bebas dipakai ulang
dengan atribusi; panggilan Speech API tetap berbayar.

## Parameter terukur di demo
Pohon file asli (34 file src + root), peran tiap node, alur
Board→store→/api/generate→OpenAI dan share→Postgres, batas 1000/1000,
11 suara + 5 ekspresif, 29 vibe, aturan wav/mp3 per engine, generator
snippet curl/py/js mengikuti pola codeSnippet.ts.

## Deviasi dari 1:1 + alasan
- Tidak menjalankan `npm install`/dev server/API (butuh kunci + biaya).
  Demo audit 2026-12-15: Board interaktif meniru identitas/token repo
  (PLAY simulasi lokal berlabel, teks vibe orisinal) + peta arsitektur +
  snippet. Bukan audio/API asli.
- Teks vibe contoh tidak disalin (29 prompt panjang milik OpenAI);
  demo memakai contoh Bahasa Indonesia pendek orisinal.

## Tidak terverifikasi
- Perilaku situs live openai.fm saat ini vs commit ini: fetch teks live
  gagal 429 pada audit dan tidak diulang; pembanding visual memakai
  screenshot resmi repo `public/screenshot.jpg` + halaman GitHub repo.
- Biaya API per request.

Atribusi: OpenAI — https://github.com/openai/openai-fm · demo live
https://openai.fm
