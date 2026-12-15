---
name: speech-skill
description: Skill $speech (openai/skills, Apache-2.0) untuk TTS/voiceover via OpenAI Audio API memakai CLI terbundel scripts/text_to_speech.py — model gpt-4o-mini-tts, 13 suara bawaan, instructions berlabel, mode tunggal dan batch JSONL.
---

# $speech skill

## Kapan dipakai
Narasi/voiceover, prompt IVR, bacaan aksesibilitas, batch banyak baris
satu file per baris. Suara kustom/kloning di luar cakupan [VERIFIED
SKILL.md upstream]. Butuh `OPENAI_API_KEY` untuk panggilan live
(berbayar); `--dry-run` gratis tanpa jaringan/kunci.

## Bahan persis [VERIFIED dari clone + menjalankan CLI]
- Model default `gpt-4o-mini-tts-2025-12-15`; alternatif
  `gpt-4o-mini-tts`, `tts-1`, `tts-1-hd`. `instructions` hanya bekerja
  di keluarga GPT-4o mini TTS; tts-1/tts-1-hd mengabaikannya.
- 13 suara: alloy, ash, ballad, cedar (default), coral, echo, fable,
  marin (lebih cerah), nova, onyx, sage, shimmer, verse.
- Batas: input ≤ 4096 karakter/request; format mp3 (default), opus,
  aac, flac, wav, pcm (raw 24 kHz 16-bit); speed 0.25–4.0.
- CLI: `speak`, `speak-batch` (JSONL, `--rpm` cap 50), `list-voices`.
  Jangan modifikasi CLI terbundel; jangan buat runner sekali pakai.

## Workflow
1. Tunggal vs batch: banyak baris/file → batch JSONL sementara di
   `tmp/`, jalankan sekali, hapus JSONL-nya.
2. Kumpulkan teks **verbatim** — instruksi gaya tidak boleh mengubah
   teks yang diucapkan.
3. Augmentasi arahan jadi spec berlabel pendek (4–8 baris), hanya
   memperjelas yang tersirat, jangan mengarang persona/aksen:
   `Voice Affect / Tone / Pacing / Emotion / Pronunciation / Pauses /
   Emphasis / Delivery` (urutan itu).
4. Dry-run dulu, periksa payload:
   `python scripts/text_to_speech.py speak --input "…" --voice cedar --instructions "Tone: hangat. Pacing: steady." --dry-run`
5. Jalankan live (`uv run --with openai python …` bila perlu), dengarkan:
   kejelasan, tempo, pelafalan, kepatuhan gaya.
6. Iterasi **satu** perubahan terarah (suara/tempo/instruksi), ulangi
   invarian ("keep pacing steady") agar tidak drift.
7. Simpan final di `output/speech/`, catat teks+instruksi+flag final,
   beri disclosure bahwa suara dihasilkan AI.

## Batch contoh
```jsonl
{"input":"Terima kasih sudah menelepon. Mohon tunggu.","voice":"cedar","response_format":"mp3","out":"hold.mp3"}
{"input":"Untuk penjualan, tekan 1.","voice":"marin","instructions":"Tone: clear and neutral. Pacing: slow.","response_format":"wav"}
```
`python scripts/text_to_speech.py speak-batch --input tmp/speech/jobs.jsonl --out-dir out --rpm 50`

## Dependensi + kunci hilang [VERIFIED SKILL.md upstream]
- Utamakan `uv`: `uv pip install openai`; bila uv tidak ada:
  `python3 -m pip install openai`. SDK Python `openai`, bukan raw HTTP.
- Bila `OPENAI_API_KEY` belum diset: arahkan pengguna membuat kunci di
  platform OpenAI, menyetelnya sebagai env lokal, dan tawarkan panduan
  env OS/shell-nya. Jangan pernah minta kunci ditempel di chat.
- Peta referensi resmi: `references/cli.md`, `audio-api.md`,
  `voice-directions.md`, `prompting.md`, `sample-prompts.md`,
  `narration.md`, `voiceover.md`, `ivr.md`, `accessibility.md`,
  `codex-network.md`.

## Jebakan umum
- Kunci API ditempel di chat/log/repo — set sebagai env lokal saja.
- Akronim/nama salah ucap: beri hint pelafalan ("A-I") atau ejaan fonetik.
- Instruksi bertabrakan ("fast and slow") — pilih satu.
- Render video penuh sebelum mendengar hasil TTS.

## Lisensi
Skill Apache-2.0; pemakaian API OpenAI berbayar terpisah.

## Sumber
- https://github.com/openai/skills/tree/main/skills/.curated/speech
- Dossier: `research/speech-skill.md`. Demo builder:
  `demos/speech-skill/index.html`.
