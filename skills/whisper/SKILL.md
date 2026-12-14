---
name: whisper
description: Model ASR open-source OpenAI (MIT, kode + bobot) untuk transkripsi/terjemahan ucapan multibahasa lokal, enam ukuran model tiny–turbo, output txt/vtt/srt/tsv/json dengan timing segmen dan kata.
---

# Whisper

## Kapan dipakai
Transkrip + subtitle lokal tanpa API berbayar: caption video, arsip
wawancara, bahan koreksi naskah. Butuh Python 3.8–3.11, PyTorch,
tiktoken, dan binary `ffmpeg` di sistem [VERIFIED README].

## Model — pilih dari tabel resmi [VERIFIED]
| Model | Parameter | VRAM | Kecepatan relatif |
|---|---|---|---|
| tiny / tiny.en | 39M | ~1 GB | ~10x |
| base / base.en | 74M | ~1 GB | ~7x |
| small / small.en | 244M | ~2 GB | ~4x |
| medium / medium.en | 769M | ~5 GB | ~2x |
| large | 1550M | ~10 GB | 1x |
| turbo (default) | 809M | ~6 GB | ~8x |

Kecepatan diukur ucapan Inggris di A100; hasil nyata bervariasi.
`.en` khusus Inggris cenderung lebih baik di ukuran kecil. **Turbo
tidak dilatih untuk terjemahan** — `--task translate` tetap
mengembalikan bahasa asli; pakai medium/large untuk translate.

## Workflow
1. `pip install -U openai-whisper`; pastikan `ffmpeg` ada di PATH.
2. Transkripsi Indonesia dengan timing kata + ejaan istilah dituntun:
   `whisper narasi.wav --model turbo --language Indonesian --word_timestamps True --initial_prompt "refrigeran, kompresor, kondensor" --output_format all --output_dir out`
3. Format output: `txt vtt srt tsv json jsonl all` (default all).
   SRT memakai koma desimal, VTT titik + header `WEBVTT`, TSV
   milidetik, JSON memuat segmen (+ `words` bila word_timestamps).
4. Rapikan cue: `--max_words_per_line` atau
   `--max_line_width 42 --max_line_count 2` (keduanya butuh
   `--word_timestamps True`, yang berlabel eksperimental).
5. Koreksi manual nama/istilah/angka sambil mendengar audio asli —
   wajib, bukan opsional.
6. Mux/bakar subtitle dengan FFmpeg atau impor ke editor.

## Parameter penting
- `--initial_prompt`: menuntun ejaan nama/jargon (jendela pertama;
  `--carry_initial_prompt` untuk mengulang di tiap jendela).
- `--condition_on_previous_text False`: mengurangi loop halusinasi
  pada audio sulit, konsistensi antarjendela turun.
- `--hallucination_silence_threshold`: lewati hening panjang saat
  halusinasi terdeteksi (butuh word_timestamps).
- Python: `model = whisper.load_model("turbo")`;
  `result = model.transcribe("audio.mp3")` — jendela geser 30 detik.

## Jebakan umum
- Timing segmen ≠ timing kata; caption karaoke butuh word_timestamps.
- Model besar di CPU sangat lambat — benchmark klip 30 detik dulu.
- Musik keras/noise menurunkan akurasi; bersihkan audio dengan FFmpeg.
- Mengira turbo bisa translate (tidak bisa).

## Lisensi
MIT untuk kode dan bobot model [VERIFIED README].

## Sumber
- https://github.com/openai/whisper (blog/paper/model card dari README)
- Dossier: `research/whisper.md`. Demo waveform+format:
  `demos/whisper/index.html`.
