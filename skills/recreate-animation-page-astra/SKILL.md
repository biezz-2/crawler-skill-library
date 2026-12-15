---
name: recreate-animation-page-astra
description: Rekreasi format animasi vertikal sebagai kode ala Bruno — style bible JSON dari 4 video, renderer 720x1280 30fps, diff loop, episode baru cukup JSON.
---

# How to recreate ANY ANIMATION PAGE with GPT 6.3 ASTRA (FREE prompts) (@BrunoF566)

Sumber: https://x.com/BrunoF566/status/2132221526166683784 (artikel 14 Des 2026, dibuka
penuh di live browser Maringai 2026-12-15, hanya-baca). Dossier:
`research/recreate-animation-page-astra.md`. "GPT 6.3 Astra" dan klaim "ANY" adalah
**klaim penulis**. Catatan: ini rekreasi format animasi vertikal, bukan halaman web —
tafsir lama skill ini salah dan sudah diganti.

## Sistem

Animasi sebagai kode, karakter = fungsi, caption font asli, kamera = angka.
Stack: Codex/ChatGPT desktop + model klaim penulis; Python + Cairo **atau** HTML Canvas +
FFmpeg; **720×1280, 30fps**; JSON per episode; SFX disintesis di kode sinkron timestamp
JSON; **6 still QC** sebelum render penuh.
Aturan: curi **format**, bukan karakter/cerita; hook di detik pertama.

Contoh format penulis: oddhourtales (horor vektor datar, kamera tetap + slow push-in,
notepad aturan, HUD game, caption lower-third 1 kata aksen, kartu voting) dan allyollyo
(menyetir low-poly malam, 16:9 dalam frame vertikal bar hitam caption, 4 shot hard cut,
tanpa voice, audio kejadian layar).

## Workflow (4 prompt inti penulis, diringkas berparameter)

1. **Style bible JSON** dari 4 video referensi `{{VIDEO}}`: canvas, palette hex, character,
   backgrounds, camera, captions, audio, structure beat/detik, engagement, fixed vs
   variable. Yang tidak terbukti tulis `unsure` — jangan menebak.
2. **Renderer** MP4 vertikal: satu fungsi per scene, satu JSON per episode
   `{{EPISODE_JSON}}`. Karakter digambar fungsi dari parameter, bukan aset tempel.
3. **Diff loop**: bandingkan hasil vs referensi, daftar 10 perbedaan terbesar, perbaiki
   5 teratas, ulangi sampai sisa perbedaan <3. Cek 6 still QC sebelum render penuh.
4. **Episode baru = JSON baru saja**: caption <6 kata (1 kata aksen), hook detik pertama,
   penutup dua opsi/pelajaran (mis. kartu voting).

## QA / jebakan

- Format boleh ditiru, karakter/cerita/font berlisensi tidak — ganti dengan milik sendiri
  dan catat deviasinya.
- Caption font "asli" hanya bila lisensinya memang mengizinkan; kalau tidak, padanan
  terdekat + catatan.
- Still mirip ≠ gerak sama: diff loop menilai beat/timing/kamera, bukan satu frame.
- Monetisasi yang disebut penulis (afiliasi Glitchy + ManyChat DM keyword) adalah klaim
  penulis, bukan rekomendasi; jangan jadikan janji penghasilan.
- Biaya langganan/model nyata; render penuh hanya setelah 6 still QC lolos.

## Audit 1:1 2026-12-15

Lihat `docs/audit-1-1/recreate-animation-page-astra.md` untuk bukti screenshot sumber vs hasil,
perbedaan yang diperbaiki, deviasi + sebab, dan vonis fidelitas terbaru.
