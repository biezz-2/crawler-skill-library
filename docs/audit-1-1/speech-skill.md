# Audit 1:1 — speech-skill

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (parameter,
workflow, dan payload builder persis sumber; tidak ada panggilan API/audio).

## Bukti
- Sumber sah dibuka: https://github.com/openai/skills/tree/main/skills/.curated/speech
  dan `SKILL.md` di dalamnya (fetch teks resmi, 2026-12-15). Tidak beli,
  tidak daftar, tidak gated, tidak menyalin konten berbayar.
- Dossier/demo/skill dibaca: `research/speech-skill.md`,
  `demos/speech-skill/index.html`, `skills/speech-skill/SKILL.md`,
  entri katalog `speech-skill` (Apache-2.0, fidelity “1:1 dengan deviasi tercatat”).
- Screenshot: [sumber](../screenshots/audit-1-1/speech-skill-sumber.png) ·
  [hasil](../screenshots/audit-1-1/speech-skill-hasil.png) (1280×900).
  Screenshot situs live gagal dibuat (Chromium headless VM:
  `ERR_TUNNEL_CONNECTION_FAILED`), jadi berkas sumber adalah kartu bukti
  berlabel jujur dari fetch resmi, bukan screenshot live. Hasil adalah
  screenshot demo asli; juga disalin ke `demos/speech-skill/screenshot.png`.
- Persis sumber [VERIFIED]: model default `gpt-4o-mini-tts-2025-12-15`,
  suara default `cedar`, `marin` lebih cerah, 13 suara bawaan, input
  ≤4096 karakter, cap `--rpm` 50, teks verbatim, spec berlabel 4–8 baris
  urutan Voice Affect→…→Delivery, batch JSONL `tmp/` dihapus, output
  `output/speech/`, disclosure suara AI, CLI tidak dimodifikasi.

## Perbedaan ditemukan
1. Dossier hanya menyebut 3 referensi; peta resmi 10 file (cli, audio-api,
   voice-directions, prompting, sample-prompts, narration, voiceover, ivr,
   accessibility, codex-network). Skill wrapper belum memuat dependensi
   uv/pip dan langkah bila `OPENAI_API_KEY` hilang.
2. Preset IVR demo hanya 3 baris instruksi, melanggar panduan 4–8 baris
   yang ditampilkan demo sendiri.
3. Urutan kunci payload dry-run demo berbeda dari payload terverifikasi
   dossier; baris batch kedua kehilangan instructions; penghitung karakter
   memakai UTF-16 (emoji terhitung 2); salin clipboard tanpa fallback.
4. Visual: select model terpotong (“gpt-4o-mini-tts-20…”) di screenshot lama.

## Perbaikan (slug ini saja)
- Demo: grid model diperlebar + font mono kecil (nama model utuh di
  screenshot), gelombang suara ilustrasi lokal berlabel “bukan audio
  OpenAI” (identitas builder krem/merah dipertahankan, anti-slop),
  preset IVR jadi 5 baris, urutan payload disamakan dossier, batch kedua
  membawa instructions, hitung karakter per code point, fallback clipboard,
  catatan `--attempts` default 3 + peta referensi di kaki.
- Skill: tambah dependensi `uv pip install openai`/fallback pip, langkah
  kunci hilang (buat di platform, set env lokal, jangan tempel di chat),
  peta 10 referensi. Dossier: catatan audit ditambahkan.
- `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Tidak ada audio/panggilan API (butuh kunci + biaya): yang 1:1 adalah
  daftar suara/model/format, batas, struktur instruksi, sintaks CLI, dan
  bentuk payload dry-run. Karakter tiap suara tidak didengarkan; harga API
  tidak diverifikasi. Teks preset Bahasa Indonesia orisinal.
- Screenshot sumber live belum ada (tunnel headless gagal); perlu browser
  live bila Maringai ingin tangkapan GitHub asli.

## Vonis
**1:1 dengan deviasi tercatat.** Layak pajang; jangan naikkan jadi
“terverifikasi penuh” sebelum audio live dan screenshot sumber live dicek.
