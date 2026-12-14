---
name: gpt-astra-motion-studio-course
description: Menyusun motion studio di atas GPT-6.3 Astra + Codex; artikel kursus slash1sol belum terbaca, skill ini memakai bahan model terverifikasi dan konteks ekosistem berlabel jelas.
---

# GPT-6.3 Astra: How to Turn It Into a Motion Studio (Full Course) (@slash1sol)

Sumber: https://x.com/slash1sol/status/2132187700958572639 — artikel tidak terbaca
(x.com terblokir fetch, 2026-12-15); hanya judul/meta terverifikasi. Kurikulum, peran agen,
dan prompt slash1sol TIDAK dikutip di sini karena belum dibaca. Dossier:
`research/gpt-astra-motion-studio-course.md`.

## Bahan terverifikasi

- GPT-6.3 Astra [LIKELY, sumber sekunder konsisten mengutip OpenAI, rilis 11 Des 2026]:
  ChatGPT Work + Codex (Plus ke atas, bertahap), API `gpt-6.3-astra` $8/$40 per 1M token,
  output teks saja. Persepsi audio+video langsung; Persistent mode Codex berjam-jam.
  "Membuat video/animasi" = menulis kode yang merender animasi, bukan model video.
- Konteks ekosistem (stack Movez @0xMovez diperiksa Sulat 14 Des 2026 — BUKAN isi kursus ini):
  rantai "skill, scene, motion, sound, final cut"; Codex CLI harness (Apache-2.0);
  satu renderer saja — Remotion (React, plugin 12 skill, lisensi sendiri: gratis ≤3 karyawan,
  di atasnya berbayar) ATAU HyperFrames (HTML+GSAP, Apache-2.0); LottieFiles motion-design
  skill (MIT) untuk timing/easing; speech butuh OPENAI_API_KEY; Whisper (MIT) caption;
  FFmpeg encode. Uji Sulat: 15s 1920×1080 30fps (450 frame) ±7 menit.
  Peringatan: entri Sora sample app di daftar itu mati (Videos API tutup 24 Sep 2026).

## Workflow (sintesis kami dari bahan di atas)

1. Brief tertulis: durasi, rasio, fps, beat per detik, gaya, kriteria lolos. Storyboard +
   beat sheet sebelum render apa pun.
2. Pilih satu renderer berdasarkan lisensi tim, bukan hype; kunci versi tool di catatan proyek.
3. Agen menulis scene/motion sebagai kode deterministik (frame = fungsi waktu), preview
   still per beat dulu, render penuh hanya setelah preview disetujui.
4. Suara + caption kata-per-kata, lalu encode FFmpeg; catat tool yang benar-benar dipakai
   dan yang gagal (seperti NOTES.md pada uji Sulat).
5. Review: putar hasil penuh, bandingkan timing/easing terhadap brief; analisis video oleh
   Astra adalah petunjuk cek (vendor: bisa tidak lengkap/akurat), vonis tetap manusia.

## QA / jebakan

- Jangan atribusikan stack Movez/Sulat ke slash1sol; bila artikel terbaca nanti, perbarui skill.
- Cek lisensi Remotion sebelum kerja berbayar tim >3 orang; HyperFrames Apache-2.0 lebih bebas.
- Kredit/API: Astra, speech, dan image tool bisa berbayar/tergantung login — uji kecil dulu.
- Persistent mode berjam-jam tanpa brief ketat = detour mahal; beri scope + titik berhenti.
