---
name: storygen-atelier
description: Ubah storyboard panel-panel jadi film utuh dengan Interpolation Chain - Gemini menulis naskah+frame storyboard lalu menganalisis tiap pasangan shot berurutan jadi prompt transisi+durasi, Vertex AI Veo men-generate klip penghubung frame-awal-ke-frame-akhir secara paralel plus closing shot, FFmpeg menyambung lossless concat -c copy. Ringkasan kata sendiri dari 0xsline/StoryGen-Atelier (Apache-2.0); dossier research/storygen-atelier.md.
---

# StoryGen Atelier

Storyboard diam diperlakukan sebagai masalah interpolasi: bukan satu prompt
video panjang, melainkan rantai klip pendek yang masing-masing menghubungkan
dua frame storyboard berurutan. Gemini yang memutuskan bagaimana kamera dan
subjek bergerak dari shot A ke shot B; Veo yang menggerakkannya.

## Kapan dipakai

Film pendek naratif dari naskah/ide: 16 preset gaya di aplikasi
(cyberpunk default, filmic, watercolor, anime, noir, ghibli, oilpainting,
pixar, inkwash, scifi, fantasy, retro, comic, minimalist, steampunk,
kustom; contoh hasil README: Anime/Cyberpunk/Ghibli/Realism/Chinese Ink),
iklan konsep, visualisasi cerita. Jumlah shot 2–12 (slider + input
presisi, default 6); UI asli berbahasa Mandarin, latar #1a1a2e, Playfair
Display, form/kartu transparan, tombol teks. Bila butuh kontrol frame persis atau dialog sinkron bibir, rantai
interpolasi ini bukan alatnya.

## Input yang dibutuhkan

- Ide/naskah cerita, gaya visual, jumlah shot.
- Node.js 18+, npm, ffmpeg; kunci API Gemini (teks+frame); proyek Google
  Cloud dengan Vertex AI API aktif untuk Veo. Opsional MiniMax sebagai
  provider teks/gambar/video pengganti.
- Anggaran Veo disetujui dulu: biaya tumbuh per pasangan shot (N shot =
  N−1 klip transisi + 1 closing shot).

## Alur kerja

1. **Storyboard.** Model teks Gemini (`gemini-3-pro-preview`) menulis naskah
   storyboard per shot; model gambar (`gemini-3-pro-image-preview`)
   men-generate frame tiap shot dengan gaya dan jumlah shot pilihan.
   Periksa kontinuitas karakter, kostum, latar, dan arah pandang antar-frame
   — Veo menginterpolasi apa yang ada, termasuk kesalahan kontinuitas.
   Tiap shot JSON: prompt Inggris, duration, description, shotStory,
   heroSubject (ditempel ke prompt berikutnya demi konsistensi). Frame
   gagal tampil sebagai placeholder placehold.co; klik untuk generate
   ulang satu shot (referensi frame shot 1 + heroSubject). Simpan ke
   galeri agar bisa dimuat lagi.
2. **Analisis transisi (sliding window).** Untuk tiap pasangan berurutan
   A→B, Gemini menganalisis shotStory + frame kedua shot dan mengeluarkan
   prompt transisi spesifik + durasi yang wajib 4, 6, atau 8 detik (di
   luar itu dinormalisasi 6; gagal analisis memakai prompt cadangan
   generik 6 detik). Baca prompt ini di detail log: gerak yang mustahil
   (subjek teleport, kamera menembus dinding) diperbaiki di teks, bukan
   di klip.
3. **Klip Veo paralel.** `veo-3.1-generate-preview` menerima prompt +
   frame A (awal) + frame B (akhir) per pasangan, di-generate paralel,
   16:9 1080p dengan enhance_prompt + generate_audio aktif. Shot terakhir
   N mendapat closing shot tersendiri (prompt shot N + "Hold on the final
   frame with a gentle cinematic finish."), bukan berhenti mendadak.
4. **Sambung FFmpeg.** Klip transisi + closing diurutkan kronologis,
   disambung protokol concat stream copy `-c copy` tanpa re-encode jadi
   `full_story_xxx.mp4`. Lossless dan cepat, dengan syarat parameter klip
   seragam.
5. **Log + galeri.** Log video/storyboard persisten SQLite: tab terpisah,
   status started/generating/stitching/completed/error, detail berisi
   rencana transisi + tabel klip, ekspor JSON per log/semua, hapus/
   kosongkan. Galeri menyimpan storyboard + video (Lihat/Muat/Hapus);
   video selesai otomatis tersimpan ke galeri.
   Frontend React/Mantine port 5180, backend Express port 3005;
   `start_servers.sh` memasang dependensi dan menunggu kedua port.

## Parameter acuan (README repo)

- Env `backend/.env`: `GEMINI_TEXT_MODEL=gemini-3-pro-preview`,
  `GEMINI_IMAGE_MODEL=gemini-3-pro-image-preview`,
  `VERTEX_VEO_MODEL=veo-3.1-generate-preview`, `VERTEX_LOCATION=us-central1`.
- MiniMax opsional: teks MiniMax-M3 (wajib `LLM_PROVIDER=minimax`
  eksplisit), gambar image-01, video MiniMax-H3 2K (durasi dijepit
  4–15 detik); gambar/video otomatis pindah bila `MINIMAX_API_KEY`
  terisi.
- Panduan prompt bawaan: `guide/VideoGenerationPromptGuide.md` di repo.

## Output

- Storyboard (naskah + frame) di galeri, klip per transisi, dan
  `full_story_xxx.mp4` utuh; log run yang bisa diekspor.

## QA / verifikasi

- Tonton sambungan tiap pasangan: frame akhir klip = frame awal berikutnya,
  tidak ada lompatan subjek/cahaya.
- Closing shot menahan akhir dengan wajar, tidak membeku kaku.
- Durasi total = jumlah durasi transisi + closing; file hasil concat
  terputar utuh tanpa re-encode.
- Biaya per klip tercatat dari log sebelum run berikutnya yang lebih besar.

## Jebakan umum

- Frame storyboard tidak kontinu (wajah/kostum berubah) lalu berharap Veo
  memperbaikinya; interpolasi justru mengabadikan perubahan itu sebagai
  morph.
- Terlalu banyak shot untuk anggaran: tiap shot tambahan = satu klip Veo.
- Nama model preview berubah/dihentikan; kunci versi di env dan uji satu
  pasangan dulu sebelum paralel penuh.
- Parameter klip tidak seragam membuat `-c copy` bermasalah; samakan
  resolusi/fps sejak generate.

## Lisensi bahan

Repo Apache-2.0. Layanan Gemini/Vertex/MiniMax berbayar sesuai syarat
masing-masing. Ringkasan kata sendiri; contoh frame/video repo tidak
disalin. Dossier: `research/storygen-atelier.md`.
Fidelitas: 1:1 dengan deviasi tercatat.
