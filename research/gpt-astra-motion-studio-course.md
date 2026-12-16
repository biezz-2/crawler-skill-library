# Dossier: gpt-astra-motion-studio-course

Penulis sumber: slash1s (@slash1sol). Judul katalog: "GPT-6.3 Astra: How to Turn It Into a
Motion Studio (Full Course)". Sumber: https://x.com/slash1sol/status/2132187700958572639
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan
terverifikasi penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| Kursus X slash1s 14 Des 2026 | 2026-12-15 02:32–02:36 WIB | Dibuka penuh di live browser Maringai (hanya-baca), tanpa login wall/captcha. Ringkasan sah di `deep-dive-browser/x-findings.md`; prompt panjang tidak disalin utuh, perintah terminal boleh persis. |
| Sumber sekunder model (gelombang sebelumnya) | 2026-12-15 | GPT-6.3 Astra konsisten disebut rilis 11 Des 2026 di sumber sekunder yang mengutip OpenAI [LIKELY]; halaman resmi tidak dibuka langsung. |

Catatan koreksi: dossier lama menyebut artikel "tidak terbaca" (x.com terblokir fetch) dan
memakai konteks ekosistem Movez/Sulat sebagai pengganti. Sekarang isi kursus slash1s sendiri
terbaca; konteks Movez/Sulat tidak lagi disajikan sebagai bahan kursus ini.

## Prinsip & stack penulis

Prinsip: model menulis program yang menggambar tiap frame, render, menonton, memperbaiki —
**Brief → Code → Render → Watch → Fix**.

Stack: Codex berbayar + "GPT-6.3 Astra" (**klaim penulis**), Persistent mode, HyperFrames
HeyGen (Apache 2.0 **klaim penulis**; github.com/heygen-com/hyperframes, hyperframes.studio,
MCP mcp.heygen.com/mcp/hyperframes), Blender, FFmpeg, Node ≥22.19.

Perintah kunci (persis dari temuan):

```
npm install -g @openai/codex@latest
/model gpt-6.3-astra
codex plugin marketplace add heygen-com/hyperframes
codex plugin add hyperframes@hyperframes
npx skills add heygen-com/hyperframes
npx hyperframes init / dev / check / render / doctor / lint / browser ensure
npx hyperframes add flash-through-white / data-chart
```

`npx skills add` memasang 6 core skills; `/hyperframes-registry` ±450 blok (**klaim penulis**);
`/reverse-any-video` untuk membedah video referensi.

## Komposisi contoh terukur

HTML 1920×1080, durasi 10 detik, clip dengan `data-start`/`data-duration`/`data-track-index`;
GSAP timeline **paused** terdaftar di `window.__timelines`.

| Elemen | Gerakan | Durasi | Ease | Mulai |
|---|---|---|---|---|
| Bulan | y 330→0 | 2,6 | power3.out | 0,2 |
| Judul | y 420→0 + opacity | 2,4 | power4.out | 1,1 |
| Judul (fade keluar) | opacity→0 | 0,5 | — | 6,8 |
| End-card | masuk | 0,7 | — | 7,5 |

Judul di track **bawah** bulan: judul terbit dari balik horizon (z-index/urutan track adalah
keputusan komposisi, bukan dekorasi). Demo merekreasi persis tabel ini dalam komposisi
1920×1080 yang diskalakan responsif, dengan kontrol play/pause/scrub.

## Workflow penulis

- Motion library: 1 gerakan per komponen, nama deskriptif, preview sebelum dipakai.
- Ide dulu: minta 10 ide, lalu **berhenti** — manusia memilih sebelum produksi.
- First cut 60fps + SFX di tiap hit.
- Catatan revisi bertimestamp.
- Self-review: tonton 2× dengan suara sebelum menyatakan selesai.
- Paket 10 prompt: setup studio, reference breakdown, ideas first, first cut, self-review,
  overnight /goal, 3D shot Blender, soundtrack tempo, animate still, fix render —
  berparameter placeholder `{{FILE}}` `{{CONCEPT}}` `{{SECONDS}}` `{{WHO}}` dst.
  (diringkas di demo/SKILL; teks panjang tidak disalin).

## Lisensi / klaim belum terverifikasi

- "GPT-6.3 Astra" sebagai model yang dipakai penulis, lisensi Apache 2.0 HyperFrames, dan
  ±450 blok registry: klaim penulis, belum diverifikasi independen dalam gelombang ini.
- Codex berbayar; Persistent mode berjam-jam tanpa brief ketat berisiko biaya.
- Artikel X: tidak ada lisensi pakai ulang terbaca — ringkasan berkredit, perintah persis.

## Deviasi

- Teks judul/end-card dan gambar bulan-horizon demo adalah rekonstruksi kami mengikuti
  parameter terukur; temuan browser tidak memuat teks persis komposisi contoh.
- Demo memakai GSAP 3.14.2 vendor lokal repo (`../hyperframes/vendor/gsap.min.js`),
  wajib ikut tersalin; fallback CDN 3.12.5 dihapus 2026-12-15 (audit 1:1)
  agar versi tidak meleset. Easing fade judul (power1.inOut) dan end-card
  (power2.out) adalah pilihan demo, dilabeli di demo. Frame awal demo =
  poster 3,5 dtk (judul sudah terbit); `?t=<detik>` untuk frame tertentu.
- Render MP4 HyperFrames tidak dijalankan; demo adalah komposisi HTML interaktifnya.
- Gelombang motion 1 (2026-12-16): demo lama dinilai bukan templat generik (loop
  Brief→Code→Render→Watch→Fix, clip `data-start`/`data-duration`/`data-track-index`,
  GSAP paused `window.__timelines`, parameter persis, 10 prompt, perintah setup, klaim
  dilabeli), jadi HTML dipertahankan dan ditambah hasil render lokal
  `demos/gpt-astra-motion-studio-course/example.mp4` (1920×1080, 10,0 dtk, 30fps,
  650.408 byte, SHA256 `3aaf566d…e6ab2`): komposisi yang sama dirender per frame
  Python/PIL + FFmpeg lokal tanpa kredit, easing GSAP powerN.out = 1−(1−t)^(N+1),
  SFX hit sintesis kode di 0,2/1,1/6,8/7,5 dtk. Ini menjalankan loop penulis
  (render→tonton→fix: kawah bulan dua kali terlalu gelap, diperbaiki), tetapi
  toolchain-nya bukan HyperFrames/Codex penulis. Font render Liberation Serif/Mono
  (pengganti Georgia/monospace demo HTML). Bukti frame t=0,5/1,8/3,5/7,0/8,5 +
  contact-sheet + poster demo HTML di
  `docs/screenshots/motion-gelombang1/gpt-astra-motion-studio-course/`; frame 1,8 dtk
  membuktikan judul terbit dari balik horizon, 7,0 fade judul, 8,5 end-card. Tidak ada
  screenshot sumber X untuk perbandingan pixel; status fidelitas tidak naik.

## Status fidelitas

**1:1 dengan deviasi tercatat** — prinsip, stack, perintah, dan parameter komposisi mengikuti
temuan live browser; belum terverifikasi penuh karena tidak ada perbandingan screenshot
sumber-vs-demo.
