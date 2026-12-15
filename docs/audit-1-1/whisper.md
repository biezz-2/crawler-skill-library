# Audit 1:1 — whisper

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (tabel model,
sintaks CLI, dan format output persis sumber; inferensi model tidak
dijalankan di browser).

## Bukti
- Sumber sah dibuka ulang: https://github.com/openai/whisper (fetch teks
  resmi), commit `86098128c0b4f24f0e2aa2994de830614b474227`, MIT.
  Tidak beli/daftar.
- Dossier/demo/skill dibaca: `research/whisper.md`,
  `demos/whisper/index.html`, `skills/whisper/SKILL.md`, entri katalog.
- Screenshot: [sumber](../screenshots/audit-1-1/whisper-sumber.png) ·
  [hasil](../screenshots/audit-1-1/whisper-hasil.png) (1280×900, hasil
  dengan `?t=1.35` agar karaoke kata "dingin," terlihat) ·
  [sebelum](../screenshots/audit-1-1/whisper-hasil-sebelum.png) ·
  [mobile](../screenshots/audit-1-1/whisper-hasil-mobile.png) (390×844,
  tanpa overflow). Screenshot situs live gagal (Chromium headless VM:
  `ERR_TUNNEL_CONNECTION_FAILED`); berkas sumber adalah kartu bukti
  berlabel jujur dari fetch resmi. `demos/whisper/screenshot.png`
  diperbarui 1200×800 via `scripts/demo_screenshots.py`.
- Persis sumber [VERIFIED]: 6 ukuran tiny 39M ≈1GB ≈10x … large 1550M
  ≈10GB 1x, turbo 809M ≈6GB ≈8x default; `.en` hanya
  tiny/base/small/medium; turbo tidak dilatih untuk translate; jendela
  geser 30 detik; `pip install -U openai-whisper` + ffmpeg; kode+bobot MIT.

## Perbedaan ditemukan
1. Tab output demo hanya CMD/SRT/VTT/JSON/TSV — format resmi **TXT dan
   JSONL hilang**, padahal skill/katalog menyebut
   `txt vtt srt tsv json jsonl all`.
2. Kartu model tidak menyebut versi `.en` sama sekali.
3. Kata aktif di transkrip memakai jendela tetap 0,45 detik, bukan
   `end` kata — tidak sinkron dengan caption karaoke untuk kata panjang.
4. `probability` semua kata 0,97 seragam (data contoh, tapi terlihat
   karangan); caption awal kosong "— jeda antar-segmen —" padahal belum
   mulai; caption karaoke patah jadi 3 baris (grid/flex items menelan
   spasi); glyph `~` terbaca `-` ("-1 GB") di screenshot.
5. Tanpa `prefers-reduced-motion` dan fokus keyboard terlihat.

## Perbaikan (slug ini saja)
- Demo: tab **TXT** (teks polos per segmen) + **JSONL** (satu segmen per
  baris, ikut `word_timestamps`) ditambah, urutan mengikuti daftar resmi;
  penanda `ada tiny.en`/`tanpa .en` + `default` di kartu; hot-word
  mengikuti `start`–`end` kata; probability contoh bervariasi
  deterministik 0,91–0,98; caption awal pratinjau segmen pertama redup;
  caption `display:block` (satu baris, kata aktif menyala); `≈`
  menggantikan `~`; reduced-motion, `:focus-visible`, layout mobile
  segmen; param QA `?t=<detik>` untuk posisi playhead awal.
- Dossier: catatan audit. `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Tidak menjalankan inferensi (bobot 39M–1550M, PyTorch + ffmpeg di luar
  demo statis offline); segmen/kata/probability data contoh berlabel,
  waveform puncak sintetis deterministik, JSON subset field (ditandai).
- Screenshot sumber live belum ada (tunnel headless gagal).

## Vonis
**1:1 dengan deviasi tercatat.** Verifikasi: JS `node --check` OK,
validator 0 error, 22 unit test lolos, screenshot desktop+mobile dilihat
manual. Blocker naik kelas: screenshot sumber live dan uji inferensi
nyata di mesin lokal.
