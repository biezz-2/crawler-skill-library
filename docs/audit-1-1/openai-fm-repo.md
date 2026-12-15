# Audit 1:1 — openai-fm-repo

Tanggal audit: 2026-12-15. Slug ini saja; `data/catalog.json` tidak disentuh,
tidak commit, tidak beli/daftar/gated.

## Bukti yang benar-benar diperiksa

- `research/openai-fm-repo.md`, `skills/openai-fm-repo/SKILL.md`,
  `example.svg`, `demos/openai-fm-repo/index.html` dibaca penuh.
- Sumber sah: clone dangkal `openai/openai-fm` @
  `434b7f7622900c7341bfe9f9737858fcfc310e8f` (sama dengan dossier),
  halaman GitHub repo dibuka (MIT, commit sama), `package.json`,
  `library.ts`, `store.ts`, `codeSnippet.ts`, route generate/share,
  `globals.css`, `layout.tsx`, `.env.example` diverifikasi programatik:
  29 vibe, 11 suara, default coral, 5 ekspresif, MAX 1000/1000,
  model `gpt-4o-mini-tts`, wav Blink/mp3 selainnya.
- Fetch teks live openai.fm gagal 429 dan tidak diulang sesuai instruksi
  sistem. Pembanding visual: screenshot resmi repo
  `public/screenshot.jpg` (MIT) + screenshot halaman GitHub.
- Screenshot 1200x800 di `docs/screenshots/audit-1-1/`:
  `openai-fm-repo-sumber.png` (Board resmi repo),
  `openai-fm-repo-sumber-github.png`, `openai-fm-repo-hasil-sebelum.png`,
  `openai-fm-repo-hasil.png`, `openai-fm-repo-hasil-mobile.png` (390x844).
  Screenshot sumber diambil headless lewat proxy egress lokal; sertifikat
  proxy diabaikan hanya untuk tangkapan publik ini.

## Perbedaan ditemukan

1. **Visual demo lama generik**: krem editorial + serif + merah bata,
   tidak menyerupai Board sumber (abu `#ececec`, JetBrains Mono, kartu
   putih taktil, LED oranye, PLAY `#ff4a00`). Screenshot sebelum vs
   sumber membuktikannya.
2. **Pohon file kurang 6**: demo/dossier menyebut 28/32 file; `src/`
   asli 34 file. Hilang: `globals.css`, `tmp.middleware.ts`, dan 4
   `*.module.css` di `components/ui/`.
3. **SKILL.md baris setup rusak**: kalimat `.env` terpotong dan backtick
   tidak tertutup.
4. `example.svg` templat generik cokelat, bukan identitas Board.

## Perbaikan dilakukan

- Demo dibangun ulang: Board interaktif persis identitas sumber
  (token `#ececec`/`#222`/`#ff4a00` dari `globals.css`, JetBrains Mono,
  grid 11 voice + shuffle, 5 vibe acak dari 29 nama asli + regen,
  SCRIPT/PROMPT textarea + hitungan karakter, waveform, bar
  DOWNLOAD/SHARE/PLAY abu/hitam/oranye), lalu peta arsitektur, fakta,
  pohon 34 file, dan generator snippet py/js/curl yang terhubung ke
  state Board. Teks script/prompt 29 vibe ditulis orisinal Bahasa
  Indonesia, tidak menyalin `library.ts`.
- PLAY = simulasi lokal berlabel jelas (animasi waveform + alur request
  6 node), tanpa audio/API/kunci. DOWNLOAD mengunduh snippet .txt,
  SHARE menyalin tautan hash lokal voice/vibe; hash dipulihkan saat load
  (termasuk vibe di luar set acak). Semua dilabeli bedanya dari repo asli.
- Dossier dikoreksi 32 → 34 file; SKILL.md setup `.env` diperbaiki +
  token visual dicatat. `example.svg` diganti cover Board.
- `demos/openai-fm-repo/screenshot.png` diregenerasi dari frame hasil.
- Tes headless: 11 voice, 5 vibe, 34 file, default coral terpilih;
  hash `#sage/Noir Detective` memulihkan voice dan snippet berisi sage;
  PLAY selesai dengan status simulasi. JS `node --check` lolos,
  validator repo 0 error, 22 unit test lolos.

## Deviasi tersisa (tercatat, jujur)

- Tidak menjalankan Next.js/API (butuh kunci + biaya); tidak ada audio
  asli, service worker, Postgres share, atau CodeMirror.
- Teks vibe orisinal, bukan 29 prompt OpenAI.
- Situs live openai.fm tidak dibandingkan frame-per-frame (429 di atas).

## Vonis

**1:1 dengan deviasi tercatat** — identitas visual Board, stack, arsitektur,
angka, dan pola snippet cocok dengan repo @ 434b7f7; medium audio/API
diganti simulasi berlabel. Bukan terverifikasi penuh. Saran katalog
(tidak diedit di sini): tidak ada perubahan wajib.
