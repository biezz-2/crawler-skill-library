# Audit 1:1 — hist-skill-video-code-studio

Tanggal: 2026-12-15 WIB. Tidak mengubah `catalog.json`, tidak commit.
Sumber sah entri ini adalah aset histori lokal Maringai sendiri:
`~/workspace/custom-skills/video_code_studio/` (bukan situs publik).

## Batasan eksekusi (penting)

Exec pertama di repo ini kena execution-risk check sistem: dilarang
menjalankan/mengedit/menyalin isi repo sampai ada persetujuan eksplisit
pengguna setelah risikonya dijelaskan. Audit ini **baca teks +
screenshot hasil yang sudah ada**; `query_skills.py` dan
`reverse_video_probe.py` **tidak dijalankan**, katalog JSON tidak
dihitung ulang programatis, screenshot baru di
`docs/screenshots/audit-1-1/` dan upgrade visual **belum dilakukan**
menunggu persetujuan itu.

## Bukti yang benar-benar dibuka

- Dossier `research/hist-skill-video-code-studio.md`, wrapper
  `skills/hist-skill-video-code-studio/SKILL.md`, demo
  `demos/hist-skill-video-code-studio/index.html` (teks penuh),
  screenshot hasil lama `demos/hist-skill-video-code-studio/screenshot.png`
  (57.524 byte, sha256
  `adbf35713afd792354176eba3bb74c64a7636db23d8299e4c2de651caaa5843c`).
- Sumber asli: `~/workspace/custom-skills/video_code_studio/SKILL.md`
  (teks penuh) + listing foldernya: LICENSE, NOTICE, README.md,
  skill.yaml, references/00-13 + source-SKILL.md,
  resources/skills_catalog.json, scripts/query_skills.py +
  reverse_video_probe.py. Struktur cocok dengan dossier
  (23 file; ukuran total 852.758 byte warisan verifikasi dossier,
  tidak dihitung ulang di audit ini).

## Cocok [VERIFIED dari SKILL.md asli]

- Tiga mode persis: (1) routing katalog 662 entri via
  `query_skills.py`, shortlist SAFE beralasan; (2) bedah referensi
  via `reverse_video_probe.py`, inspeksi storyboard sendiri, pisahkan
  bukti vs inferensi; (3) produksi code-only: kunci kontrak, stack
  deterministik, storyboard beat, cek 8-12 keyframe, audio selaras
  edit, verifikasi ffprobe.
- CAUTION = tidak tepercaya, jangan auto-run install/remote script
  tanpa persetujuan eksplisit. LICENSE + NOTICE wajib menyertai.
  Progressive disclosure: source-SKILL.md lalu referensi kategori
  yang dibutuhkan saja.
- Demo: 12 kartu entri katalog asli (id repo, kategori, stars
  snapshot, lisensi, SAFE, tested) menggantikan 12 "teknik karangan"
  versi lama; contoh perintah query + probe persis; peringatan
  CAUTION 22 dan snapshot 2026-12-11 bukan live. Angka entri per
  kartu warisan verifikasi dossier dari JSON, tidak dicek ulang
  programatis di audit ini.

## Perbedaan / cacat visual

1. **Panel detail nyaris kosong — visual lemah.** Di screenshot,
   panggung detail hanya menampilkan kata kategori ("general")
   pudar di kotak besar kosong. Tidak ada storyboard, keyframe,
   waveform, atau bukti mode bedah/produksi. Untuk entri soal video,
   contoh visualnya generik dan tidak layak pajang sebagai hero.
2. **CSS mati sisa demo lama.** Kelas `a-spin`, `a-bars`, `a-wipe`,
   `a-wave`, `a-zoom` didefinisikan tapi tidak pernah dipakai;
   hanya `a-kin` yang jalan. Sisa "teknik karangan" yang seharusnya
   sudah dibuang.
3. **Filter kategori tidak lengkap.** Katalog punya 10 kategori
   (general, promo, explainer, editing, shorts, avatar, story,
   motion, craft, music — dossier), demo hanya menampilkan 5
   (general/promo/explainer/shorts/motion/editing = 6 tombol
   termasuk "Semua"; avatar/story/craft/music tidak ada entrinya
   maupun filternya). Subset 12 dari 662 sah sebagai deviasi, tapi
   ketiadaan 4 kategori tidak dinyatakan di halaman.
4. **Chip "SELESAI · verified" overclaim.** Dossier sendiri mencatat
   reverse probe belum dijalankan ke video nyata, grade
   SAFE/CAUTION warisan kurasi hulu belum diaudit per entri, dan
   selisih tested 15 (JSON) vs 16 benchmark (README/NOTICE) belum
   dijelaskan. Demo tidak menampilkan selisih itu.
5. **Pasangan skill hilang di demo.** SKILL.md asli memasangkan
   Motion Design Studio + D3 Motion Pro; wrapper menyebutnya, demo
   tidak.
6. Path lokal `~/workspace/custom-skills/video_code_studio` tampil
   di chip demo publik — memang penunjuk aset histori, tapi perlu
   disadari sebagai paparan path pribadi (bukan rahasia).
7. Tidak ada contoh entri CAUTION (sengaja, demi keamanan) — benar,
   tapi konsekuensinya perilaku peringatan CAUTION tidak pernah
   terlihat; cukup ditunjukkan sebagai kartu peringatan tanpa
   menjalankan apa pun.

## Rencana upgrade visual (identitas sumber, anti-slop)

Belum diterapkan (batasan eksekusi). Saat disetujui:

- Panggung detail jadi storyboard mini sungguhan: strip 8-12
  keyframe prosedural per entri terpilih (beat, label waktu,
  kategori), garis loudness/senyap ala keluaran probe, dan panel
  perintah query yang berubah mengikuti filter — mencerminkan tiga
  mode asli, bukan animasi generik.
- Tambah tab mode Routing / Bedah / Produksi mengikuti SKILL.md
  asli; mode Bedah menampilkan kerangka VIDEO.md + triptych
  shot contoh generik (tanpa aset orang), mode Produksi menampilkan
  kontrak -> storyboard -> keyframe -> ffprobe sebagai alur visual.
- Lengkapi filter 10 kategori (entri contoh per kategori dari
  katalog asli) atau nyatakan eksplisit "5 dari 10 kategori
  ditampilkan"; hapus CSS mati; turunkan chip jadi
  "SELESAI · snapshot 2026-12-11" dan tampilkan catatan
  tested 15 vs 16.
- Screenshot layak pajang ke
  `docs/screenshots/audit-1-1/hist-skill-video-code-studio-*.png`
  (routing + storyboard detail), dibandingkan dengan SKILL.md asli
  sebagai "sumber" (tidak ada UI sumber publik untuk dibandingkan
  pixel-per-pixel).

## Deviasi yang sah (tetap)

- Subset 12 dari 662 entri; katalog penuh tetap di folder skill.
- Stars/grade snapshot kurasi hulu, bukan live.

## Vonis

**1:1 dengan deviasi tercatat untuk mode routing; belum mewakili
mode bedah/produksi secara visual, dan panel detail gagal layak
pajang.** Bukan 1:1 terverifikasi penuh. Naik kelas setelah upgrade
storyboard/tiga mode diterapkan, filter kategori dilengkapi atau
dinyatakan, dan screenshot baru dibandingkan dengan SKILL.md asli.

## Perbaikan diterapkan 2026-12-15 (persetujuan eksplisit Maringai)

Maringai menyetujui setelah peringatan keamanan: "Ya, lanjutkan
terapkan perbaikan audit yang terhalang gerbang keamanan". Diterapkan
persis rencana upgrade di atas, tanpa commit/push, `catalog.json`
tidak diubah (fidelitas tetap 1:1 dengan deviasi tercatat):

- Tab tiga mode Routing / Bedah / Produksi mengikuti SKILL.md asli.
  Routing: panggung detail kini strip storyboard 8 keyframe
  prosedural per entri terpilih (beat HOOK..CTA + label waktu,
  komposisi bervariasi per beat, playhead bergilir) + garis
  loudness/senyap ala keluaran probe berlabel contoh generik +
  perintah query yang berubah mengikuti filter aktif.
- Bedah: triptych shot generik gambar sendiri, kolom bukti
  teramati vs inferensi, kerangka VIDEO.md. Produksi: alur
  kontrak -> stack deterministik -> storyboard beat -> cek 8-12
  keyframe -> render + ffprobe (contoh format keluaran generik).
- Filter lengkap 10 kategori dengan jumlah katalog penuh; subset
  naik 12 -> 16 entri (avatar `cclank/lanshu-create-ai-presenter-video`
  3.126 MIT, story `lemomo-ai/lemo-opuscar` 28.464 NOASSERTION,
  craft `jtydhr88/screenwriting-skills` 2.323 MIT, music
  `JohnHeibel/PDoomVideo` 3.081 tanpa lisensi tercatat — semua SAFE
  teratas kategorinya, diverifikasi programatis dari
  `skills_catalog.json` asli: 662 entri, safe 640/caution 22,
  tested 15, hitungan kategori cocok dossier).
- CSS mati `a-spin/a-bars/a-wipe/a-wave/a-zoom` dihapus; chip
  diturunkan jadi "SELESAI · snapshot 2026-12-11"; catatan tested
  15 (JSON) vs 16 (README/NOTICE) tampil; pasangan Motion Design
  Studio + D3 Motion Pro tampil sebagai chip; path lokal pribadi
  tidak lagi ditampilkan; kartu peringatan CAUTION 22 tanpa memuat
  entri CAUTION apa pun.
- Screenshot baru 1200x800: `demos/hist-skill-video-code-studio/screenshot.png`
  (sha256 `e8d5dcfa49eb6df7df39be58f5db724556ea47a69f4600c36ccfdbafd913fefd`)
  = `docs/screenshots/audit-1-1/hist-skill-video-code-studio-hasil.png`,
  plus `-bedah.png` dan `-produksi.png` (deep-link `?mode=`).
  Dilihat sendiri: storyboard + waveform terbaca di frame pertama.
- Verifikasi: sintaks JS `node --check` OK; `scripts/validate.py`
  0 error (17 peringatan lama slug lain).

Vonis sesudah perbaikan: cacat visual 1-7 di atas tertutup;
**tetap 1:1 dengan deviasi tercatat** (subset 16/662, storyboard
prosedural bukan keluaran probe nyata, tidak ada UI sumber publik
untuk perbandingan pixel-per-pixel) — bukan terverifikasi penuh.
