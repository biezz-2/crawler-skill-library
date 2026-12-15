---
name: openai-fm
description: Demo web resmi OpenAI (openai.fm, repo openai/openai-fm MIT) untuk mencoba model gpt-4o-mini-tts — pilih 1 dari 11 suara, atur gaya lewat instruksi "vibe", dengarkan, lalu salin snippet API-nya. Gunakan untuk memilih suara+gaya narasi sebelum produksi TTS berbayar.
---

# openai.fm

## Kapan dipakai

Saat harus memilih suara dan gaya penyampaian untuk narasi/TTS OpenAI sebelum
menghabiskan kuota API: uji naskah yang sama pada beberapa suara dan instruksi
gaya, catat kombinasi terbaik, lalu reproduksi persis lewat Speech API.
Bukti: situs https://openai.fm/ dan repo https://github.com/openai/openai-fm
(HEAD terverifikasi 2025-12-04) — dossier lengkap `research/openai-fm.md`.

## Bahan persis [VERIFIED dari repo]

- Model: `gpt-4o-mini-tts` via `POST https://api.openai.com/v1/audio/speech`
  dengan parameter `model`, `voice`, `input`, dan `instructions` (opsional).
- 11 suara (repo HEAD 2025-12-04): alloy, ash, ballad, coral (default),
  echo, fable, onyx, nova, sage, shimmer, verse. Berbintang = ekspresif:
  ash, ballad, coral, sage, verse. Daftar situs live bisa berubah sesudah
  HEAD itu — audit 2026-12-15 menemukan klaim pihak ketiga yang saling
  bertentangan soal suara baru, belum terverifikasi ke situs/repo primer;
  cek grid Voice live sebelum mengutip daftar ini sebagai daftar hari ini.
- 29 preset "vibe" (Calm, Dramatic, Fitness Instructor, Serene, Robot, Santa,
  Noir Detective, dll.), masing-masing pasangan naskah contoh + prompt instruksi.
- Batas: naskah & instruksi dipotong 1000 karakter di API (UI 999).
- Stack demo: Next.js 15 + React 19 + Tailwind 4 + zustand; lisensi kode MIT
  (© 2025 OpenAI). API-nya sendiri berbayar per penggunaan, butuh API key.

## Workflow

1. Buka https://openai.fm/ (checkpoint anti-bot mungkin muncul di fetch
   otomatis; browser biasa umumnya lolos).
2. Pilih suara di grid **Voice** (bintang = ekspresif; tombol abu-abu =
   acak). Mulai dari coral/sage/ash untuk narasi umum.
3. Pilih preset di **Vibe** atau tulis instruksi sendiri dengan struktur
   terbukti dari preset resmi:
   `Voice Affect: … / Tone: … / Pacing: … / Emotion: … / Pronunciation: … /
   Pauses: …` — sebut kata yang harus ditekankan dan di mana jeda diletakkan.
4. Tulis naskah di **Script** (≤999 karakter per uji; potong per paragraf
   untuk naskah panjang). Mengedit naskah tidak ditimpa saat ganti vibe;
   tombol Reset mengembalikan naskah preset.
5. **Play** → dengarkan; label berubah Busy → Stop. Bandingkan 2–3 suara
   dengan naskah + instruksi yang sama persis sebelum memutuskan.
6. **Download** untuk menyimpan audio contoh (wav di Chrome, mp3 di browser
   lain; nama `openai-fm-{voice}-{vibe}.{ext}`), **Share** untuk tautan
   kombinasi terpilih.
7. Untuk produksi: nyalakan switcher mode developer (kanan atas), salin
   snippet Python/JavaScript/cURL — snippet sudah berisi model, suara,
   naskah, dan instruksi yang sedang aktif. Jalankan dengan API key sendiri;
   jangan mengandalkan demo web untuk batch.

## Output

- Kombinasi terpilih: suara + instruksi gaya (simpan teksnya verbatim).
- Audio contoh hasil Download untuk perbandingan/QA.
- Snippet API siap jalan untuk pipeline produksi.

## QA/verifikasi

- Dengarkan penuh: pelafalan nama/angka, jeda, dan apakah instruksi benar-
  benar diikuti (model bisa mengabaikan sebagian instruksi [LIKELY]).
- Uji kata sulit (nama merek, singkatan, angka) dalam naskah uji terpisah.
- Cek durasi/format file unduhan (ffprobe) sebelum masuk pipeline video.
- Catat tanggal uji + suara + instruksi; perilaku model bisa berubah.

## Jebakan umum

- Demo web bukan jaminan kuota/ketersediaan API produksi; biaya deploy
  publik ditanggung pemilik API key (peringatan README repo).
- Jangan masukkan naskah rahasia ke demo publik.
- Instruksi terlalu panjang/bertentangan membuat hasil tidak konsisten —
  pakai struktur 5–6 baris berlabel seperti preset resmi.
- Lisensi MIT hanya untuk kode demo, bukan merek/logo OpenAI.

## Sumber + lisensi

- Situs: https://openai.fm/ · Repo: https://github.com/openai/openai-fm (MIT)
- Docs TTS: https://platform.openai.com/docs/guides/text-to-speech
- Dossier riset: `research/openai-fm.md` (parameter UI terukur + deviasi demo)
- Demo katalog ini mereplikasi UI/token/preset aslinya, tetapi audio dibuat
  prosedural/Web Speech lokal tanpa API key — bukan suara model aslinya.
