# Dossier: openai-fm

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(UI, token, data suara/vibe, dan alur dari kode sumber asli; audio model tidak
bisa direplikasi tanpa API key; belum dibandingkan screenshot live karena
screenshot di luar cakupan tugas ini).

## Sumber yang benar-benar dibuka

- https://openai.fm/ — dibuka 2026-12-15 via fetch teks: judul "OpenAI.fm",
  tagline "An interactive demo for developers to try our latest text-to-speech
  model, GPT-4o mini TTS, in the OpenAI API.", tautan "Start building"
  [VERIFIED]. (Cek lama katalog: 429 Vercel Security Checkpoint — fetch kali
  ini berhasil, jadi situs hidup [VERIFIED].)
- https://github.com/openai/openai-fm — clone dangkal `--depth 1` ke /tmp,
  HEAD `434b7f7` (2025-12-04, "update dependencies"). Dibaca sebagai teks:
  README, LICENSE, package.json, `src/components/TTSPage.tsx`,
  `src/app/globals.css`, `src/app/layout.tsx`, `src/lib/library.ts`,
  `src/lib/store.ts`, `src/lib/codeSnippet.ts`, `src/components/ui/*`
  (Button.module.css, Block, Header, Footer, Switcher), `PlayButton.tsx`,
  `src/app/api/generate/route.ts` [VERIFIED]. Kode kloningan **tidak
  dijalankan/diinstal** (gagal cek risiko eksekusi runtime; hanya dibaca).

## Bahan persis + versi + bukti

| Bahan | Versi/peran | Bukti |
|---|---|---|
| Next.js | ^15.3.6, App Router, turbopack dev | package.json [VERIFIED] |
| React / React DOM | ^19.0.0 | package.json [VERIFIED] |
| Tailwind CSS | ^4 (@tailwindcss/postcss) | package.json + globals.css `@import "tailwindcss"` [VERIFIED] |
| Model TTS | `gpt-4o-mini-tts` via `POST https://api.openai.com/v1/audio/speech` | api/generate/route.ts + codeSnippet.ts [VERIFIED] |
| zustand + immer | ^5.0.3 / ^10.1.1, store global | package.json, lib/store.ts [VERIFIED] |
| Radix UI (switch/toast/icons) | radix-ui ^1.1.3 | package.json, Switcher.tsx [VERIFIED] |
| CodeMirror (@uiw) | ^4.23.10, editor dev mode | package.json [VERIFIED] |
| wavesurfer.js | ^7.9.1 (terdaftar; waveform Play digambar manual dari AnalyserNode) | package.json, PlayButton.tsx [VERIFIED] |
| @vercel/postgres | ^0.10.0, fitur Share (tabel `shares`) | README + api/share/route.ts [VERIFIED] |
| JetBrains Mono 400 | next/font/google, satu-satunya font UI | layout.tsx [VERIFIED] |
| Suara (11) | alloy, ash, ballad, coral, echo, fable, onyx, nova, sage, shimmer, verse; default **coral** | library.ts `VOICES`, `DEFAULT_VOICE` [VERIFIED] |
| Suara ekspresif (bintang) | ash, ballad, coral, sage, verse | TTSPage.tsx `EXPRESSIVE_VOICES` [VERIFIED] |
| Preset "vibe" (29) | Calm, Dramatic, Fitness Instructor, Sincere, Sympathetic, Serene, Sports Coach, Medieval Knight, Patient Teacher, Connoisseur, Emo Teenager, Santa, Bedtime Story, Robot, Friendly, Gourmet Chef, Old-Timey, Smooth Jazz DJ, Auctioneer, Mad Scientist, True Crime Buff, Professional, Cowboy, Chill Surfer, Pirate, NYC Cabbie, Cheerleader, Noir Detective, Eternal Optimist | library.ts [VERIFIED] |
| Batas teks | textarea maxLength 999; API memotong input & prompt ke 1000 char | TTSPage.tsx, route.ts `MAX_*_LENGTH` [VERIFIED] |
| Format audio | wav untuk Blink, mp3 selainnya; nama file `openai-fm-{voice}-{vibe}.{ext}` | route.ts [VERIFIED] |

Kontributor (README): Tyler Smith, Karolis Kosas, Justin Jay Wang, Bobby
Stocker, Jeff Harris, Romain Huet, David Weedon, Iaroslav Tverdokhlib, Adam
Walker (tim OpenAI) [VERIFIED].

## Prompt yang dibagikan (berkredit, MIT)

Inti produknya: parameter `instructions` pada Speech API mengarahkan gaya
tanpa mengubah naskah. Setiap preset = pasangan {input, prompt, voice}.
Struktur prompt yang berulang [VERIFIED dari library.ts]:

```
Voice Affect: …   Tone: …   Pacing: …   Emotion: …
Pronunciation: …  Pauses: …   (kadang: Emphasis / Identity / Delivery)
```

Contoh pendek verbatim (preset "Calm", suara sage) — awal prompt-nya:
"Voice Affect: Calm, composed, and reassuring; project quiet authority and
confidence." [VERIFIED]. Demo repo ini menyertakan 6 preset utuh (Calm,
Dramatic, Fitness Instructor, Sincere, Serene, Sympathetic) persis dari
library.ts di bawah lisensi MIT; 23 preset lain tidak disalin (cukup nama di
atas; ambil dari repo aslinya bila perlu).

Snippet dev mode (codeSnippet.ts) menghasilkan kode Python/JS/cURL dengan
`model="gpt-4o-mini-tts"`, `voice`, `input`, `instructions` [VERIFIED];
demo mereplikasi pola snippet itu dari state saat ini.

## Parameter desain/animasi terukur

- Token: `--background:#ececec`, `--foreground:#222`, `--primary:#ff4a00`,
  `--color-screen:#f3f3f3`, `--page-max-width:1300px`; gradien body
  `linear-gradient(to bottom right,#f8f8f8,#ececec 20%)` mulai breakpoint sm;
  seleksi teks primary/20 [VERIFIED globals.css].
- Tipografi: JetBrains Mono 400 untuk semuanya; `html{font-size:14px;
  line-height:130%}`; textarea 16px di mobile, 14px ≥md; footer 1.125rem
  [VERIFIED].
- Layout: padding halaman `px-5 pt-6 pb-32 md:pb-24`; header grid 12 kolom
  (logo span 2, deskripsi span 12→7→6, switcher span 10→3→4); blok
  Voice/Vibe/Script dengan judul uppercase `text-current/70` + garis 1px
  `foreground/8`, `mb-10`, isi `pt-3` [VERIFIED TTSPage/Header/Block].
- Grid suara: 12 kolom gap-3; sel span 4 (mobile) → 3 (sm) → 2 (md) → 1 (xl),
  jadi 11 suara + 1 tombol shuffle mengisi tepat satu baris di xl. Tile
  aspect 4/3 → 2/1 (sm) → 2.5/1 (lg) → 1/1 (xl, khusus suara), min-h 60px,
  max-h 100px, padding 12px, radius 6px [VERIFIED].
- Tombol skeuomorfik: bg `#f4f4f4`, tumpukan 8 lapis box-shadow inset+drop
  (nilai persis disalin ke demo), `transition:box-shadow .3s ease`; keadaan
  `:active`/`[data-selected]` = bayangan tertekan. Varian warna: primary
  `#ff4a00`, secondary `#222`, tertiary `#6a6a6a`, neutral `#aaa` (tombol
  shuffle/regenerate) [VERIFIED Button.module.css].
- LED indikator: 7×7px lingkaran di kiri-bawah tile (0.93rem), bg
  `rgba(0,0,0,.1)`, menyala `#ff4a00` saat terpilih, transisi .15s ease.
  Bintang ekspresif 12×12px di kanan-bawah (right 13px, bottom 10.5px)
  [VERIFIED].
- Grid vibe: 2 kolom → 3 (sm) → 2 (md) → 3 (lg); 5 preset acak + 1 tombol
  regenerate neutral; di bawahnya textarea instruksi rows=8. Script di kanan
  (flex-col → md:flex-row gap-3), textarea min-h 220px, penghitung karakter
  kanan-bawah opacity .3 (sembunyi di <sm), tautan "Reset" uppercase muncul
  bila naskah diubah dari preset [VERIFIED].
- Textarea: bg screen `#f3f3f3`, padding 16px, radius 8px, shadow inset
  `rgba(0,0,0,.15) 0 1px 2px inset, rgba(0,0,0,.08) 1px -2px 2px inset`,
  tanpa outline [VERIFIED].
- Footer tetap: fixed bottom, `background:#ececec70`, `backdrop-filter:
  blur(2rem)`, padding py-3 px-6, grid 3 kolom → 4 (sm) dengan Play span 2;
  border-top putih muncul saat halaman bisa di-scroll, transisi .2s.
  Tombol: Download (tertiary) · Share (secondary) · Play (primary); label
  uppercase hanya ≥md. Dev mode mengganti jadi Docs · Copy · Play
  [VERIFIED Footer.tsx/.module.css].
- Play: label Play → Busy (loading) → Stop (playing); waveform 5 batang
  2px lebar, jarak 6px, tinggi dari amplitudo AnalyserNode (fftSize 256,
  sampel tiap 100ms, `transition-all duration-150`); saat loading animasi
  `wave 1.2s cubic-bezier(0.37,0,0.63,1) infinite` dengan delay bertahap
  0.15s per batang; Safari/iOS memakai amplitudo acak [VERIFIED PlayButton].
- Switcher dev mode: track 42×25px radius 100px bg `rgba(0,0,0,.08)`, thumb
  21px bergeser translateX 2px→19px, keduanya transisi .25s ease, track
  menyala primary saat checked; klik memutar `/click.wav` [VERIFIED].
- Perilaku state: awal = set 5 vibe acak, entri pertama terpilih (input +
  prompt terisi), suara coral; memilih vibe tidak menimpa naskah yang sudah
  diedit (`inputDirty`); mengedit prompt melepas pilihan preset; ganti
  suara/vibe membatalkan audio terakhir; Share menyimpan {input,prompt,voice}
  ke Postgres lalu URL hash memuatnya kembali [VERIFIED store.ts/TTSPage].

## Lisensi

MIT, Copyright 2025 OpenAI [VERIFIED LICENSE + badge README]. Kode, preset,
dan prompt boleh dipakai ulang dengan menyertakan pemberitahuan lisensi.
Catatan: lisensi kode ≠ hak atas merek/logo OpenAI dan ≠ kuota API; pemakaian
Speech API tetap berbayar per penggunaan dan butuh API key sendiri (README
memperingatkan deploy publik = tanggung jawab biaya pemilik key) [VERIFIED].

## Deviasi demo dari 1:1 + alasan

1. **Audio bukan model**: tanpa API key (dilarang membelanjakan kredit),
   Play memakai Web Speech API browser (suara sistem, pitch/rate dipetakan
   dari suara+vibe) dengan fallback sintesis formant prosedural WebAudio;
   Download merender WAV prosedural offline (nama file pola asli). Ini
   deviasi terbesar — timbre 11 suara asli tidak direplikasi.
2. **Share tanpa database**: payload {voice,input,prompt} di-hash base64 ke
   URL, bukan Postgres + id pendek seperti aslinya.
3. **Wordmark teks** "OpenAI.fm" menggantikan logo SVG asli (merek dagang);
   ikon digambar ulang setara (shuffle/regenerate/download/share/play/code).
4. **6 dari 29 preset** disertakan utuh; sisanya cukup terdaftar di dossier.
5. Dev mode disederhanakan: snippet teks biasa (tanpa CodeMirror/syntax
   highlight), tab Python/JavaScript/cURL dipertahankan.
6. Teks header diterjemahkan + diberi keterangan rekonstruksi, dan ada baris
   atribusi di bawah papan (aslinya tidak ada) — demi kejujuran demo studi.
7. `click.wav` diganti klik osilator prosedural; waveform saat playing
   disimulasikan sinus (aslinya dari AnalyserNode audio asli), timing sama.

## Yang tidak terverifikasi

- Tampilan live persis hari ini vs kode HEAD 2025-12-04 [LIKELY sama; fetch
  teks hanya membuktikan judul/tagline].
- Harga/kuota `gpt-4o-mini-tts` saat ini — tidak dicek, jangan kutip angka.
- Apakah daftar suara API sudah bertambah (mis. marin/cedar) di luar 11 yang
  ada di repo [GUESS tidak diklaim].

## Audit 1:1 2026-12-15

Audit slug ini: `docs/audit-1-1/openai-fm.md` (bukti/perbedaan/perbaikan/
deviasi/vonis), screenshot hasil di `docs/screenshots/audit-1-1/
openai-fm-hasil.png` + `-hasil-mobile.png`. Status tetap **1:1 dengan
deviasi tercatat**, bukan terverifikasi penuh; lihat dokumen audit untuk
gap screenshot sumber dan perbaikan yang diterapkan.

## Gelombang 2 — 2026-12-16

Sumber dibuka ulang hari ini: fetch teks `https://openai.fm/` berhasil
(judul + tagline GPT-4o mini TTS + "Start building" [VERIFIED]); grid
Voice/Vibe tidak ter-render di fetch (aplikasi JS, subagent tanpa live
browser) sehingga tidak ada screenshot sumber yang diklaim. Repo
`openai/openai-fm` HEAD masih `434b7f7622900c7341bfe9f9737858fcfc310e8f`,
MIT [VERIFIED fetch GitHub 2026-12-16]. Docs resmi OpenAI kini menyebut
13 suara API (11 repo + marin + cedar; marin/cedar direkomendasikan) dan
deprecation `gpt-4o-mini-tts` shutdown 6 Januari 2027 [VERIFIED snippet
developers.openai.com]. Daftar suara grid live (Cedar/Marin menggantikan
Echo/Shimmer?) masih [UNVERIFIED]: sumber sekunder 2026 saling
bertentangan dan tidak ada tangkapan primer; demo mempertahankan daftar
repo. Parent/live-browser tetap wajib memotret grid Voice live sebelum
data suara diubah.

Vonis demo lama: **bukan AI slop** — token/layout skeuomorfik persis repo
dan interaksi nyata; kekurangan spesifiknya pool vibe 6/29, label
simulasi kurang terlihat, screenshot 1200×800 acak.

Perubahan gelombang 2 (`demos/openai-fm/index.html`, bukti
`docs/screenshots/video-gelombang2/openai-fm/PERBANDINGAN.md`):

1. Pool vibe kini 29 nama persis `library.ts`, tampil 5 + regenerate
   seperti asli. 6 preset verbatim MIT; **23 prompt+naskah sisanya
   ditulis ulang** mengikuti struktur berlabel asli (Voice Affect/Tone/
   Pacing/Emotion/Pronunciation/Pauses) — deviasi baru yang tercatat,
   bukan teks asli, ditandai di kode + atribusi demo.
2. Playback simulasi berlabel eksplisit: badge header "Simulasi lokal ·
   bukan audio gpt-4o-mini-tts", toast saat Play, aria-label tombol.
   Rate/pitch dipetakan per 29 persona vibe; Robot kontur nada datar;
   waveform jalur prosedural kini dari `AnalyserNode` asli (jalur Web
   Speech tetap sinus karena tidak bisa dianalisis).
3. Snippet dev mode diberi highlight string/keyword ringan (tetap tanpa
   CodeMirror). Navigasi panah keyboard di grid Voice/Vibe.
4. Parameter deterministik `?vibe=&voice=` (+ `?dev=1`, `?state=playing`
   untuk bukti) — deviasi kecil demi screenshot yang bisa direproduksi;
   tanpa parameter perilaku acak seperti asli.
5. Screenshot katalog baru 1440×900 deterministik (Calm/coral);
   bukti mobile 390×844, dev, playing di folder gelombang 2. Uji
   interaksi Chromium headless lulus (11 voice, library 29, klik/
   shuffle/regenerate/dirty-script/Reset/dev/cURL, tanpa overflow
   360/390px). MP4 tidak dibuat: papan kontrol statis, video lokal tidak
   menambah bukti fidelitas.

Deviasi lama yang tetap: audio bukan model; Share hash URL; wordmark
teks; Download WAV prosedural; header Bahasa Indonesia + atribusi.
Status tetap **1:1 dengan deviasi tercatat**, bukan terverifikasi penuh.
`data/catalog.json` tidak disentuh (entri masih basi: `partial`/429/
lisensi "Belum terverifikasi" — untuk parent), tidak commit/push/deploy.
