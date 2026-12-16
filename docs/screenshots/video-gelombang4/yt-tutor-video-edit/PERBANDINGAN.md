# Bukti banding gelombang 4 — yt-tutor-video-edit (2026-12-16)

## Sumber yang benar-benar dibuka hari ini

- `https://github.com/julianromli/ai-skills/tree/main/skills/yt-tutor-video-edit`
  publik, tidak gated: halaman folder ter-fetch (references/, scripts/,
  SKILL.md) dan repo di-clone dangkal ke /tmp, HEAD
  `328d3d9cfb0c31adfb540b8ca44fd886a0bb087d` (2026-12-16 12:02 WIB)
  [VERIFIED]. Clone dihapus sesudah dibaca.
- Dibaca sebagai teks: `SKILL.md` utuh (120 baris, 1.231 kata),
  `references/app-formats.md` utuh (51 baris), kepala/docstring 9 skrip
  (`add_zooms.py`, `build_srt.py`, `cap_zooms_camera.py`,
  `check_edges.py`, `cleanshot.py`, `export_transcript_5w.py`,
  `fix_names.py`, `loudmic.py`, `merge_parts.py`), baris README repo.
  Skrip sumber **tidak dijalankan**; teks/kode/aset tidak disalin.
- `cap-course-edit` **tidak ada** di `skills/` clone (hanya
  `yt-tutor-video-edit` yang cocok pola cap/yt) [VERIFIED] — mesin
  transkripsi/timeline/I/O memang di luar repo.
- Tidak ada LICENSE di root maupun folder skill [VERIFIED clone];
  LICENSE yang ada milik skill lain. Entri tetap ringkasan orisinal +
  atribusi.
- Tidak ada screenshot sumber live: subagent ini tidak punya live
  browser; permukaan sumber adalah teks SKILL.md/app-formats di atas.
  Screenshot banding = demo lama vs demo baru.

## Parameter terverifikasi yang masuk demo

- Jeda dirapatkan: `--pad-head 0.35 --pad-tail 0.55 --style keep`,
  tanpa `--silence`; transkripsi AssemblyAI `--language id
  --model universal-2`.
- Selalu potong: penanda "cut" + take sebelumnya, retake, gagap,
  "test test", dikte saat mengetik, gumaman tunggal ≤ −6 dB, bunyi
  `review.sounds.json`; potongan di waktu kata; jebakan kata palsu
  ASR ≥ 2,4 dtk → transkrip ulang 10–15 dtk.
- Zoom manual 1,5×, satu per prompt, hanya saat prompt terbaca,
  jangan zoom output AI/dashboard/harga, pecah > 50 dtk, anchor
  0..1 dari kiri-atas.
- SRT maks 5 kata/cue + perbaikan nama regex per video ("cloud"
  hampir selalu Claude, cek per kasus); chapter ±1 per 1,5 menit;
  offset SRT gabungan dari durasi terekspor (ffprobe).
- Audio −14 LUFS, TP ≤ −1,5 dB (lama ±−28 LUFS); Cap mic puncak
  ±−4,5 dB @ −32 LUFS → naikkan saat merge; Shotbase cek sinkron 0 ms.
- HEVC `hevc_videotoolbox` 8 Mbps ≤1440p / 12 Mbps di atasnya,
  8–9× lebih kecil, SSIM ≥ 0,99; CleanShot ±17 GB/proyek, ekspor
  67–107 Mbps.
- Gerbang konfirmasi: tulis pertama format baru, ubah volume, hapus
  file, merge bila disk < 1,2× bagian; aplikasi tertutup; backup
  sebelum tulis pertama; yang boleh ditanyakan hanya kebijakan zoom,
  offset kamera, siapa mengekspor.
- Format aplikasi: Cap wajib CLI + trim tidak menggeser zoom;
  Shotbase zoom 150 + mic terpisah + priming AAC 0,044 dtk;
  CleanShot document.json mode 1 manual, tanpa CLI.

## Vonis demo lama: AI slop papan kartu

Empat kartu "SCENE 01–04" generik, tombol hanya menggeser highlight,
parameter kunci hilang (pad, 1,5×/50 dtk, TP, bitrate, gerbang
konfirmasi, format aplikasi), tidak ada transkrip/timeline/output
nyata (SRT, chapter, laporan), tidak ada MP4.

## Perbaikan gelombang 4

| Aspek | Sumber asli | Demo lama | Demo gelombang 4 |
|---|---|---|---|
| Permukaan | meja edit: transkrip per kata + timeline + monitor | 4 kartu film | monitor rekaman sintetis + timeline ZOOM/V1/SRT + transkrip klik potong/pulihkan |
| Potong | aturan cut/retake/gumaman, pad 0,35/0,55 | teks kartu | aturan diterapkan nyata: 44,0 → 40,6 dtk, slider pad mengubah durasi + SRT |
| Zoom | manual 1,5× anchor 0..1, pecah >50 dtk | teks kartu | klik monitor menetapkan anchor, pratinjau scale 1,5×, peringatan pecah >50 dtk |
| SRT/chapter | maks 5 kata, regex nama, ±1/1,5 mnt | teks kartu | SRT nyata 10 cue maks 5 kata (cloud→Claude, kap→Cap), chapter, unduh .srt/.txt |
| Audio/HEVC | −14 LUFS TP −1,5, 8/12 Mbps | teks kartu | slider LUFS + peringatan clipping peak, estimator HEVC vs ekspor 67–107 Mbps |
| Tulis/lapor | gerbang konfirmasi + laporan per bagian | tidak ada | 5 gerbang mengunci tombol tulis; laporan tabel potongan + terberani + zoom + backup, unduh .md |
| Format aplikasi | app-formats.md 3 aplikasi | disebut nama | tab Shotbase/Cap/CleanShot isi terverifikasi |
| Video utuh | ekspor siap unggah | tidak ada | `example.mp4` lokal HEVC + poster, dilabeli sintetis |

## MP4 lokal [VERIFIED ffprobe + loudnorm 2026-12-16]

`demos/yt-tutor-video-edit/example.mp4`: HEVC (libx265, target 8 Mbps,
aktual 2,10 Mbps karena frame datar), 1280×720, 24 fps, 384 frame,
16,000 dtk, AAC 192k, loudnorm dua pass dari audio sintetis −28,34 LUFS
menjadi terukur **−14,01 LUFS, TP −3,11 dB**. Decode penuh OK.
Isi: pembuka → zoom prompt 1,5× → proses → zoom prompt kedua
(nama sudah diperbaiki di subtitle) → ekspor −14 LUFS/HEVC → kartu
laporan. Bukan ekspor Shotbase/Cap/CleanShot, bukan keluaran
cap-course-edit; suara nada sintetis, bukan narasi manusia.

## QA

- Desktop 1440×900 + mobile 390×844 + zoom + penuh/laporan:
  screenshot di folder ini. Cacat ditemukan sendiri: grid blowout
  mobile (scrollWidth 483 > 390) → `min-width:0`, sesudahnya 375;
  label monitor menimpa timecode mobile → disembunyikan; tag chapter
  MP4 terpotong crop zoom → digambar sesudah zoom, render ulang.
- Smoke headless `#report`: laporan muncul, 44,0 → 40,6 dtk,
  SRT 10 cue maks 5 kata, "Kalau Claude error, cek", chapter
  "00:00 Pembuka" [VERIFIED dump-dom].
- `data/catalog.json` tidak diedit; tidak commit/push/deploy.

## Status fidelitas

Tetap **partial terhalang**: cap-course-edit (AssemblyAI, bangun
timeline, I/O Shotbase/Cap) tidak termasuk repo, aplikasi
Shotbase/Cap/CleanShot X + proyek nyata tidak tersedia di VM ini,
skrip sumber tidak dijalankan, tanpa lisensi eksplisit sehingga
teks/kode tidak disalin. Yang naik: logika keputusan + parameter
kunci kini bekerja nyata atas data sintetis, bukan papan kartu.
