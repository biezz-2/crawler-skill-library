# Bukti banding gelombang 2 — openai-fm (2026-12-16)

## Sumber yang benar-benar dibuka hari ini

- `https://openai.fm/` via fetch teks publik (tanpa login/bayar): judul
  "OpenAI.fm", tagline "An interactive demo for developers to try our latest
  text-to-speech model, GPT-4o mini TTS, in the OpenAI API.", tautan
  "Start building" [VERIFIED fetch 2026-12-16]. Grid Voice/Vibe tidak
  ter-render di fetch teks (aplikasi JS), jadi tidak ada screenshot sumber
  yang diklaim di folder ini — subagent ini tidak punya live browser.
- `https://github.com/openai/openai-fm` via fetch: HEAD masih
  `434b7f7622900c7341bfe9f9737858fcfc310e8f`, MIT, 2 commit [VERIFIED
  2026-12-16]. Token/layout/data demo diturunkan dari repo ini (dossier
  `research/openai-fm.md` membaca kode sumbernya 2026-12-15).
- Pencarian web 2026-12-16: docs resmi OpenAI (developers.openai.com)
  menyebut 13 suara API (11 repo + marin + cedar, marin/cedar
  direkomendasikan) dan deprecation `gpt-4o-mini-tts` shutdown
  6 Januari 2027 [VERIFIED dari snippet docs resmi]. Apakah grid live
  openai.fm kini menampilkan Cedar/Marin menggantikan Echo/Shimmer:
  sumber sekunder saling bertentangan (sebagian daftar Cedar/Marin,
  sebagian Echo/Shimmer, satu mengakui tidak mengecek live) —
  [UNVERIFIED], demo mempertahankan daftar repo sampai ada tangkapan
  primer live oleh parent/live-browser.

## Vonis demo lama: bukan AI slop

Demo lama sudah memakai token persis repo (`#ececec/#222/#ff4a00/#f3f3f3`,
max-width 1300, JetBrains Mono, tile skeuomorfik 8 lapis shadow, LED 7px,
bintang ekspresif, switcher 42×25, footer blur Download/Share/Play) dan
interaksi nyata (voice picker, shuffle, vibe, dirty-script, dev snippet,
Web Speech/prosedural). Kekurangannya spesifik, bukan templat generik:
pool vibe hanya 6 dari 29, label simulasi hanya di header/atribusi,
screenshot katalog 1200×800 dengan vibe acak, waveform playing sinus
murni, snippet tanpa highlight.

## Perbaikan gelombang 2 (file ini + demo)

| Aspek | Sumber asli | Demo lama | Demo gelombang 2 |
|---|---|---|---|
| Voice grid | 11 suara + shuffle, LED oranye, bintang ekspresif | sama (daftar repo) | sama; navigasi panah keyboard ditambah |
| Vibe pool | 29 preset, tampil 5 + regenerate | 6 preset | 29 nama persis; 6 verbatim MIT + 23 prompt/naskah ditulis ulang berstruktur sama (deviasi tercatat) |
| Playback | audio `gpt-4o-mini-tts` via API | Web Speech/prosedural, label di header | simulasi lokal berlabel badge header + toast + aria-label; rate/pitch per vibe (29 persona), Robot kontur datar; waveform prosedural dari AnalyserNode asli |
| Dev mode | snippet Python/JS/cURL, footer Docs/Copy/Play | teks polos | highlight string/keyword ringan (tanpa CodeMirror, deviasi tetap) |
| Share/Download | Postgres id pendek; wav/mp3 per browser | hash URL; WAV prosedural | sama (deviasi tercatat) |
| Screenshot | — | 1200×800 acak | 1440×900 deterministik (`?vibe=Calm&voice=coral`) |

## Bukti di folder ini

- `hasil-1440x900.png` — keadaan awal deterministik Calm/coral
  (identik `demos/openai-fm/screenshot.png`).
- `hasil-mobile-390x844.png` — mobile, tanpa overflow horizontal
  (diuji juga 360px: `scrollWidth <= innerWidth`).
- `hasil-dev-1440x900.png` — mode developer (`?dev=1`), snippet Python
  ter-highlight, footer Docs/Copy/Play.
- `hasil-playing-1440x900.png` — keadaan playing (`?state=playing`,
  parameter bukti; waveform 5 batang + label Stop).
- Uji interaksi Chromium headless (salinan demo + skrip klik otomatis,
  390px): 11 voice, 5 vibe tampil, library 29, klik voice/shuffle/
  regenerate mengubah state, dirty-script dipertahankan saat ganti vibe,
  Reset memulihkan, edit prompt melepas pilihan, dev mode + snippet
  cURL benar, overflowX=false. Semua lulus 2026-12-16.
- MP4: tidak dibuat — permukaan sumber adalah papan kontrol statis;
  keadaan playing terbukti dari screenshot + uji interaksi, video lokal
  tidak menambah bukti fidelitas.

## Deviasi yang tetap

Audio bukan model (tanpa API key/kredit); 23 prompt vibe bukan verbatim;
Share hash URL bukan Postgres; wordmark teks bukan logo SVG; dev mode
tanpa CodeMirror; teks header Bahasa Indonesia + badge/atribusi;
daftar suara live Cedar/Marin vs Echo/Shimmer belum terverifikasi primer.
