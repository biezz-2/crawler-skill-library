# Bukti banding gelombang 3 — storygen-atelier (2026-12-16)

## Sumber yang benar-benar dibuka hari ini

- https://github.com/0xsline/StoryGen-Atelier (fetch teks publik):
  commit `033e0c6ea2e54be23209cbaf29875b401e8a2010`, 32 commit,
  1.055 bintang, 165 fork, Apache-2.0, dibuat 2025-12-03 [VERIFIED].
- Teks kode repo dibaca langsung (tidak dijalankan, tidak disalin ke
  demo): `frontend/src/App.jsx`, `App.css`, `index.css`, `VideoLogs.jsx`,
  `api.js`, `backend/.env.example`, kepala
  `guide/VideoGenerationPromptGuide.md`, `videoService.js`,
  `llmService.js`, `imageGenService.js`. Tidak ada panggilan
  Gemini/Veo/MiniMax, tidak ada kunci dipakai.
- Screenshot aplikasi asli tidak ada di folder ini: aplikasi butuh
  backend + kunci berbayar untuk keadaan terisi, dan frame/video contoh
  repo tidak disalin. Banding visual = sebelum (demo lama) vs sesudah
  (demo gelombang 3), dengan token UI diturunkan dari kode asli.

## Vonis demo lama: AI slop generik

`sebelum-desktop.png`: Inter + amber/teal di gradien biru gelap, hero
pemasaran, strip ikon garis rumah/lentera/TV, cerita karangan "Lentera
di Stasiun Terakhir", 5 gaya contoh README sebagai filter CSS. Tidak
satu pun tokennya berasal dari UI asli (Mantine, `#1a1a2e`, Playfair
Display, form/kartu transparan, tombol teks, label Mandarin, 16 preset
gaya, slider 2–12). Yang benar hanya arsitektur/model/port dari README.

## Perbaikan gelombang 3

| Aspek | Sumber asli (kode) | Demo lama | Demo gelombang 3 |
|---|---|---|---|
| Latar/font | `#1a1a2e`, Playfair + Space Grotesk | gradien biru, Inter | persis token asli |
| Struktur | judul + Log, form transparan, grid 3 kolom, galeri, modal log fullscreen | hero + panel penjelasan + timeline | meniru App.jsx/VideoLogs.jsx, label Bahasa Indonesia |
| Gaya | 16 preset + teks prompt Inggris, default cyberpunk | 5 filter CSS | 16 preset asli, palet prosedural |
| Shot | slider 2–12 marka 3/6/9/12 + input presisi | tetap 6 | sama seperti asli |
| Cerita | placeholder: kucing kota neon hujan mencari ingatan | lentera stasiun karangan | placeholder asli, 6 frame SVG orisinal |
| Interaksi | skeleton, pratinjau+unduh, frame gagal klik-regenerate, video hover/modal, galeri Lihat/Muat/Hapus, log 2 tab + detail + ekspor JSON, reset klik judul | putar panel + toggle filter | semua ditiru lokal |
| Durasi transisi | wajib 4/6/8 dtk, closing shot terpisah | angka bebas 3–6 | rencana 4/6/4/6/4 + closing 6 |
| Video | klip Veo 1080p paralel → concat `-c copy` | crossfade panel di halaman | MP4 lokal 30 dtk crossfade+zoom dari frame demo (deviasi tercatat) |

## Bukti MP4 lokal

`demos/storygen-atelier/full_story_demo.mp4` dirender ffmpeg 8.1.2 dari
6 frame demo (1280×720, xfade 1 dtk pada offset 4/10/14/20/24, zoom/pan
pelan, audio hujan pink-noise + pad sine prosedural):

```
codec_name=h264  width=1280  height=720  r_frame_rate=30/1
codec_name=aac   sample_rate=48000  channels=1
duration=30.000000  size=3030946  bit_rate=808252
sha256 f2354e948fe01110d380a6f3d9c887580b3a5bd25ec1a202285cf9375702585b
```

Frame ekstrak detik 2/7/12/17/22/27: `frame-mp4.png` (6 adegan berbeda:
gang, genangan, jejak kaki, atap, pintu ingatan, fajar);
`frame-mp4-12s.png` frame tunggal.

## File bukti

- `sebelum-desktop.png` — demo lama (screenshot katalog sebelumnya).
- `sesudah-desktop-1440x900.png` — demo baru desktop (juga jadi
  `demos/storygen-atelier/screenshot.png`).
- `sesudah-mobile-390x844.png` — demo baru mobile, tanpa overflow.
- `sesudah-log-1440x900.png` — modal log fullscreen (`?view=logs`).
- `frame-mp4.png`, `frame-mp4-12s.png` — frame MP4 lokal.

## Deviasi tersisa

Medium visual SVG prosedural (bukan frame Gemini), video crossfade
720p (bukan klip Veo 1080p + concat `-c copy`), galeri/log di memori
halaman (bukan SQLite), keadaan awal terisi (reset klik judul =
keadaan kosong asli), shot >6 sengaja placeholder gagal, label Bahasa
Indonesia menggantikan Mandarin asli. Fidelitas: **1:1 dengan deviasi
tercatat**.
