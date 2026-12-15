# Audit 1:1 — storygen-atelier

Tanggal: 2026-12-15 WIB. Slug ini saja; `catalog.json` tidak diubah, tidak commit.

## Bukti dibuka
- Dossier, skill, demo slug ini.
- Sumber sah https://github.com/0xsline/StoryGen-Atelier dibuka ulang 2026-12-15: commit 033e0c6, 32 commit, 1.055 bintang, 165 fork, Apache-2.0, dibuat 2025-12-03; README penuh (fitur, Interpolation Chain 3 fase, stack, env, quick start, contoh gaya). Tidak beli/daftar, tidak ada panggilan Gemini/Veo.
- Screenshot hasil `docs/screenshots/audit-1-1/storygen-atelier-hasil.png` dilihat visual. Screenshot sumber live tidak tersedia di subagent ini; frame/video contoh repo tidak disalin.

## Cocok [VERIFIED]
- Interpolation Chain sliding window A→B: analisis Gemini (prompt+durasi) → Veo paralel frame awal/akhir + closing shot N → ffmpeg concat -c copy full_story_xxx.mp4.
- Model gemini-3-pro-preview / gemini-3-pro-image-preview / veo-3.1-generate-preview; frontend React+Vite+Mantine :5180, backend Express+better-sqlite3+fluent-ffmpeg :3005; gaya Anime/Cyberpunk/Ghibli/Realism/Chinese Ink.

## Perbedaan ditemukan + perbaikan diterapkan
1. Demo tidak menampilkan dua fitur README: Logs Dashboard dan Gallery. Ditambah seksi Log+Galeri (SQLite lihat/ekspor/hapus; galeri simpan/muat/hapus) ditandai ringkasan, bukan log sungguhan.
2. Detail env hilang di demo: VERTEX_LOCATION=us-central1, PORT=3005, MiniMax-H3 2K, auto-pindah MiniMax bila MINIMAX_API_KEY terisi, guide/VideoGenerationPromptGuide.md, start_macos.command. Ditambah ke demo; dossier bintang diperbarui 1.053→1.055 dan start_macos.command dicatat.
3. Visual hero ditingkatkan: filmstrip 6 shot berikon adegan (stasiun/lentera/kereta/peron/hujan/fajar) menunjukkan rantai A→B; iterasi kotak gradien kosong ditolak sendiri. Catatan strip sempat terjepit kolom kanan, diperbaiki full-width.

## Deviasi tersisa
Panel/cerita/transisi prosedural orisinal, bukan frame Gemini/klip Veo; durasi transisi angka demo; UI Mantine asli tidak dibuka/ditiru; kualitas interpolasi dan -c copy tidak diuji (butuh GCP+kunci berbayar); nama model preview bisa berubah.

## Vonis
**1:1 dengan deviasi tercatat** — arsitektur, model, port, env, dan fitur persis README commit 033e0c6; medium visual prosedural.
