# Banding demo hist-video-skill-extract-trading — histori gelombang 3

Tanggal: 2026-12-16. Sumber dibaca ulang: dossier
`research/hist-video-skill-extract-trading.md`, katalog, demo lama,
dan artefak asli di `~/workspace/video-skill-extract` +
`~/workspace/custom-skills/trading_bot_observers/SKILL.md`
(19.811 B, 3.077 kata, 0 em dash). Ukuran artefak diukur ulang dari
disk dan ffprobe: source.mp4 50.162.688 B 1440×2160 30 fps
117,701 dtk; frames1s/ 118 frame 4.067.588 B; full/ 13 frame
6.793.186 B; sheets/ 6 sheet 1440×1808 5.833.051 B;
audio16k.wav 3.766.540 B PCM 16 kHz mono 117,702 dtk;
source.info.json 11.572 B. Frame/video pihak ketiga tidak disalin
dan tidak ditampilkan; tautan referral section `reference` tidak
direproduksi. Tanpa klaim finansial: tidak ada harga, order, atau
hasil trading di demo.

## Vonis demo lama: data tag sudah benar, tapi timeline karangan

Demo hasil audit 2026-12-15 (`00-sebelum-screenshot-lama.png`,
11.708 B) sudah memakai 41 tag persis dan lima observer asli.
Sisa slop-nya:

- Tinggi 13 batang timeline dihitung dari rumus hias
  `38+((i*29)%52)` px — bukan data artefak apa pun.
- Tidak ada inventaris artefak/ukuran/lisensi, tidak ada bukti
  audio selain kalimat, tidak ada cara menguji batas read-only
  atau kontrak event skill hasil. Interaksi hanya klik titik,
  filter fase, klik tag.

## Demo baru

Identitas kertas/hijau demo lama dipertahankan. `index.html`
25.831 B, satu berkas, tanpa aset eksternal.

1. **Inventaris artefak bisa diklik** — 7 baris ukuran terukur
   ulang 2026-12-16 dengan status masuk repo publik atau tidak
   (hanya skill hasil yang ya; sisanya pihak ketiga/lokal).
2. **Waveform RMS nyata** — 118 batang = RMS per detik dihitung
   ulang dari `audio16k.wav` asli (terverifikasi cocok persis
   dengan hitungan independen Python), penanda 13 titik frame
   penuh beserta nama berkas dan ukuran byte-nya, slider + klik
   batang menampilkan RMS/dBFS detik itu. Dilabeli jujur: RMS
   membuktikan level, kesimpulan tanpa narasi dari pemeriksaan
   ekstraksi.
3. **Lima observer read-only** persis skill hasil + batas keras
   (PREPARE, SQLite append-only, fixture terpisah).
4. **41 tag persis urutan video** — saring 10 fase, cari tag,
   detail per tag, penanda cakupan pemetaan x/40 (`reference`
   dikeluarkan, tidak dihitung, tautannya tidak ditampilkan).
5. **Cek tindakan observer** — 8 tindakan, vonis
   DIBLOKIR/BOLEH/BOLEH DENGAN PERSETUJUAN mengikuti aturan
   otoritas skill hasil (order, tanda tangan transaksi, seed
   phrase/secret, parameter live diblokir).
6. **Validator kontrak event** — 10 field wajib persis skill
   hasil, contoh fiksi berlabel bisa disunting; tombol merusak
   menghapus `config_hash` + `received_at` dan validator menolak
   dengan daftar field hilang.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama hasil audit.
- `01-desktop-awal-inventaris.png` — header, statistik, tabel
  inventaris baris `full/` terpilih.
- `02-desktop-waveform-rms-detik40.png` — waveform RMS, detik 40
  RMS 0,0124 (−38,1 dBFS), lima observer.
- `03-desktop-41tag-failure-investigator.png` — filter Failure
  Investigator (4 dari 41 tag), `regression_check` terpilih,
  cakupan 6/40.
- `04-desktop-batas-seed-phrase-diblokir.png` — vonis DIBLOKIR
  untuk meminta seed phrase/secret.
- `05-desktop-validator-event-ditolak.png` — DITOLAK: 2 field
  wajib hilang (`config_hash`, `received_at`).
- `06-mobile-390-awal.png`, `07-mobile-390-waveform.png` —
  mobile 390 px.
- `demos/hist-video-skill-extract-trading/screenshot.png`
  diperbarui 1200×800 via chrome-headless-shell lokal.
  Screenshot seksi dipotong dari tangkapan halaman penuh karena
  screenshot fragment headless-shell menghasilkan halaman kosong.

## Verifikasi

- RMS tertanam di demo cocok persis 118/118 nilai dengan hitungan
  ulang independen dari `audio16k.wav`; ukuran frame penuh cocok
  `stat` disk.
- DOM headless: 118 tombol detik waveform, preset tag menampilkan
  "4 dari 41 tag tampil" dan cakupan "6 / 40"; `node --check` OK;
  tidak ada URL referral di demo.
- Screenshot desktop + mobile diperiksa visual sendiri: label
  stat yatim "URUT" dan label observer yang patah "READ-ONLY"
  ditemukan dan diperbaiki sebelum klaim; tidak ada teks
  tenggelam/terpotong atau overflow horizontal pada 1440/390 px.

## Deviasi tersisa

- Frame/video pihak ketiga tidak ditampilkan (lisensi); waveform
  dan inventaris adalah turunan terukur, bukan gambar frame.
- Isi tiap section adalah parafrase di skill hasil; demo memetakan
  tag ke fase, bukan menampilkan teks prompt video.
- Contoh event validator fiksi berlabel, sesuai aturan fixture
  skill hasil; bukan data pasar.

## Vonis

**1:1 dengan deviasi tercatat** — pola ekstraksi, angka artefak,
41 tag, lima observer, batas read-only, dan kontrak event persis
artefak/skill hasil; deviasi hanya yang tercatat di atas.
