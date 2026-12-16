# Banding demo hist-skill-video-code-studio — histori gelombang 1

Tanggal: 2026-12-16. Sumber sah: aset histori lokal Maringai
`~/workspace/custom-skills/video_code_studio/` (SKILL.md, references/00–13 +
source-SKILL.md, resources/skills_catalog.json, scripts/query_skills.py +
reverse_video_probe.py, LICENSE MIT + NOTICE). Tidak ada UI sumber publik;
yang dibandingkan adalah perilaku skill aslinya, dijalankan sungguhan.

## Vonis demo lama: subset statis, belum menjalankan skill-nya

- `00-sebelum-screenshot-lama.png` — demo lama (18.992 byte, hasil perbaikan
  audit 2026-12-15) hanya menampilkan 16 dari 662 entri sebagai kartu statis,
  storyboard prosedural karangan, dan panel bedah/produksi berupa teks +
  triptych gambar sendiri. Tidak ada query yang bisa dijalankan, tidak ada
  entri CAUTION yang terlihat, probe tidak pernah dijalankan ke video apa pun.

## Demo baru (395.994 byte, katalog penuh tertanam)

1. **Routing nyata** — seluruh 662 entri katalog asli tertanam (id, kategori,
   stars snapshot, bahasa, lisensi, grade SAFE 640/CAUTION 22, tested 15,
   opus 4, deskripsi Inggris + Mandarin, benchmark 15). Semua flag
   `query_skills.py` dipetakan: kategori jamak, `-q` AND dwibahasa atas
   id+zh+en+kategori+bahasa, `--min-stars`, `--lang` substring,
   `--safe-only`/`--caution-only`, `--tested`, `--opus`, `-n`,
   `--format table/detail/json`, perintah setara ditampilkan hidup, statistik
   `--stats` (10 kategori, bahasa teratas, lisensi). Detail entri + shortlist
   SAFE yang mewajibkan alasan; entri CAUTION terkunci tautannya sampai
   dinyatakan direview manual dan tidak bisa masuk shortlist.
2. **Bedah nyata** — video referensi sintetis orisinal 12,0 dtk digambar kode
   khusus demo (6 shot: HOOK, DATA, JEDA statis + senyap, GESER + flash
   1 frame, PARTIKEL, CTA via dissolve 0,5 dtk), lalu
   `reverse_video_probe.py` asli dijalankan padanya (ffmpeg 8.1.2).
   Segmentasi interaktif dihitung ulang dari scene score ffmpeg per frame
   asli dengan algoritma `detect_cuts` yang sama; slider threshold/min-shot,
   grafik score, timeline shot, garis senyap, triptych rumus probe,
   storyboard, kuis koreksi visual, klasifikasi 11 kelas per shot,
   `VIDEO.md` dibangkitkan hidup + unduh, dense tiles.
   Temuan terukur pada parameter resmi 0,30/0,35: probe melaporkan 6 shot
   tetapi salah isi dua — flash 1 frame di 6,0 (score 0,64) jadi potongan
   palsu dan dissolve 9,6–10,1 (score maks 0,038) terlewat sehingga
   PARTIKEL+CTA menyatu. Hard cut 2,0/4,0/5,2/7,4 score 1,0; senyap
   4,0–5,2 terdeteksi persis; loudness mean −9,7 dB / max −1,5 dB.
3. **Produksi nyata mini** — kontrak delivery (judul/durasi/rasio/fps/audio),
   storyboard beat yang totalnya wajib = durasi kontrak, cek 8–12 keyframe
   yang mengunci tombol render sampai semua disetujui, render canvas +
   audio per beat (senyap di JEDA) menjadi WebM yang bisa diunduh, lalu
   verifikasi membaca balik metadata ekspornya. Keluaran ffprobe nyata
   referensi ditampilkan apa adanya.

Selisih tested 15 vs 16 benchmark kini terlacak dan ditampilkan di demo:
`digitalsamba/claude-code-video-toolkit` tidak ada di katalog 662 dan
`calesthio/OpenMontage` tampil sebagai `OpenMontageInc/OpenMontage`.
Catatan baru: 3 dari 15 entri tested bergrade CAUTION.

## Bukti

- `01-desktop-routing-662.png` — routing katalog penuh 1440px.
- `02-desktop-caution-only.png` — preset `--caution-only`: 22 cocok, 3 teratas
  tested+CAUTION.
- `03-desktop-bedah-probe.png` — grafik scene score asli + timeline 6 shot probe.
- `04-desktop-triptych-storyboard.png` — triptych + storyboard frame asli.
- `05-desktop-videomd.png` — VIDEO.md terbangkit + dense tiles dissolve.
- `06-desktop-produksi.png`, `07-desktop-render-terverifikasi.png` — produksi
  dan hasil render terverifikasi.
- `08-mobile-390-routing.png`, `09-mobile-390-bedah.png` — mobile 390px.
- `probe-asli/` — keluaran probe asli apa adanya: `referensi-sintetis.mp4`
  (628.509 byte), `storyboard.jpg`, `shots/shot_001–006.jpg`,
  `shots_manifest.json`, `VIDEO.md` kerangka probe.
- `demos/hist-skill-video-code-studio/screenshot.png` diperbarui 1200×800
  via `scripts/demo_screenshots.py` (64.497 byte).

## Verifikasi (Chromium headless CDP + CLI asli)

- Paritas query demo vs `query_skills.py` asli, 8 kasus cocok semua:
  motion SAFE 45, tested 15, opus 4, caution 22, remotion ≥1k★ 2,
  Python avatar+story 20, kata kunci AND "lottie animation" 2, semua 662.
- CAUTION: tautan 0 sebelum pernyataan review, 2 sesudahnya; shortlist
  menolak entri tanpa alasan, menerima dengan alasan.
- `detectCuts` demo @0,30/0,35 = manifest probe asli persis
  (0/2/4/5,2/6/7,4); @0,02 dissolve muncul di 9,633; min-shot 2,5 menyisakan
  0/4/7,4. Kuis flash benar; klasifikasi daftar terkoreksi 6/6.
- Produksi: render terkunci sebelum keyframe disetujui dan saat total beat
  ≠ kontrak; sesudah 10/10 keyframe render 6,0 dtk menghasilkan WebM
  859 KiB, durasi terbaca balik 5,97 dtk, 640×360.
- Overflow horizontal mobile 390px = 0 (routing + bedah); konsol bersih
  tanpa error selama alur penuh. Sintaks JS `node --check` OK.

## Deviasi jujur

1. Katalog tertanam adalah snapshot 2026-12-11, bukan live; grade
   SAFE/CAUTION, stars, dan benchmark warisan kurasi hulu
   (awesome-claude-video-skills + Agent Skills Hub), belum diaudit per entri.
   Ukuran demo 396 KB karena katalog penuh + sprite frame tertanam.
2. Video referensi sintetis orisinal buatan demo, bukan video asing; probe
   asli dijalankan padanya dan scene score-nya asli, tetapi
   triptych/storyboard/tiles di halaman memakai sprite 4 fps (frame
   terdekat, dibatasi di dalam shot) — frame persis probe ada di
   `probe-asli/shots/`. Slider threshold dilebarkan ke 0,02–0,95 untuk
   belajar; rentang resmi probe 0,15–0,45 ditandai.
3. Render produksi adalah rekaman canvas browser (WebM MediaRecorder),
   bukan pipeline Remotion/HyperFrames/ffmpeg penuh; fps/durasi persis
   ekspor berkas tetap diverifikasi ffprobe di mesin sendiri.
4. Teks skill diringkas Bahasa Indonesia. Yang direplikasi persis: semantik
   filter `query_skills.py`, algoritma `detect_cuts`, parameter probe,
   struktur VIDEO.md, taksonomi 11 kelas, dan urutan SOP tiga mode.
   Rute opsional rea-video CLI penuh (referensi 11 rute 2) dan taksonomi
   7 ai_edits/12 pasangan mirip/10 transisi hanya diringkas, tidak
   diinteraksikan satu per satu.

Vonis: **1:1 dengan deviasi tercatat** — tiga mode skill dijalankan sungguhan
atas material aslinya; bukan terverifikasi penuh karena tidak ada UI sumber
publik untuk perbandingan pixel-per-pixel dan katalognya snapshot warisan.
