# Dossier: Ekstraksi skill video trading observers

Sumber dibuka 2026-12-15: video-skill-extract/source.info.json, ffprobe source.mp4 + audio16k.wav, hitung frame/sheet, custom-skills/trading_bot_observers/SKILL.md (19.811 B, 3.077 kata, 0 em dash).

## Bahan persis
Sumber pihak ketiga: video X Hrundel75 status 2132290994041446478 (upload 2026-12-14), prompt bergulir "bot-observers". Ekstraksi: source.mp4 50.162.688 B 1440x2160 30fps 117,701 dtk AAC 44,1kHz; frames1s/ 118 frame per detik; full/ 13 frame resolusi penuh tiap ±10 dtk; sheets/ 6 sheet; audio16k.wav 3.766.540 B PCM 16kHz mono 117,702 dtk — isinya musik saja, tanpa narasi, jadi seluruh isi skill dari teks frame. 141 file di luar venv (venv sampah lingkungan).
Hasil skill: 5 observer read-only (Decision Auditor, Missed Signal Hunter, Fill Analyst, Drift Monitor, Failure Investigator), shared memory/clock, strategi tetap milik user, observer tidak pernah trading, tanpa seed phrase/secret, mode PREPARE sebelum bot ada, SQLite event store append-only.

## Lisensi
Video/frame milik pengunggah X — JANGAN salin source.mp4/frame ke repo publik (demo tidak memakai frame asli). Skill hasil ekstraksi parafrase terstruktur milik Maringai; bukan saran finansial.

## Tidak terverifikasi / deviasi
Klaim "40 section bertanda" dari katalog tidak terverifikasi ulang hitungannya di dossier ini; struktur skill final 12 heading. Demo lama mengarang nama observer (tren/likuiditas/...) — diperbaiki ke 5 peran asli.
Status fidelitas: 1:1 dengan deviasi tercatat (pola ekstraksi, tanpa frame pihak ketiga).

## Audit 1:1 2026-12-15

Klaim "40 section" kini terverifikasi dari inventaris sumber di
skill hasil: 41 tag urut (`prompt` … `reference`), 40 section isi
di antaranya, `reference` adalah promosi referral yang dikeluarkan
dari workflow. Demo lama mengarang 40 kartu (5 observer × 8 kategori
berulang, filter tidak cocok dengan data sehingga beberapa filter
kosong, label timeline terpotong, teks "frame mock") — ditulis
ulang memakai 41 tag persis, lima peran observer persis, dan
statistik ekstraksi dossier (118 frame 1 fps, 13 frame penuh,
6 sheet, audio musik tanpa narasi). Frame/video pihak ketiga
tetap tidak ditampilkan.
