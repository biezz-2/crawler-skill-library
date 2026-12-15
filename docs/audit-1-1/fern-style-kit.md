# Audit 1:1 — fern-style-kit

Tanggal: 2026-12-15 WIB. Slug ini saja; `catalog.json` tidak diubah, tidak commit.

## Bukti dibuka
- Dossier `research/fern-style-kit.md`, skill `skills/fern-style-kit/SKILL.md`, demo `demos/fern-style-kit/index.html`.
- Kit lokal `~/workspace/deep-dive-browser/fern-kit/fern-style/` — inventaris + konstanta script saja yang dikutip (diringkas, isi kit tidak disalin ke repo): SKILL 34 baris, README 49, MASTER_PROMPT 50, references 58/138/77, scripts cards 312/assemble 82/pace 58/word_timings 20, requirements faster-whisper/cairocffi/pillow/numpy, examples 5 kartu + edit 20 shot/16 SFX, tanpa LICENSE.
- Sumber sah publik https://fernstyle.pages.dev/ dibuka 2026-12-15: klaim 10 video dipelajari, 148 wpm, 5 tipe kartu, naskah teruji, skill fern-style — cocok dossier. Tidak beli/daftar/follow baru.
- Screenshot hasil: `docs/screenshots/audit-1-1/fern-style-kit-hasil.png` (1200x900, Chromium headless lokal, dilihat visual). Screenshot sumber kit tidak dibuat: kit tanpa lisensi tertulis, menyalin tampilannya ke repo publik melanggar aturan ringkasan slug ini; pembanding sumber adalah konstanta terukur di bawah.

## Cocok [VERIFIED]
- `cards.py`: W,H,FPS=1920,1080,24; RED=(0.84,0.16,0.16); LAND=(0.80,0.80,0.78); SEA=(0.07,0.07,0.07); PAPER=(0.91,0.90,0.86); GREEN_TAPE=(0.66,0.78,0.55); pop 0,25 dtk.
- `assemble.py`: letterbox drawbox 60px, music_volume 0.20, clip_volume 0.16, sidechaincompress threshold=0.04 ratio=4, loudnorm I=-14 TP=-1.5 LRA=11, fps=24.
- 3 looks tanpa wajah, 5 tipe kartu, 148 kpm, pipeline 9 langkah di demo/skill/dossier konsisten.

## Perbedaan ditemukan + perbaikan diterapkan
1. Warna demo meleset dari konstanta kit: merah #d63a2a/#c22e1e/#c73a2c, selotip #a9c48c, kertas #ece5d3. Diperbaiki ke nilai persis konversi konstanta: merah #d62929, selotip #a8c78c, kertas #e8e6db.
2. Dossier menulis kamera kartu zoom 1,0→1,06 rata; kode sebenarnya per tipe 1,05–1,07 (route/region 1,07, evidence/title 1,06, dots 1,05). Dossier diperbaiki.
3. Visual hero lemah (teks+statistik saja). Ditambah strip tiga looks SVG prosedural orisinal (siluet merah tanpa wajah, patung pucat, peta kertas rute+pin) sesuai identitas kit; iterasi pertama berupa blob/egg ditolak sendiri dan diganti figur siluet/bust. Caption panel B sempat terklip, diperbaiki z-index+background.

## Deviasi tersisa
Bahasa Indonesia parafrase; tekstur/peta/figur prosedural bukan tekstur CC0/PD kit, geojson Natural Earth, atau still Nano Banana/Seedance; voice ID ElevenLabs tidak disalin; script kit tidak dijalankan end-to-end; klaim biaya "<$2" vs ±1.450 kredit belum terverifikasi.

## Vonis
**1:1 dengan deviasi tercatat** — sistem, konstanta, dan pipeline persis kit yang diaudit; medium visual prosedural karena lisensi. Bukan 1:1 terverifikasi penuh.
