# Audit 1:1 — ffmpeg

Tanggal: 2026-12-15 WIB. Auditor: subagent audit (slug ini saja).
Tidak mengubah `catalog.json`, tidak commit.

## Batasan eksekusi (penting)

Exec pertama di repo ini kena execution-risk check sistem: dilarang
menjalankan/mengedit/menyalin isi repo sampai ada persetujuan eksplisit
pengguna untuk melanjutkan. Karena itu audit ini **baca teks + sumber web
sah + screenshot hasil yang sudah ada** saja. Screenshot sumber baru,
screenshot hasil baru di `docs/screenshots/audit-1-1/`, menjalankan
perintah FFmpeg, dan menerapkan perbaikan kode **belum dilakukan** dan
menunggu persetujuan itu. Perbaikan di bawah adalah usulan persis,
bukan klaim sudah diterapkan.

## Bukti yang benar-benar dibuka

- Dossier `research/ffmpeg.md`, skill `skills/ffmpeg/SKILL.md`,
  demo `demos/ffmpeg/index.html` (teks penuh), screenshot hasil lama
  `demos/ffmpeg/screenshot.png` (45.162 byte, sha256
  `fc4524e95cd890e41ed26eb64a577764d8a92e185860ab8e24d13660941a52f4`).
- Sumber sah 2026-12-15: https://github.com/FFmpeg/FFmpeg (mirror
  git.ffmpeg.org, commit saat dibuka
  `28c10b376faf66b214fffc8c3d0ca6745db58580`; dossier mencatat commit
  lebih lama `39c3d594c46c49de66defc41c7c44d585a2742ae`) dan
  https://ffmpeg.org/doxygen/trunk/md_LICENSE.html (teks penuh).
- Tidak beli/daftar/gated. Tidak ada screenshot sumber: halaman sumber
  yang dibuka adalah teks README/LICENSE, bukan UI yang bisa
  dibandingkan pixel-per-pixel dengan builder demo.

## Cocok dengan sumber [VERIFIED]

- Pustaka persis: `libavcodec`, `libavformat`, `libavfilter` (graf
  terarah), `libavdevice`, `libswresample`, `libswscale`, `libavutil`.
- Tools inti `ffmpeg`/`ffplay`/`ffprobe`; kontribusi Forgejo/mailing
  list, PR GitHub diabaikan — skill dan dossier benar.
- Lisensi: default LGPL v2.1+ (sebagian MIT/X11/BSD);
  `--enable-gpl` mengubah jadi GPL v2+ dan wajib untuk pustaka GPL
  termasuk `libx264`/`libx265`; `--enable-version3` menaikkan ke
  (L)GPL v3 (LGPLv3: gmp/libaribb24/liblensfun; Apache-2.0:
  mbedTLS/RK MPI/OpenCORE/VisualOn/libastcenc; smbclient GPLv3 butuh
  gpl+version3); `--enable-nonfree` (FDK AAC/OpenSSL) membuat binary
  unredistributable. Logika verdict demo untuk kombinasi
  nonfree / libx264-tanpa-gpl / gpl+version3 / gpl / version3 / default
  konsisten dengan LICENSE.md resmi.
- Perintah vertikal + thumbnail: dossier mencatat verifikasi jalan di
  ffmpeg 8.1.2 (ffprobe h264 1080x1920@30, aac 48 kHz; JPG 95.429
  byte). Audit ini tidak menjalankan ulang (batasan di atas), jadi
  statusnya warisan dossier, bukan verifikasi baru.

## Perbedaan / cacat ditemukan

1. **Screenshot hasil: teks node terpotong.** Node `scale` menampilkan
   `force_original_aspect_rat...` terklip di tepi kartu (terlihat di
   `demos/ffmpeg/screenshot.png`). `.node span` tidak punya
   `overflow-wrap:anywhere`/`word-break`.
2. **Kontrol yang tidak berpengaruh tidak ditandai.** Slider
   CRF/LUFS/FPS/bitrate tetap aktif di semua preset, padahal
   thumbnail/concat mengabaikan semuanya dan subtitle mengabaikan
   LUFS/FPS/bitrate. Menggesernya mengubah tampilan tanpa mengubah
   perintah — menyesatkan.
3. **Klaim seek thumbnail usang.** Info demo: `-ss` sebelum `-i` =
   "seek cepat (keyframe)", sesudah `-i` = "akurat tapi lambat".
   FFmpeg modern melakukan input seeking yang akurat untuk format
   umum; penyederhanaan ini perlu dilunakkan [LIKELY, tidak diuji
   ulang di audit ini].
4. **Preset vertikal mengasumsikan ada audio.** `-af loudnorm...`
   gagal bila input tanpa stream audio; demo/skill tidak menyebut
   syarat ini atau varian `-an`/tanpa `-af`.
5. **Rentang parameter demo lebih sempit dari aslinya, tak dicatat di
   demo.** CRF slider 14-28 (asli 0-51, skill menyebutnya), preset
   x264 hanya veryfast/medium/slow/veryslow. Dossier mencatat rentang
   demo, halaman demo tidak.
6. **Tools kecil hilang.** README sumber juga menyebut `aviocat`,
   `ismindex`, `qt-faststart`; skill/demo hanya tiga tool inti.
   Minor, tapi untuk klaim 1:1 harus dicatat.
7. Preset subtitle/concat/loudnorm-audio masih template belum
   dijalankan (dossier jujur soal ini; label "(template)" di demo
   sudah benar). Concat juga tidak menunjukkan cara membuat
   `daftar.txt` selain contoh isi di panel info.
8. Pipeline demo tidak punya node `ffprobe`, padahal workflow skill
   langkah 2 mewajibkannya sebelum menyusun perintah.

## Perbaikan yang diusulkan (belum diterapkan — batasan eksekusi)

- `demos/ffmpeg/index.html`: tambah `overflow-wrap:anywhere` pada
  `.node span`; nonaktifkan/redupkan kontrol yang tidak dipakai preset
  aktif (atau beri label "tidak dipakai preset ini"); lunakkan teks
  seek `-ss`; tambah catatan "butuh stream audio" + varian tanpa
  audio di info loudnorm; catat rentang CRF/preset demo vs asli di
  bawah kontrol; tambah node/panel ffprobe di awal pipeline.
- `skills/ffmpeg/SKILL.md`: sebut `aviocat`/`ismindex`/`qt-faststart`
  sebagai tool tambahan; sebut syarat audio untuk contoh vertikal.
- Setelah persetujuan eksekusi: jalankan preset
  subtitle/concat/loudnorm-audio dengan input sintetis, catat ffprobe,
  ambil screenshot hasil baru ke `docs/screenshots/audit-1-1/ffmpeg-*.png`
  dan bandingkan dengan screenshot lama (node scale tidak terpotong).

## Penilaian visual + rencana upgrade (arahan Maringai 2026-12-15)

Screenshot lama terbaca rapi dan identitasnya jelas (builder
filtergraph krem/merah bata), tapi belum "sangat keren": pipeline
statis, node terpotong (cacat #1), perintah di bawah lipatan.
Upgrade saat eksekusi disetujui, tetap identitas FFmpeg (bukan
dekorasi generik): aliran data beranimasi antar node
scale->crop->fps->loudnorm->x264/aac mengikuti preset aktif,
pratinjau bingkai vertikal 1080x1920 prosedural yang berubah dengan
fps/CRF, meter loudnorm LUFS/TP yang bergerak ke target slider,
dan panel lisensi yang berubah warna sesuai verdict. Screenshot
layak pajang: preset vertikal dengan pipeline + perintah terlihat
dalam satu frame, tanpa teks terpotong, ke
`docs/screenshots/audit-1-1/ffmpeg-*.png`.

## Deviasi yang sah (tetap)

- Tidak ada eksekusi FFmpeg di browser (ffmpeg.wasm tidak dipakai);
  yang direkreasi adalah sintaks filtergraph + perintah asli.
- Nama file contoh generik.

## Vonis

**1:1 dengan deviasi tercatat — dipertahankan, bukan 1:1 terverifikasi
penuh.** Isi teknis dan lisensi cocok dengan sumber resmi yang dibuka
hari ini; cacatnya UI (teks terpotong, kontrol tak berpengaruh) dan
kelengkapan kecil. Naik kelas hanya setelah perbaikan diterapkan,
tiga preset template dijalankan, dan screenshot baru dibandingkan.

## Status diterapkan — 2026-12-15 (persetujuan eksplisit Maringai)

Semua usulan diterapkan ke `demos/ffmpeg/index.html` +
`skills/ffmpeg/SKILL.md` + `research/ffmpeg.md`:

- `overflow-wrap:anywhere` node; kontrol tak terpakai preset aktif
  dinonaktifkan + redup + label "Tidak dipakai preset ini"
  (thumbnail/concat: semua; subtitle: LUFS/FPS/bitrate; audio:
  CRF/preset/FPS).
- Teks `-ss` dilunakkan (input seeking akurat format umum); syarat
  stream audio + varian `-an` di info loudnorm dan skill. Koreksi
  fakta dari uji: tanpa audio perintah **tidak gagal** di 8.1.2,
  `-af` diam-diam tidak diterapkan (exit 0, video saja).
- Rentang demo vs asli dicatat (CRF 14–28 vs 0–51; 4 preset x264 vs
  ultrafast…placebo); node `ffprobe` di awal pipeline 4 preset;
  cara membuat `daftar.txt` (printf) di info concat;
  `aviocat`/`ismindex`/`qt-faststart` di skill + footer demo.
- Tiga preset template **dijalankan** (ffmpeg 8.1.2, input sintetis):
  subtitle h264 640×360+aac 3,000 dtk; concat 2,000 dtk; loudnorm
  m4a aac 48000 Hz 2,000 dtk; vertikal `-an` 1080×1920@30. Label
  demo naik "✓ terverifikasi" untuk kelima preset.
- Visual: panah aliran beranimasi (berhingga 8× agar script
  screenshot virtual-time tidak macet), pratinjau phone 1080×1920
  prosedural (label fps/CRF + scanline mengikuti CRF), meter LUFS
  mengikuti slider, verdict lisensi hijau/merah.
- Screenshot baru 1200×800 `demos/ffmpeg/screenshot.png` =
  `docs/screenshots/audit-1-1/ffmpeg-hasil.png` (pipeline + perintah
  satu frame, teks node scale utuh terbungkus). Fidelitas katalog
  tetap "1:1 dengan deviasi tercatat" (tanpa encode browser).
