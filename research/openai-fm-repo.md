# Deep Dive — Repositori openai-fm

Tanggal riset: 2026-12-15 (WIB), dibangun ulang gelombang 2 video
2026-12-16. Status fidelitas: **1:1 dengan deviasi tercatat** (demo =
permukaan Board/DevMode/Footer persis material repo + dossier jejak
request/store/parameter/pohon src di bawahnya; bukan menjalankan
Next.js/API, PLAY simulasi lokal berlabel).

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

## Kejanggalan repo yang ditemukan gelombang 2 [VERIFIED dari kode]
- Field `voice` tiap entri vibe tidak pernah dipakai: `handlePresetSelect`
  dan inisialisasi store hanya menyetel input+prompt+selectedEntry.
- id textarea tertukar di `TTSPage.tsx`: prompt ber-id `input`, script
  ber-id `prompt`.
- PlayButton tidak mengirim `vibe`; service worker meneruskan
  `vibe=null` ke FormData, filename stream bisa berakhir `-null.wav`.
  DownloadButton mengirim vibe dengan benar.
- Format isi ditentukan engine Blink (route), ekstensi nama file
  unduhan hanya cek Google Chrome (DownloadButton): Edge/Brave dapat
  isi wav bernama `.mp3`.
- Service worker mencegat GET `/api/generate`, mengubahnya jadi POST
  FormData, lalu mengirim blob balik via pesan `ADD_TO_CACHE` untuk
  unduhan; waveform tombol PLAY = 5 batang amplitudo AnalyserNode
  fftSize 256 (acak di Safari/iOS), bukan wavesurfer.js.

## Audit demo lama (sebelum gelombang 2) — jujur
Bukan AI slop total: token warna/font dan struktur Board sudah benar.
Tapi permukaannya menyimpang: logo teks system-ui + sublabel oranye
karangan, glyph ⇄/↻/✦ menggantikan ikon SVG 36px, hover-lift karangan
(repo hanya transisi bayangan), tile berborder radius salah, grid voice
tetap 12 kolom, textarea bisa di-resize + penghitung di bawah kedua
kotak, tanpa maxLength 999/Reset/dialog share, strip waveform karangan
di atas tombol (aslinya 5 batang di dalam tombol PLAY), footer tidak
fixed-blur, toggle dev hanya scroll ke snippet tema gelap (aslinya
DevMode menggantikan Board, editor terang 563px, default Python).
Separuh bawahnya kartu/flow/fakta templat generik.

## Demo gelombang 2 (2026-12-16)
- Permukaan 1:1 dari material repo @ `434b7f7` yang sama (clone ulang
  terverifikasi commit identik): token globals.css, bayangan berlapis
  Button.module.css 5 warna, ikon SVG Icons.tsx + logo Header.tsx
  (25/25 path terverifikasi identik programatik), Switcher 42×25,
  Block uppercase+hairline, grid voice col-span 4/3/2/1 + aspect
  4/3→2/1→2.5/1→square, vibe grid 2/3/2/3, textarea #f3f3f3
  shadow-textarea maxLength 999, penghitung script di dalam kotak,
  Reset saat inputDirty, footer fixed blur (Download #6a6a6a / Share
  #222 / Play #ff4a00, label sembunyi <md), DevMode editor 563px tema
  terang fmTheme tab Python/JavaScript/cURL, dialog share gaya Radix,
  bunyi klik sintetis pengganti pressed/click.wav.
- Interaktif persis perilaku store: pilih/shuffle voice, 5 vibe acak +
  regenerate (script editan tak ditimpa, prompt selalu), edit prompt
  melepas selectedEntry, PLAY Busy→waveform 5 batang→Stop + jejak
  request 8 langkah, pemilih engine Chrome/Edge-Brave/Safari-Firefox
  untuk keputusan wav/mp3 + mismatch nama file, cermin state store.ts
  langsung, pohon src 34 file + peran + jumlah baris, parameter nyata,
  jebakan repo. Set vibe awal ditetapkan menyerupai screenshot resmi
  repo (Gourmet Chef dkk, Coral) agar bisa dibandingkan; sesudahnya
  acak. Nama 29 vibe + field voice persis library.ts; teks orisinal BI.
- Bukti: `docs/screenshots/video-gelombang2/openai-fm-repo/` —
  sebelum-desktop-1200x800, sumber-screenshot-repo-1440,
  banding-sumber-vs-sesudah, sesudah-desktop-1440x900 (= 
  demos/openai-fm-repo/screenshot.png), devmode py/js/curl, play
  busy/stop, share-dialog, dossier jejak/bawah, mobile 390×844.
  Uji CDP headless: 11 voice/5 vibe, dirty+Reset, trace mismatch
  Edge, Busy→Stop, DevMode ganti Board, snippet py/js/curl, dialog
  share, overflow 0 di 390/360, tanpa error konsol. MP4 tidak dibuat:
  gerakannya hanya state tombol, sudah terbukti screenshot.

## Deviasi dari 1:1 + alasan
- Tidak menjalankan `npm install`/dev server/API (butuh kunci + biaya;
  clone hanya dibaca sebagai teks). PLAY/DOWNLOAD/SHARE simulasi lokal
  berlabel: DOWNLOAD menghasilkan manifest request JSON (bukan audio),
  SHARE mengkode state ke #hash lokal (bukan Postgres UUID).
- Teks vibe contoh tidak disalin (29 prompt panjang milik OpenAI);
  demo memakai teks Bahasa Indonesia orisinal, struktur prompt
  Affect/Personality+Tone+Pacing meniru pola library.ts.
- Header diterjemahkan Bahasa Indonesia + baris catatan oranye
  simulasi; dossier di bawah Board adalah tambahan CSL dalam bahasa
  visual repo yang sama, bukan bagian permukaan aslinya.

## Tidak terverifikasi
- Perilaku situs live openai.fm saat ini vs commit ini: fetch teks live
  gagal 429 pada audit dan tidak diulang; pembanding visual memakai
  screenshot resmi repo `public/screenshot.jpg` + halaman GitHub repo.
- Biaya API per request.

Atribusi: OpenAI — https://github.com/openai/openai-fm · demo live
https://openai.fm
