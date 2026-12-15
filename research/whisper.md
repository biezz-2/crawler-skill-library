# Deep Dive — Whisper (OpenAI)

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **1:1 dengan deviasi
tercatat** (demo memakai data segmen/kata contoh berformat persis output
asli; model tidak dijalankan di browser).

## Sumber yang benar-benar dibuka
- https://github.com/openai/whisper — README penuh, commit
  `86098128c0b4f24f0e2aa2994de830614b474227`, lisensi MIT [VERIFIED via
  browser.open].
- Opsi CLI output (`--output_format`, `--word_timestamps`,
  `--initial_prompt`, `--max_line_width/count`, `--max_words_per_line`)
  [VERIFIED via pencarian yang mengutip parser `transcribe.py` dan
  `whisper --help`; bukan dari clone].

## Bahan persis [VERIFIED README]
- Model Transformer sequence-to-sequence multitugas: ASR multibahasa,
  terjemahan ucapan, identifikasi bahasa, VAD; dilatih supervisi lemah
  skala besar. Jendela geser 30 detik, decoding autoregresif.
- Enam ukuran (parameter / VRAM / kecepatan relatif vs large di A100,
  ucapan Inggris):
  tiny 39M ~1GB ~10x · base 74M ~1GB ~7x · small 244M ~2GB ~4x ·
  medium 769M ~5GB ~2x · large 1550M ~10GB 1x · turbo 809M ~6GB ~8x.
  Versi `.en` hanya untuk tiny/base/small/medium; turbo = optimasi
  large-v3, **tidak dilatih untuk terjemahan** (kembalikan bahasa asli
  walau `--task translate`); untuk translate pakai medium/large.
- Setup: `pip install -U openai-whisper`; butuh binary `ffmpeg` di sistem;
  Python 3.8–3.11 (dilatih 3.9.9 + PyTorch 1.10.1), tiktoken (mungkin
  butuh Rust bila wheel tak tersedia).
- CLI: `whisper audio.flac audio.mp3 audio.wav --model turbo` (default
  turbo); `--language Japanese`; `--task translate`.
- Python: `whisper.load_model("turbo")`, `model.transcribe(...)`,
  `load_audio/pad_or_trim/log_mel_spectrogram/detect_language/decode`.
- Format output: `txt, vtt, srt, tsv, json, jsonl, all` (default `all`)
  [VERIFIED via pencarian]. `--word_timestamps True` menambah daftar
  `words` per segmen (`word/start/end/probability`), berlabel eksperimental;
  wajib untuk `--max_line_width/--max_line_count/--max_words_per_line` dan
  `--hallucination_silence_threshold`. `--initial_prompt` menuntun ejaan
  nama/istilah (hanya jendela pertama kecuali `--carry_initial_prompt`).
  `--condition_on_previous_text False` mengurangi loop halusinasi.

## Format timestamp asli yang ditiru demo
- SRT: nomor cue, `HH:MM:SS,mmm --> HH:MM:SS,mmm` (koma desimal).
- VTT: header `WEBVTT`, `HH:MM:SS.mmm --> HH:MM:SS.mmm` (titik).
- JSON: `{text, segments:[{id,seek,start,end,text,tokens,temperature,
  avg_logprob,compression_ratio,no_speech_prob,words?}], language}` —
  demo menampilkan subset jujur (id/start/end/text/words) dan menandai
  field yang dihilangkan.
- TSV: header `start\tend\ttext` dalam milidetik.

## Lisensi
Kode **dan bobot model** MIT [VERIFIED README + metadata repo].

## Parameter terukur di demo
Pilihan 6 model dengan angka README persis; bahasa id/en/ja; task
transcribe/translate (peringatan turbo+translate); word_timestamps on/off;
max_words_per_line; initial_prompt bebas. Data contoh: 4 segmen Bahasa
Indonesia soal kulkas, 12,4 detik, timing kata dihitung proporsional —
**data contoh, bukan hasil transkripsi nyata** (ditandai di UI).

## Deviasi dari 1:1 + alasan
- Tidak menjalankan inferensi (bobot 39M–1550M parameter, butuh PyTorch +
  ffmpeg; di luar cakupan demo statis offline). Yang 1:1: tabel model,
  sintaks perintah, format file output, perilaku turbo/translate.
- Waveform adalah puncak sintetis deterministik untuk visualisasi timing,
  bukan audio asli.

## Tidak terverifikasi
- Akurasi WER Bahasa Indonesia per model (grafik README untuk large-v2/v3
  saja; tidak dikutip angkanya) [GUESS tidak disebut].
- Versi paket PyPI terbaru saat ini.

Atribusi: OpenAI — https://github.com/openai/whisper (paper/blog/model
card tertaut dari README).

## Video contoh

`demos/whisper/example.mp4` — 6,0 dtk, H.264 960×540@30, 180 frame, 155.068
byte. Metode: tangkap frame demo lokal via Chromium headless-shell (cache
Playwright) + CDP sederhana — playhead dilangkahkan deterministik per frame
(`cur = t; tick()`, fungsi demo sendiri) untuk 6 dtk pertama dari timing
12,4 dtk, waveform + caption karaoke per kata bergerak sesuai data contoh;
viewport 1200×675 diskala FFmpeg (libx264, CRF 23, yuv420p, faststart) ke
960×540. Tanpa audio. Diverifikasi ffprobe + ekstrak frame tengah tidak kosong.

## Audit 1:1 2026-12-15

Sumber dibuka ulang (fetch teks resmi): commit `86098128…` sama, tabel 6 model + `.en`, turbo bukan untuk translate, MIT kode+bobot [VERIFIED]. Demo diperbaiki: tab TXT + JSONL ditambah (sebelumnya hilang), penanda `.en` per kartu, hot-word mengikuti `end` kata (sebelumnya jendela tetap 0,45 dtk), caption awal pratinjau segmen pertama, `≈` menggantikan `~` yang terbaca `-`, reduced-motion + fokus terlihat. Kartu bukti sumber + screenshot hasil: `docs/audit-1-1/whisper.md`.
