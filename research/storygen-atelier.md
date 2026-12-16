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

## Gelombang 3 video (2026-12-16): demo dibangun ulang dari kode UI asli

Sumber dibuka ulang hari ini: halaman repo publik (commit
`033e0c6ea2e54be23209cbaf29875b401e8a2010`, 32 commit, 1.055 bintang,
165 fork, Apache-2.0 — sama seperti audit 2026-12-15) dan teks kode repo
dibaca langsung: `frontend/src/App.jsx` (658 baris), `App.css` (467),
`index.css`, `VideoLogs.jsx` (491), `api.js`, `backend/.env.example`,
kepala `guide/VideoGenerationPromptGuide.md`, dan layanan backend
(`videoService.js`, `llmService.js`, `imageGenService.js` via grep/sed).
Aplikasi tidak dijalankan, tidak ada panggilan Gemini/Veo/MiniMax, file
repo tidak disalin ke demo. Ketidakpastian lama "UI Mantine asli tidak
dibuka" dan "isi guide tidak dibuka" kini tertutup sebagian: UI dibaca
dari kode, guide dibaca kepalanya (peran prompt engineer + batas keamanan).

### Vonis demo lama: AI slop generik [VERIFIED banding kode]

Demo gelombang 1–2 tidak mirip aplikasi asli sama sekali: Inter + amber/
teal di atas gradien biru gelap, hero pemasaran "Panel diam, dirangkai
jadi film", strip ikon garis (rumah/lentera/TV), cerita karangan
"Lentera di Stasiun Terakhir", 5 gaya contoh README sebagai filter CSS,
dan panel penjelasan — padahal UI asli adalah aplikasi Mantine berbahasa
Mandarin: latar datar `#1a1a2e`, Playfair Display di hampir semua teks +
Space Grotesk, judul "StoryGen Atelier" + tombol Log, form transparan
tanpa border (label Deskripsi cerita / Gaya / Jumlah storyboard), slider
2–12 (marka 3/6/9/12, default 6) + input presisi, grid storyboard
3 kolom kartu transparan gambar 220px radius 14px, galeri di bawah, dan
modal log layar penuh. Demo lama juga salah konteks: 5 gaya README
(Anime/Cyberpunk/Ghibli/Realism/Chinese Ink) adalah contoh hasil, bukan
daftar gaya aplikasi — preset asli ada 16 (15 + kustom, default
cyberpunk). Satu-satunya yang benar dari demo lama: arsitektur
Interpolation Chain, model, dan port dari README.

### Fakta baru dari kode (bukan README)

- Override CSS asli `.mantine-Button-root{background:transparent!important;
  border:none!important}` menimpa varian gradient/outline Mantine, jadi
  semua tombol tampil sebagai teks Playfair tanpa latar. Demo meniru ini.
- Placeholder asli textarea: satu kalimat contoh "di kota neon yang
  hujan, seekor kucing mencari ingatan yang hilang" — cerita demo baru
  memakai placeholder itu. Klik judul = `resetHome()` (kosong, cyberpunk,
  6 shot). Storyboard dimuat dari galeri saat aplikasi dibuka.
- 16 preset gaya dengan teks prompt Inggris persis di `App.jsx`
  (cyberpunk, filmic, watercolor, anime, noir, ghibli, oilpainting,
  pixar, inkwash, scifi, fantasy, retro, comic, minimalist, steampunk,
  custom); teks preset tampil di samping select, kustom membuka input.
- Frame gagal = URL `placehold.co` (backend mengembalikan placeholder
  bila kunci Gemini/MiniMax tidak ada/gagal); klik frame gagal =
  generate ulang satu shot dengan frame shot 1 sebagai referensi +
  `heroSubject` + prompt shot sebelumnya. Klik frame berhasil = modal
  pratinjau + unduh. Kartu video masuk grid yang sama, hover = putar,
  klik ▶ = modal layar lebar. Selesai generate video otomatis tersimpan
  ke galeri. Galeri: Lihat (modal grid 2 kolom) · Muat · Hapus.
- Log: tab video/storyboard, status `started/generating/stitching/
  completed/error` (badge biru/kuning/oranye/hijau/merah), detail modal
  berisi storyboard masukan, rencana transisi (prompt + durasi), tabel
  klip (indeks/durasi/path), ekspor JSON per log / semua, hapus, kosongkan
  dengan konfirmasi. API frontend: `localhost:3005/api` (`/storyboard/
  generate`, `/storyboard/generate-video`, `/storyboard/regenerate-shot`,
  `/gallery`, `/video-logs`, `/storyboard-logs`).
- Durasi transisi wajib 4/6/8 detik (di luar itu → 6; gagal analisis →
  prompt cadangan "Cinematic transition, smooth camera movement." 6
  detik). Closing shot memakai prompt shot terakhir + kalimat penutup
  persis, durasi dari shot terakhir bila termasuk 4/6/8 selain itu 6.
  Klip Vertex: 16:9, 1080p, `enhance_prompt` + `generate_audio` aktif,
  nama file `clip_vertex_<ts>.mp4` / `clip_minimax_<ts>.mp4`, concat list
  `concat_list_<ts>.txt`, hasil `full_story_<ts>.mp4` di
  `localhost:3005/videos/`. Storyboard JSON per shot: `prompt` Inggris,
  `duration`, `description`, `shotStory` (Mandarin, wajib kata penghubung
  sebab/urutan), `heroSubject` untuk konsistensi. `llmService.js` memuat
  storyboard cadangan 4 shot biji→pohon ek bila model gagal — dipakai
  demo sebagai entri galeri kedua (diterjemahkan).
- MiniMax: teks wajib `LLM_PROVIDER=minimax` eksplisit; gambar/video
  auto-deteksi dari kunci. Video MiniMax durasi dijepit 4–15 detik
  (H3-Max 5–15), resolusi default 2K (H3-Max 768P).

### Demo gelombang 3

`demos/storygen-atelier/index.html` ditulis ulang meniru `App.jsx` +
`App.css` + `VideoLogs.jsx`: token warna/font/layout persis, label
diterjemahkan Bahasa Indonesia, 16 preset + teks prompt asli, slider
2–12 + input presisi, skeleton saat generate, grid 3 kolom, kartu video
hover-putar + modal, galeri Lihat/Muat/Hapus + modal lihat, pratinjau
frame + unduh SVG, frame placeholder gagal klik-generate-ulang (shot
>6), modal log layar penuh 2 tab + detail rencana transisi/tabel klip +
ekspor JSON sungguhan, reset klik judul, dan seksi atribusi/deviasi di
bawah aplikasi. Keadaan awal = sesudah generate (menyimpang dari asli
yang kosong) agar bisa dinilai; reset mengembalikan keadaan asli.

Frame: SVG prosedural orisinal 6 adegan kucing neon (gang, genangan,
jejak kaki, atap, pintu ingatan, fajar) dengan palet per preset gaya —
bukan frame Gemini dan bukan contoh repo. Video lokal
`demos/storygen-atelier/full_story_demo.mp4` dirender ffmpeg dari frame
yang sama mengikuti durasi rencana transisi 4/6/4/6/4 + closing 6 detik
(crossfade 1 detik + zoom/pan pelan, audio hujan + pad prosedural);
bukti ffprobe + frame ekstrak di
`docs/screenshots/video-gelombang3/storygen-atelier/`.

### Deviasi tersisa gelombang 3

- Medium visual prosedural; tidak ada Gemini/Veo/MiniMax, backend,
  SQLite — galeri/log di memori halaman, ekspor/hapus bekerja lokal.
- Video demo 1280×720 crossfade, bukan klip Veo 1080p per pasangan dan
  bukan hasil concat `-c copy` (rantai aslinya dijelaskan + ditampilkan
  di detail log). Audio prosedural, bukan audio Veo.
- Keadaan awal terisi; shot >6 sengaja placeholder gagal; palet gaya
  prosedural menggantikan frame model; `shotStory` Bahasa Indonesia
  menggantikan Mandarin asli.
- Kualitas interpolasi Veo, harga per klip, dan keberhasilan `-c copy`
  tetap tidak teruji (butuh GCP + kunci berbayar).

Status fidelitas tetap **1:1 dengan deviasi tercatat** — kini UI, preset,
interaksi, log, dan parameter backend mengikuti kode repo commit
`033e0c6`, bukan hanya README; medium visual tetap prosedural.
