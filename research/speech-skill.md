# Deep Dive — $speech skill (openai/skills)

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **1:1 dengan deviasi
tercatat** (demo adalah builder voice+instructions yang menghasilkan
perintah CLI dan payload dry-run persis; tidak memanggil API, tidak
memutar suara OpenAI).

## Sumber yang benar-benar dibuka
- Clone dangkal sparse `openai/skills` @ `49f948faa9258a0c61caceaf225e179651397431`
  (2026-06-23), folder `skills/.curated/speech` saja [VERIFIED].
- `SKILL.md` (144 baris), `references/{audio-api,cli,prompting}.md`,
  `scripts/text_to_speech.py` (528 baris) dibaca; CLI dijalankan:
  `--help`, `speak --help`, `list-voices`, dan `speak --dry-run`
  [VERIFIED, output dikutip di bawah].

## Bahan persis [VERIFIED]
- Model default `gpt-4o-mini-tts-2025-12-15`; alternatif
  `gpt-4o-mini-tts`, `tts-1`, `tts-1-hd`. `instructions` hanya untuk
  keluarga GPT-4o mini TTS; tts-1/tts-1-hd mengabaikannya (CLI memperingatkan
  lalu membuangnya).
- 13 suara bawaan: alloy, ash, ballad, cedar, coral, echo, fable, marin,
  nova, onyx, sage, shimmer, verse. Default `cedar`; nada lebih cerah →
  `marin`. Suara kustom/kloning di luar cakupan.
- Endpoint `POST /v1/audio/speech`; input ≤ 4096 karakter/request;
  `response_format`: mp3 (default), opus, aac, flac, wav, pcm (raw 24 kHz
  16-bit LE tanpa header); `speed` 0.25–4.0 default 1.0.
- CLI terbundel `scripts/text_to_speech.py`, subperintah `speak`,
  `speak-batch` (JSONL, satu job/baris, override per job), `list-voices`.
  Flag speak: `--input/--input-file --out --model --voice
  --response-format --speed --instructions/--instructions-file --attempts`
  (default 3) `--dry-run --force`. Batch: `--rpm` default 50, **cap 50**.
  `--dry-run` tidak butuh jaringan/kunci/paket `openai`.
- Aturan skill: teks verbatim tidak diubah; instruksi diaugmentasi jadi
  spec berlabel pendek (Voice Affect/Tone/Pacing/Emotion/Pronunciation/
  Pauses/Emphasis/Delivery, 4–8 baris, urutan affect→tone→pacing→emotion→
  pronunciation/pauses→emphasis→delivery); jangan mengarang persona/aksen
  yang tak diminta; iterasi satu perubahan; JSONL sementara di `tmp/`
  lalu dihapus; output `output/speech/`; disclosure suara AI; SDK Python
  `openai` (bukan raw HTTP); jangan modifikasi CLI terbundel; kunci tidak
  pernah ditempel di chat.
- Dry-run terverifikasi menghasilkan payload JSON persis:
  `{"input":…,"instructions":…,"model":"gpt-4o-mini-tts-2025-12-15",
  "response_format":"mp3","speed":1.0,"voice":"cedar"}` +
  `Would write speech.mp3`, dengan peringatan kunci belum diset.

## Lisensi
Apache-2.0 (`LICENSE.txt` di folder skill) [VERIFIED]. Pemakaian API
OpenAI tetap berbayar/berketentuan sendiri; harga tidak diverifikasi di
sesi ini dan tidak dikutip.

## Parameter terukur di demo
13 suara, 4 model, 6 format, speed 0.25–4.0 (step 0.05), penghitung
karakter /4096, 8 field instruksi berlabel sesuai template SKILL.md,
preset use-case (narasi/IVR/aksesibilitas — ditulis ulang Bahasa Indonesia,
bukan salinan references), builder batch JSONL + perintah `speak-batch
--rpm 50`, peringatan otomatis bila model tts-1/tts-1-hd + instructions.

## Deviasi dari 1:1 + alasan
- Tidak ada panggilan API / audio hasil (butuh `OPENAI_API_KEY` + biaya;
  demo offline). Yang 1:1: daftar suara/model/format, batas, payload
  dry-run, sintaks perintah, struktur instruksi.
- Contoh teks/instruksi Bahasa Indonesia orisinal, mengikuti pola template
  resmi (pendek, berkredit) — bukan menyalin sample-prompts.

## Tidak terverifikasi
- Kualitas/karakter tiap suara (tidak didengarkan; demo tidak mengarang
  deskripsi suara selain cedar default & marin lebih cerah dari SKILL.md).
- Harga API per karakter saat ini.

## Audit 1:1 2026-12-15 (tambahan)
- SKILL.md upstream dibuka ulang live: peta referensi lengkap adalah
  cli, audio-api, voice-directions, prompting, sample-prompts, narration,
  voiceover, ivr, accessibility, codex-network (dossier awal hanya menyebut
  tiga). Dependensi: utamakan `uv pip install openai`, fallback pip.
- Perbaikan demo/skill audit ini tercatat di `docs/audit-1-1/speech-skill.md`.

Atribusi: OpenAI — https://github.com/openai/skills/tree/main/skills/.curated/speech

## Gelombang 2 video — 2026-12-16 (bangun ulang demo)

Sumber dibuka ulang live (fetch publik, tanpa login/bayar): halaman folder
`skills/.curated/speech`, `SKILL.md`, `references/cli.md`,
`references/audio-api.md`, dan `scripts/text_to_speech.py` penuh (528 baris)
di github.com/openai/skills [VERIFIED]. Permukaan asli skill ini bukan web
UI: folder GitHub (agents/assets/references/scripts/LICENSE.txt/SKILL.md)
+ CLI Python terbundel.

### Vonis demo lama
Data akurat dan interaktif nyata (13 suara, 4 model, 6 format, spec 8 label,
payload, batch), jadi bukan slop konten. Tapi visualnya templat krem/
brutalist generik CSL dengan waveform dekorasi berdenyut yang tidak
mewakili audio apa pun (slop visual), nol kemiripan dengan permukaan asli
GitHub/terminal, urutan kunci payload tidak `sort_keys`, tanpa baris
`Warning:` persis CLI, dan contoh batch mengarang "Baris kedua narasi".

### Yang dibangun
`demos/speech-skill/index.html` dibangun ulang sebagai rekonstruksi
permukaan aslinya (Primer GitHub terang: header repo openai/skills Public,
tab Code, branch main, breadcrumb, tabel file yang bisa diklik, penampil
SKILL.md/references/scripts/LICENSE ringkasan Bahasa Indonesia) + builder
(teks verbatim + hitungan /4096, 13 suara, model/format/speed, spec
berlabel 8 baris, 4 preset orisinal, editor JSONL batch) + terminal gelap
yang benar-benar menjalankan emulasi logika CLI untuk `--dry-run`:
parser flag, `list-voices` urut alfabet, payload
`json.dumps(indent=2, sort_keys=True, ensure_ascii)` persis (termasuk
`speed: 1.0` dan escape `\u201c`), urutan peringatan persis
(`instructions are not supported for tts-1 / tts-1-hd; ignoring.` sebelum
`OPENAI_API_KEY is not set; dry-run only.`), `Would write <path>`,
validasi suara/format/speed/4096 dengan string error persis, batch dengan
override per job, slug output `001-<slug>.<format>`, dan
`Warning: rpm capped at 50 (requested N).` Deep-link `?run=voices|builder|batch|legacy`.

### Deviasi gelombang 2 + alasan
- Tidak ada panggilan API/audio hasil (butuh kunci + biaya): perintah
  non-dry-run berhenti di `Error: OPENAI_API_KEY is not set...` + catatan
  demo offline. Urutan asli CLI membuat klien SDK dulu; pesan demo adalah
  guardrail yang sama, bukan rekaman run live.
- Isi penampil file adalah ringkasan Bahasa Indonesia, bukan salinan utuh
  SKILL.md/references (tautan "Lihat di GitHub" ke sumbernya); konstanta
  dan string output CLI dikutip persis karena itulah permukaan produknya.
- Screenshot sumber asli tidak diambil (tanpa browser live di sesi ini);
  bukti banding memakai render demo lama vs baru + panel rekonstruksi
  permukaan sumber, dilabeli apa adanya.
- `example.mp4` (1280x720@30, 10,8 detik, render ffmpeg lokal gratis)
  adalah tur 4 keadaan demo dengan caption, bukan audio TTS.

### Bukti
`docs/screenshots/video-gelombang2/speech-skill/`: sebelum-desktop/mobile,
sebelum-screenshot-lama, sesudah-desktop (1440x900, sama dengan
`demos/speech-skill/screenshot.png`), sesudah-mobile (390x844, tanpa
overflow horizontal), sumber-panel, banding, frame-mp4. Verifikasi
headless Chrome: `Would write speech.mp3`, batch `--rpm 80` menghasilkan
`rpm capped at 50 (requested 80)` + `Would write output/speech/hold.mp3` +
slug `002-untuk-penjualan-tekan-1.wav`, legacy tts-1 menghasilkan
peringatan instructions persis.
