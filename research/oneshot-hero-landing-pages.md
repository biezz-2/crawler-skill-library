# Dossier: oneshot-hero-landing-pages

Penulis sumber: nroadley. Sumber:
https://github.com/nroadley/Creating-Oneshot-Hero-Landing-Pages
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(bukan terverifikasi penuh — skill tidak dijalankan di Antigravity, tidak ada
video Omni yang di-generate, tidak ada perbandingan screenshot hasil vs demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/nroadley/Creating-Oneshot-Hero-Landing-Pages (README penuh via browser.open) | 2026-12-15 | Terbuka: commit 83a1abe, 5 commit, 139 bintang (audit; dossier awal 137), 12 fork (saat crawl), MIT, dibuat 2026-08-14. Root hanya LICENSE, README.md, SKILL.md. |
| https://github.com/nroadley/Creating-Oneshot-Hero-Landing-Pages/blob/main/SKILL.md (penuh, 285 baris; koreksi audit, dossier awal salah tulis 509) | 2026-12-15 | Terbuka: pipeline 4 langkah, pedoman desain, generator Python Omni, scaffold scrub 400vh lengkap dengan angka opacity/lerp. Kode tidak disalin ke demo; parameter diringkas. |
| Pos X Lunar via `research/antigravity-nano-banana-3.md` | 2026-12-15 | Repo #11 dari 16: "hero parallax video satu prompt". |

## Bahan persis penulis

- Skill Antigravity (AGY) `creating-oneshot-landing-pages`: satu prompt →
  landing page hero parallax digerakkan video (video scrubbing). Pasang global
  ke `~/.gemini/config/skills/creating-oneshot-landing-pages`, per-workspace ke
  `.agents/skills/…`, atau zero-install: minta agen membaca SKILL.md dari URL.
  Panggil `/creating-oneshot-landing-pages <prompt>` atau bahasa alami.
- Contoh prompt README: Lumina (bengkel gitar akustik kayu cedar reklamasi
  Pacific Northwest), Nomad Foils (hydrofoil elektrik serat karbon), studio
  keramik Kyoto (mangkuk matcha bakar kayu). Demo memakai Lumina sebagai
  contoh bawaan, diparafrase Bahasa Indonesia.
- Pipeline 4 langkah: (1) gambar referensi via `generate_image` Antigravity
  (Nano Banana / `gemini-3.1-flash-image`) ke `./assets/hero_ref.jpg` dll;
  (2) video via REST `gemini-omni-flash-preview`, 10 detik 16:9 .mp4 ke
  `./assets/` (prompt ditambah larangan teks/subtitle/overlay); (3) frontend
  `index.html` scaffold scrub sticky 400vh, tipografi terkunci progres,
  navigasi bersih; (4) server pratinjau lokal
  `python3 -m http.server 3000`, verifikasi aset video 200 OK, inspeksi layout.
- Syarat: Antigravity (lingkungan agen lain perlu adaptasi kecil) +
  `GEMINI_API_KEY` untuk video Omni.

## Parameter terukur (SKILL.md scaffold)

- Hero: kontainer `400vh`, anak sticky `h-screen`, `<video id="hero-video">`
  edge-to-edge `object-cover`, gradien hitam 60% bawah / 30% atas. Hero wajib
  elemen video, bukan canvas slideshow/gambar statis; showcase tambahan =
  video loop autoplay muted playsinline.
- Scrub: preload video sebagai Blob in-memory + `video.load()` (fallback src
  langsung); progres ternormalisasi dari rect hero; smoothing lerp
  `current += (target-current)*0.15` per frame rAF; seek hanya bila selisih
  waktu > 0,015 detik dan tidak sedang seeking.
- Tipografi terkunci progres (bukan transisi CSS berbasis waktu): fase 0
  opacity masuk 0,00–0,05 keluar 0,20–0,28, translateY −progres×40px;
  fase 1 masuk 0,28–0,38 keluar 0,55–0,65, (0,45−progres)×30px;
  fase 2 masuk 0,65–0,75 keluar 0,90–0,98, (0,80−progres)×30px.
  Scroll maju menampilkan, berhenti tetap terbaca, mundur menyembunyikan.
- Nav: satu komposisi fokus; logo + maks 2–4 tautan editorial, atau menu,
  tagline, satu CTA tenang, atau split 2+logo+2; tanpa penomoran mekanis
  01/02, tanpa ticker GPS/sensor/status palsu; nav berubah latar blur
  rgba(8,9,13,.85) setelah scrollY > 80.
- Larangan desain: ikon SVG dekoratif di kartu/judul/tombol, toy widget/
  simulator/mini-game/confetti, tombol audio/sintesis suara tak diminta,
  HUD scrubber/persen/dial di atas media, pill badge panjang (badge maks
  1–2 kata, nowrap), `overflow-hidden` di root (mematahkan sticky; pakai
  `overflow-x: clip`).
- Tipografi/warna scaffold: Cormorant Garamond + Plus Jakarta Sans (Google
  Fonts), latar #08090d, teks #f7f5f0; saran font Italiana/Space Grotesk,
  palet terkurasi terracotta/basalt/obsidian/titanium/alabaster.
- Generator Omni: POST `generativelanguage.googleapis.com/v1beta/interactions`,
  model `models/gemini-omni-flash-preview`, thinking_level high,
  response_format video 16:9 durasi 10s, input teks + gambar referensi PNG
  base64, header `x-goog-api-key`. (Diringkas; kode tidak disalin.)

## Lisensi

MIT, "AS IS"; disclaimer bukan produk resmi Google. Dibangun dengan
Antigravity + Gemini 3.7 Flash (klaim README). Demo orisinal: scaffold
parameter diringkas kata sendiri, tidak menyalin kode SKILL.md.

## Tidak terverifikasi

- Model `gemini-3.1-flash-image`, `gemini-omni-flash-preview`, "Gemini 3.7
  Flash": nama persis dari repo, ketersediaan/harga/kuota tidak diverifikasi
  ke Google; status preview bisa berubah.
- Kelancaran scrub Blob di browser nyata dan ukuran file video 10 detik:
  tidak diuji.
- Klaim pos Lunar mengaitkan repo ini ke Nano Banana 3; repo menyebut Nano
  Banana (`gemini-3.1-flash-image`) + Omni. Selisih dicatat.

## Deviasi demo dari 1:1

- Demo offline tanpa video Omni: adegan hero digambar lapisan SVG prosedural
  (hutan cedar, bengkel, gitar) yang di-zoom/pan mengikuti progres scroll
  meniru scrub video 10 detik; ini melanggar aturan repo "hero wajib video"
  secara sadar karena tidak ada aset video berlisensi/API — ditandai di UI.
- Audit 2026-12-15: tinggi scrub demo kini 400vh sama dengan scaffold;
  opacity fase (termasuk fase 0 mulai 0 di progres 0), lerp 0,15 untuk
  lapisan, ambang nav 80px, gradien 60/30, dan font Cormorant Garamond +
  Plus Jakarta Sans sama. Pointer-parallax dan hint HUD demo lama dihapus
  karena tidak ada di scaffold / melanggar aturan HUD.
- Panel prompt mengganti merek/judul/fase secara lokal (simulasi satu prompt),
  bukan generate gambar/video. Bahasa Indonesia.

## Status fidelitas

**1:1 dengan deviasi tercatat** — pipeline, pedoman desain, dan parameter
scrub/opacity mengikuti SKILL.md yang dibuka penuh; medium hero prosedural
pengganti video Omni, belum terverifikasi penuh.


## Gelombang 4 (2026-12-16)

Sumber README @83a1abe dibaca ulang: skill satu prompt, Nano Banana, video Omni 10 detik, scrub sticky 400vh. Cacat demo lama: preset Nomad/Kyoto hanya mengganti teks, adegan tetap Lumina. Diperbaiki: adegan SVG per preset benar-benar berganti (hydrofoil/laut, mangkuk matcha/kiln) + palet langit, scrub/timing fase scaffold dipertahankan. Deviasi: medium SVG prosedural bukan video Omni; prompt panel simulasi lokal berlabel. Status tetap 1:1 dengan deviasi tercatat.
