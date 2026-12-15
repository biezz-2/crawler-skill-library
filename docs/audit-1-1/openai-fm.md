# Audit 1:1 — openai-fm

Tanggal audit: 2026-12-15. Slug saja; `data/catalog.json` tidak disentuh,
tidak commit.

## Batasan screenshot sumber

`browser.open` ke sumber sah slug ini gagal 2026-12-15 dengan 429
*upstream browser service* (bukan bukti situs sumber mati/menolak), dan
instruksi sistem melarang mengulang permintaan yang sama lewat tool lain.
Subagent ini juga tidak punya live browser. Jadi screenshot **hasil**
ditangkap lokal hari ini (Chromium headless, file demo sendiri), sedangkan
screenshot **sumber** eksternal masih harus ditangkap parent/live-browser
agent pada URL + keadaan persis di bagian vonis. Tidak ada screenshot
sumber yang dipalsukan dari render dossier. Tidak ada beli/daftar/gated/
salin berbayar dalam audit ini.

## Bukti yang benar-benar dibuka

- `research/openai-fm.md` (dossier: situs + repo MIT HEAD `434b7f7`
  2025-12-04 dibaca penuh, token/parameter terukur), `skills/openai-fm/
  SKILL.md`, `demos/openai-fm/index.html` teks penuh, screenshot lama dan
  baru dilihat.
- Pencarian web 2026-12-15 mengoroborasi: demo resmi GPT-4o mini TTS,
  11 suara + shuffle, 5 vibe tampil + regenerate, instruksi vibe bisa
  diedit, Download/Share/Play. **Konflik belum terverifikasi:** sebagian
  situs pihak ketiga (kualitas rendah, saling bertentangan) menyebut
  daftar live kini memuat Cedar/Marin menggantikan Echo/Shimmer; situs
  lain menyebut daftar repo lama. Tanpa tangkapan primer live, daftar
  repo HEAD dipertahankan dan skill kini memberi peringatan cek ulang —
  jangan kutip daftar ini sebagai daftar hari ini sebelum parent
  memotret grid Voice live.
- Hasil: `docs/screenshots/audit-1-1/openai-fm-hasil.png` (1440×1000,
  grid Voice 11+shuffle satu baris di xl, Coral terpilih LED oranye,
  bintang ekspresif, Vibe/Script, footer Download/Share/Play) dan
  `openai-fm-hasil-mobile.png` (390×844). Screenshot katalog
  `demos/openai-fm/screenshot.png` diperbarui 1200×800.

## Perbedaan sumber vs hasil + perbaikan

1. **Header tidak menyebut model.** Tagline sumber menyebut GPT-4o mini
   TTS; demo lama hanya “model text-to-speech terbaru”. Diperbaiki:
   header kini menyebut GPT-4o mini TTS + alur pilih suara/vibe/dengar,
   tetap dengan keterangan rekonstruksi tanpa API key.
2. **Waveform loading hanya opacity.** Dossier: 5 batang 2px, animasi
   `wave 1.2s cubic-bezier(.37,0,.63,1)` delay 0,15 dtk/batang. Demo
   lama mengedipkan opacity pada tinggi tetap 20%. Diperbaiki ke animasi
   tinggi 18%→88% + opacity, timing sama.
3. **Reset mati setelah prompt diedit.** Mengedit prompt melepas
   `state.entry`, lalu tombol Reset (masih tampil bila naskah dirty)
   tidak melakukan apa-apa. Diperbaiki dengan `lastEntry` sebagai acuan
   reset/dirty.
4. **LED terpilih kurang terbaca** di screenshot; ditambah glow oranye
   halus. Token lain tidak diubah: `#ececec/#222/#ff4a00/#f3f3f3`,
   max-width 1300, JetBrains Mono, tile aspect/breakpoint, shadow
   skeuomorfik 8 lapis, switcher 42×25 thumb 21px 2→19px, textarea
   999 char, footer blur — semua cocok dossier.
5. **`example.svg` generik** (lingkaran gelap template) diganti grid
   Voice skeuomorfik + LED/bintang + panel Vibe/Play oranye sesuai
   identitas sumber.
6. Katalog basi (tidak diedit sesuai instruksi, untuk parent):
   `verification: partial`, `http_status: 429`, `license: Belum
   terverifikasi`, deskripsi “isi langsung tidak terverifikasi” —
   dossier sudah memverifikasi situs hidup + repo MIT.

## Deviasi yang tetap (tercatat, bukan disembunyikan)

Audio Web Speech/prosedural bukan `gpt-4o-mini-tts` (tanpa API key/
kredit); Download selalu WAV prosedural (asli wav/mp3 per browser);
Share hash URL bukan Postgres; wordmark teks bukan logo SVG; 6 dari 29
preset utuh; dev mode snippet teks tanpa CodeMirror; teks header
terjemahan + baris atribusi; klik osilator bukan `click.wav`; waveform
playing sinus simulasi bukan AnalyserNode. Rinci di dossier.

## Vonis

**1:1 dengan deviasi tercatat** untuk UI/token/data/alur dari repo MIT;
bukan “1:1 terverifikasi penuh”. Yang masih wajib parent: screenshot
sumber https://openai.fm/ 1440×1000 keadaan awal + mode developer, dan
konfirmasi daftar suara live (Echo/Shimmer vs Cedar/Marin) dari tangkapan
itu sebelum mengubah data suara. Validator repo 0 error, 22 tes lulus.
