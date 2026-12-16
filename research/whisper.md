# Deep Dive — Whisper (OpenAI)

Tanggal riset: 2026-12-15, diperbarui 2026-12-16 gelombang 1 video (WIB).
Status fidelitas: **1:1 dengan deviasi tercatat** (sejak 2026-12-16 demo
memakai transkrip nyata model base atas audio asli; inferensi dijalankan
sekali saat build, bukan di browser — lihat bagian gelombang 1).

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

## Gelombang 1 video — 2026-12-16 (transkripsi nyata)

Sumber dibuka ulang: https://github.com/openai/whisper, commit
`86098128c0b4f24f0e2aa2994de830614b474227` sama, tabel 6 model, turbo
bukan untuk translate, MIT kode+bobot [VERIFIED fetch resmi]. Screenshot
live GitHub gagal lagi dari Chromium headless VM
(`ERR_TUNNEL_CONNECTION_FAILED`); bukti sumber berupa kartu berlabel jujur
di `docs/screenshots/video-gelombang1/whisper/sumber.png`.

Vonis demo lama: format output + tabel model sudah 1:1, tetapi segmen/kata
data contoh karangan (12,4 dtk), waveform puncak sintetis, tidak ada audio
yang bisa didengar, tidak ada langkah koreksi, `--max_words_per_line`
tidak didemokan. Dibangun ulang sebagai workflow 6 langkah persis katalog.

Inferensi nyata [VERIFIED dijalankan di VM Muse 2026-12-16]:
- Audio: `demos/whisper/narasi.mp3` 15,1 dtk, mono 16 kHz 64 kbps,
  121.869 byte — potongan awal narasi TTS proyek video kulkas
  (`narration_kore.wav`), bukan suara manusia.
- Mesin: faster-whisper (CTranslate2 4.9.3, int8, CPU 2 thread), bobot
  Whisper **base** yang sama dikonversi; bukan openai-whisper/PyTorch.
  `language="id"`, `word_timestamps=True`, beam 5,
  `initial_prompt="refrigeran, kompresor, kondensor"`,
  `condition_on_previous_text=False`. Inferensi 2,57 dtk untuk 15,1 dtk
  audio; bahasa terdeteksi `id` probabilitas 1,0. (Unduh model pertama
  lambat di jaringan VM ini; bukan angka performa model.)
- Hasil 3 segmen persis keluaran model, termasuk salah dengar nyata:
  `iya`←Ia (0,756), `referijaran`←refrigeran (0,753),
  `hujut`←wujud (0,672), `kulkasmu` huruf kecil (0,543), dan
  "belakang kulkas" hilang karena audio dipotong 15,1 dtk. Ini jadi
  tabel koreksi langkah 6 demo; kata probability <0,80 bergaris titik.
- JSON demo = keluaran faster-whisper apa adanya (`id` mulai 1, `seek`,
  `avg_logprob`/`compression_ratio`/`no_speech_prob` nyata, tanpa
  `tokens`/`temperature`); perbedaan dari openai-whisper ditandai di UI.

Demo baru `demos/whisper/index.html`: audio asli bisa diputar (playhead +
caption karaoke sinkron `audio.currentTime`), waveform dari 260 puncak
amplitudo asli, klik kata/waveform seek audio, tabel 6 model (base
ditandai "dijalankan untuk data ini"; model lain mengubah perintah +
peringatan jujur), opsi language/task/initial_prompt/word_timestamps,
`--max_words_per_line` benar-benar memecah cue SRT/VTT/TSV dari timing
kata nyata (dan menolak tanpa word_timestamps, sesuai CLI), tab
CMD/PY/TXT/SRT/VTT/TSV/JSON/JSONL bisa disalin/diunduh, tabel koreksi.
`example.mp4` baru: 15,1 dtk 960×540@30 H.264+AAC 288.017 byte, waveform
asli + caption karaoke ASS dari timing kata yang sama + audio asli
(sebelumnya 6,0 dtk tanpa audio dari data contoh).
`screenshot.png` diperbarui via `scripts/demo_screenshots.py whisper`.

Bukti `docs/screenshots/video-gelombang1/whisper/`: `sumber.png` (kartu),
`hasil-desktop.png` 1280×1000 `?t=7.5` (karaoke "referijaran" menyala),
`hasil-mobile.png` 390×844, `hasil-penuh.png` 1280×3000, `mp4-frame.png`
(frame 8 dtk). Overflow-X 0 terukur `?qa=1` di lebar 1280/390/360
(scrollWidth < innerWidth). JS `node --check` OK.

Deviasi tersisa: (1) inferensi bukan di browser dan bukan
openai-whisper/PyTorch — faster-whisper int8 atas bobot base yang sama,
dijelaskan di UI; (2) hanya base yang benar-benar dijalankan, 5 model
lain mengubah perintah saja; (3) audio TTS 15,1 dtk, bukan rekaman
manusia/noise nyata; (4) screenshot sumber live belum ada (tunnel).
Saran naik kelas: jalankan small/turbo di mesin GPU untuk perbandingan
akurasi berdampingan, dan screenshot sumber dari browser live.
