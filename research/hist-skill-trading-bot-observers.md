# Dossier: Skill Trading Bot Observers (`hist-skill-trading-bot-observers`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/trading_bot_observers/`
(SKILL.md utuh 421 baris, skill.yaml), salinan + zip di your_files, katalog, wrapper + demo lama.
Video X sumber tidak dibuka ulang; inventaris sumbernya ada di SKILL.md sendiri.

## Bahan persis (terverifikasi di disk)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 19.811 | Lima observer, kontrak event, kasus kalibrasi, dashboard, acceptance, inventaris sumber |
| skill.yaml | 318 | name `trading_bot_observers`, include_in_prompt false |

Total 2 file / 20.129 byte (cocok katalog). SHA256 SKILL.md:
`1c98814eb43cf7e0eda946fea09ce3fa73dc95a072b818ae76b9f05e9f3f5fa8`, identik dengan
salinan `~/workspace/your_files/trading-bot-observers-skill/SKILL.md` dan zip 8.482 byte
(isi sama 2 file). Tanpa LICENSE, tanpa kode: skill ini spesifikasi pembangunan,
bukan bot dan bukan observer yang sudah jalan.

## Aturan kunci

- Lima observer read-only persis: DECISION AUDITOR (rekonstruksi dari fakta saat itu),
  MISSED SIGNAL HUNTER (peluang yang tidak ditindak), FILL ANALYST (intended vs aktual),
  DRIFT MONITOR (perubahan perilaku di kondisi sebanding), FAILURE INVESTIGATOR
  (defek berulang + uji satu remedy). Strategi sepenuhnya milik pengguna; observer
  tidak pernah trading.
- Mulai mode PREPARE sebelum bot ada: paket pertama = format event, alat rekam, contoh
  log, instruksi lima agen, perintah replay, dashboard. Proyek Python kecil, event store
  append-only SQLite, fixture di database terpisah, tes offline.
- Wewenang: baca data event ter-redaksi, tulis hanya temuan sendiri. Dilarang order,
  cancel, tanda tangan transaksi, ubah parameter live, deploy patch. Jangan pernah minta
  seed phrase / secret exchange. Usulan perubahan = eksperimen yang butuh persetujuan.
- Hitungan di kode deterministik; LLM hanya menjelaskan bukti + usul tes tambahan.
- Kontrak event tiap record: event_id, session_id, bot_id, strategy_version, config_hash,
  market_id, event_type, source_time, received_at, recorded_at (+ decision/order/fill id
  bila ada), UTC presisi eksplisit, identifier + satuan mentah dipertahankan; meme coin
  Solana wajib network/mint/pool/quote mint/decimals, ticker saja tidak cukup.
- Referensi stream independen dari keputusan bot; yang tidak teramati dilabeli
  UNOBSERVABLE + sebut record yang membukanya. Hasil hipotetis tidak masuk profit terealisasi.
- Dashboard 5 view (Decisions, Missed Setups, Execution, Drift, Incidents), review
  harian/mingguan, alert kesehatan terpisah dari laporan kinerja, kanal eksternal hanya
  setelah pengguna mengonfigurasi. Sambung bot nyata belakangan via adapter read-only,
  buktikan urutan keputusan bot tidak berubah.

## Parameter terukur (kasus kalibrasi fiktif di skill)

- Auditor: aturan close >100 + volume >=300; close 101 volume 320, masuk lalu rugi ->
  RULES_FOLLOWED; hasil negatif saja bukan bukti aturan salah implementasi.
- Hunter: feed independen kualifikasi 12:05 UTC, heartbeat 12:04 + 12:06, tanpa evaluasi
  12:05 -> cari receipt/tick/invocation; receipt ada + scheduler tak jalan = scheduling gap.
- Fill: beli 100 token, harga keputusan 2,00, quote pra-submit 2,03, fill 40@2,04 +
  60@2,06, VWAP 2,052, selisih 5,20 (3,00 pra-submit + 2,20 pasca-quote) + fee 0,30
  = total 5,50. Tanda dibalik untuk sell.
- Drift: baseline 40/1.000 jendela (4%) vs minggu ini 12/300 (4%) -> selidiki cakupan
  dulu, bukan strategi. Setting: REFERENCE_WINDOW, RECENT_WINDOW, MIN_OBSERVATIONS,
  ALERT_THRESHOLD, PERSISTENCE; BASELINE_PENDING bila histori pendek.
- Insiden bersama: candle telat 8 dtk, scheduler evaluasi di 2 dtk lihat data tak lengkap
  lalu majukan checkpoint, candle datang tak pernah ke strategi, heartbeat sehat.
  Kebijakan late-data: pending sampai bar lengkap/deadline, proses sekali, label historis.
- Acceptance: tes offline rugi sah, evaluasi hilang, cooldown sah, partial fill, event
  duplikat, candle telat, ganti versi; replay dua kali = temuan identik tanpa baris ekstra.

## Lisensi / sumber

Tidak ada LICENSE; katalog "Milik Maringai / lihat sumber". Inventaris sumber di SKILL.md:
distruktur dari teks prompt on-screen video X Hrundel75
https://x.com/Hrundel75/status/2132290994041446478/video/1 (2026-12-14, 117,7 dtk,
1440x2160, musik tanpa narasi), 40 tag seksi prompt tercantum dan tercakup; seksi
penutup referral promosi sengaja dikeluarkan dari workflow dan tidak direkomendasikan.
Caption "leaked prompt" adalah klaim postingan, bukan fakta terverifikasi.

## Tidak terverifikasi

- Bot/observer belum dibangun oleh skill ini; tidak ada event store/dashboard nyata di folder.
- Isi video X tidak dicek ulang di deep dive ini; bergantung inventaris di SKILL.md.

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Demo lama: log generik karangan ("deviasi dalam batas baseline", "heartbeat normal")
  yang tidak memakai satu pun kasus kalibrasi skill. -> Log diganti urutan kasus persis
  skill dengan angkanya (101/320 RULES_FOLLOWED, gap 12:05, VWAP 2,052 total 5,50,
  drift 40/1.000 vs 12/300, candle telat 8 dtk + temuan lima observer satu insiden),
  dilabeli fiktif/kalibrasi.
- Demo tetap mock observasi; bukan sinyal/saran finansial, tidak terhubung market apa pun.

Audit 2026-12-15: demo lama memuat 5 em dash padahal mengklaim tanpa em dash; demo + wrapper diperbaiki jadi 0 em dash, log tidak lagi auto-jalan berulang dengan jam palsu (jalan sekali, 9 baris, tanpa autoplay).

Status fidelitas: `1:1 dengan deviasi tercatat`.

## Bangun ulang demo histori gelombang 2 (2026-12-16)

Demo lama divonis pajangan: lima kartu statis dan putar log 9 baris kalengan, angka
kalibrasinya persis tetapi tidak ada aturan yang dijalankan dan bar visualnya karangan.
Demo baru (36.443 byte, 0 em dash, 0 en dash) menjalankan aturan skill secara nyata di
browser dengan fixture fiktif generik:

- Mode PREPARE tujuh pertanyaan setup hidup, jawaban belum diputuskan sah, bukti yang
  terpengaruh dihitung.
- Dashboard lima view (Decisions, Missed Setups, Execution, Drift, Incidents) terisi
  dari vonis panel, klik temuan membuka record sumber.
- Lima observer deterministik yang bisa diubah inputnya: auditor (RULES_FOLLOWED atau
  DIVERGENCE plus kondisi pertama menyimpang), hunter (SCHEDULING_GAP sampai
  UNOBSERVABLE), fill analyst (VWAP, atribusi pra/pasca-quote, tanda sell dibalik,
  partial fill), drift monitor (BASELINE_PENDING, COVERAGE_DULU, DRIFT_TERDETEKSI),
  failure investigator lewat insiden bersama candle telat dengan slider, deadline,
  mode handler lama/baru, dan duplikat.
- Event store append-only di memori halaman: 8 event fixture, replay dua kali hash
  temuan identik tanpa baris ekstra, duplikat ditolak per event_id, ekspor redacted.
- Pagar wewenang yang bisa dicoba dilanggar (place/cancel/sign/ubah parameter/deploy
  ditolak tercatat) dan eksperimen yang butuh persetujuan manusia. Tanpa kolom
  seed/secret, tanpa klaim profit.
- Acceptance 9 tes dijalankan nyata memakai fungsi yang sama; mode `?uji=1` di
  Chromium headless menghasilkan 9/9 lolos dengan default persis kalibrasi skill
  (RULES_FOLLOWED, SCHEDULING_GAP, total 5,50, COVERAGE_DULU, CHECKPOINT_ERROR).

Deviasi tersisa: bukan layanan Python plus SQLite yang dispesifikasikan skill, bukan
lima sesi agen LLM, kontrak event hanya sebagian kolom, field meme coin Solana dan
metrik drift selain rate tidak dihitung, alert/review mingguan/filter/adapter bot
nyata tidak didemokan. Bukti sebelum/sesudah dan tabel banding lengkap di
`docs/screenshots/histori-gelombang2/hist-skill-trading-bot-observers/BANDING.md`.
Screenshot demo diperbarui 1440x900. Katalog tidak diedit di gelombang ini, integrasi
field oleh koordinator.
