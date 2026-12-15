# Dossier: storygen-atelier

Penulis sumber: 0xsline. Sumber: https://github.com/0xsline/StoryGen-Atelier
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(bukan terverifikasi penuh — aplikasi tidak dijalankan, tidak ada panggilan
Gemini/Veo, tidak ada perbandingan frame keluaran repo vs demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/0xsline/StoryGen-Atelier (README penuh via browser.open) | 2026-12-15 | Terbuka: commit 033e0c6, 32 commit, 1.055 bintang (audit ulang 2026-12-15; sebelumnya 1.053), 165 fork (saat crawl), Apache-2.0, dibuat 2025-12-03. |
| Pos X Lunar via `research/antigravity-nano-banana-3.md` | 2026-12-15 | Repo #12 dari 16: "storyboard Gemini → film transisi Veo" (klaim pos, terkonfirmasi README repo). |

## Bahan persis penulis (dari README repo)

- StoryGen Atelier: alat storyboard + video berbantuan AI. Gemini membuat
  teks storyboard dan frame gambar; Vertex AI Veo membuat klip transisi;
  ffmpeg menyambung video akhir. Ada dashboard log dan manajemen galeri.
- Fitur: generate storyboard (model teks Gemini = naskah, model gambar
  Gemini = frame; gaya dan jumlah shot kustom); generate video berbasis
  Interpolation Chain; log video + storyboard persisten SQLite (lihat,
  ekspor, hapus); galeri simpan/muat/hapus storyboard + video; panduan prompt
  bawaan `guide/VideoGenerationPromptGuide.md`.
- Contoh gaya di README: Anime, Cyberpunk, Ghibli, Realism, Chinese Ink
  (frame contoh di `exampleImg/`, video contoh full_story_*.mp4; tidak
  disalin/diputar).
- Stack: frontend React + Vite + Mantine UI (port 5180); backend Node.js
  Express + better-sqlite3 + fluent-ffmpeg (port 3005); `start_servers.sh` (macOS: `start_macos.command`)
  memeriksa Node 18+/npm/ffmpeg, memasang dependensi saat pertama jalan,
  menunggu kedua port menjawab.
- Provider opsional MiniMax: `LLM_PROVIDER=minimax` → MiniMax-M3 untuk teks
  storyboard/transisi; `IMAGE_PROVIDER=minimax` → image-01 untuk frame;
  `VIDEO_PROVIDER=minimax` → MiniMax-H3 untuk klip (resolusi 2K). Kosong =
  Gemini + Vertex; gambar/video otomatis pindah MiniMax bila
  `MINIMAX_API_KEY` terisi (perilaku README, dicatat apa adanya).

## Parameter terukur (README)

- Algoritma Interpolation Chain (sliding window) 3 fase:
  1. Analisis transisi — Gemini: untuk tiap pasangan shot berurutan A→B,
     Gemini menganalisis isi visual kedua frame dan mengeluarkan Transition
     Prompt + durasi saran (contoh gaya: dolly zoom pelan sambil pan kanan).
  2. Generate klip — Vertex AI Veo paralel: prompt + frame A sebagai frame
     awal + frame B sebagai frame akhir per pasangan; shot terakhir N dapat
     klip Closing Shot tersendiri (tahan frame akhir, penutup sinematik
     lembut).
  3. Perakitan — FFmpeg lossless: daftar .mp4 kronologis, protokol concat +
     stream copy `-c copy` tanpa re-encode, keluaran `full_story_xxx.mp4`.
- Model env `backend/.env`: `GEMINI_TEXT_MODEL=gemini-3-pro-preview`,
  `GEMINI_IMAGE_MODEL=gemini-3-pro-image-preview`,
  `VERTEX_VEO_MODEL=veo-3.1-generate-preview`, `VERTEX_LOCATION=us-central1`,
  `PORT=3005`.
- Syarat: Node.js 18+, npm, ffmpeg, proyek Google Cloud dengan Vertex AI API
  aktif (Veo), kunci API Gemini; MiniMax opsional.

## Lisensi

Apache License 2.0 (terdeteksi GitHub, file LICENSE di root). Layanan
Gemini/Vertex/MiniMax tunduk syarat masing-masing dan berbayar/kuota.
Entri ini ringkasan kata sendiri; frame/video contoh repo tidak disalin.

## Tidak terverifikasi

- Kualitas interpolasi Veo antar-frame, durasi klip yang disarankan Gemini,
  dan keberhasilan `-c copy` bila parameter klip berbeda: klaim README,
  tidak diuji (butuh proyek GCP + kunci berbayar).
- Nama model preview (gemini-3-pro-preview, veo-3.1-generate-preview) bisa
  berubah/dihentikan; harga per klip tidak diverifikasi.
- Isi `guide/VideoGenerationPromptGuide.md` dan UI Mantine asli: tidak dibuka
  dalam gelombang ini; palet demo bukan sampling UI repo.
- Klaim pos Lunar (storyboard Gemini + transisi Veo) terkonfirmasi README,
  tetapi kaitan ke Nano Banana 3 tidak disebut repo (model gambarnya
  gemini-3-pro-image-preview). Selisih dicatat.

## Deviasi demo dari 1:1

- Demo satu file offline: 6 panel storyboard digambar SVG prosedural orisinal
  (cerita lentera stasiun), transisi antar-panel disimulasikan crossfade +
  pan/zoom mengikuti prompt transisi tertulis, bukan klip Veo.
- Timeline, pasangan sliding window A→B, closing shot, log, dan panel
  ffmpeg concat `-c copy` meniru struktur README; durasi per transisi adalah
  angka demo yang ditandai, bukan keluaran Gemini.
- Toggle gaya memakai nama gaya contoh README (Anime/Cyberpunk/Ghibli/
  Realism/Chinese Ink) sebagai filter palet prosedural, bukan frame model.
- Bahasa Indonesia.

## Status fidelitas

**1:1 dengan deviasi tercatat** — interpolation chain 3 fase, model/port/env,
dan fitur log/galeri mengikuti README repo yang dibuka; medium visual dan
transisi prosedural, belum terverifikasi penuh.
