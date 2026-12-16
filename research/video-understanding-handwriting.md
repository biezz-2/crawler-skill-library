# Deep Dive — Video Understanding: Membaca Tulisan Tangan dari Suara + Gerak Pena (@_wangbooth)

Status fidelitas: **1:1 dengan deviasi tercatat** — pola inferensi
direkonstruksi sebagai simulasi berlabel (pena menggambar, tebakan per
goresan, panel batas verifikasi). Ini rekonstruksi konsep, **bukan
bukti kemampuan model** mana pun.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] Galeri Astra `data.json` (https://gpt6-3-library.vercel.app/data.json):
  item id `2131750398017012027`, @_wangbooth (WangBooth 王布斯),
  2026-12-12 15:57, kategori other/video_understanding, judul "Reads
  handwriting from a video", deskripsi galeri: penulis merekam diri
  menulis tanpa menunjukkan teks dan bilang agen menyimpulkan tulisan
  dari suara dan gerak pena. Durasi 16,8 dtk, 1280×800, tag Video
  understanding, prompt kosong (`ps: none`), views 598.162 / likes
  2.611 (angka situs, belum terverifikasi ke X).
- [VERIFIED dari hasil pencarian 2026-12-15] The Unwritten Benchmark
  (Yadav, Yilmaz, Yang; halaman/PDF proyek riri-y.github.io): tugas
  *acousto-kinematic word inference* — kata ditulis tanpa jejak tinta,
  input audio gesekan pena dan/atau video gerak tangan, 3 gaya tulisan.
  Manusia >80% akurasi huruf berurutan; GPT-4o dan Gemini 2.5-Pro
  <10%; menggabungkan modalitas sering menurunkan performa model
  (paradoks fusi).
- [VERIFIED dari hasil pencarian] Pentelligence (Schrapel dkk., CHI
  2018, PDF uni-hannover.de): pena mikrofon+IMU, digit tulisan tangan
  dari suara+gerak ujung pena di kertas biasa; 9.408 digit/26 orang;
  gabungan sensor 78,4% untuk 10 penulis uji; latih ulang per penulis
  (2.120 sampel) → presisi 100% digit tunggal, akurasi keseluruhan
  98,3%. Envelope Hilbert suara + data gerak mean-filtered ke neural
  network majority voting.
- [VERIFIED dari hasil pencarian] Seniuk & Blostein (ICDAR 2009, via
  OpenAIRE): emisi akustik pena saja, template matching; >70% huruf
  kursif kecil, >90% dari 26 kata, satu penulis.
- [GUESS — tidak terverifikasi] Model "GPT-6.3 Astra"; kata yang
  ditulis @_wangbooth; transkrip/jawaban model; apakah tinta benar
  tidak terlihat di semua frame; satu kali coba atau pilihan terbaik.

## Bahan persis

- Klaim item: inferensi tulisan dari suara + gerak pena di video biasa
  (tanpa sensor khusus) — persis tugas yang benchmark nyatakan model
  multimodal saat ini gagal (<10%) sementara manusia >80%.
- Sinyal nyata yang terdokumentasi: segmentasi goresan dari akustik,
  kinematika ujung pena, kandidat huruf + model bahasa. Akurasi tinggi
  hanya terbukti dengan sensor di pena dan/atau penulis-kosakata
  dikenal.
- Tidak ada prompt/transkrip penulis yang dibagikan galeri.

## Parameter terukur (demo)

- Kata simulasi "PENA": 4 huruf, 6 goresan polyline (P1+E2+N1+A2; audit 2026-12-15 mengoreksi angka 5 yang salah di demo/dossier); tiap goresan
  1,5 dtk + jeda 0,42 dtk; pena berputar −0,6 rad di ujung goresan;
  tinta digambar abu samar (mode kamera) atau hitam (mode ungkap).
- Keyakinan per huruf ditulis tangan di kode: P 86%, E 78%, N 91%,
  A 57% dengan alternatif (R/F, F/L, M/H, H/4) — ilustrasi pola
  kandidat, bukan keluaran model; dinyatakan di demo dan skill.
- Waveform gesekan prosedural 110 bar; panel benchmark Pentelligence
  dan Unwritten dengan angka sumber di atas.
- Warna: kertas `#fffdf4`, tinta `#23201a`, aksen `#c2410c`, teal
  `#0f766e`.

## Lisensi

Paper diringkas dengan atribusi (Pentelligence CHI 2018; Unwritten
Benchmark; Seniuk & Blostein 2009); teks/gambar paper tidak disalin.
Video item milik @_wangbooth, tidak disalin. Demo orisinal.

## Yang tidak terverifikasi

- Seluruh klaim item (kata, jawaban model, kondisi rekaman) dan model
  galeri.
- Detail benchmark di luar abstrak/halaman proyek (ukuran dataset,
  protokol prompt) — angka yang dipakai hanya yang dinyatakan abstrak.
- Keyakinan demo adalah angka ilustratif, bukan pengukuran.

## Deviasi dari 1:1 + alasan

1. Simulasi goresan berkode menggantikan video penulis (tidak
   ditonton/disalin) dan inferensi model sungguhan (tidak ada model
   yang diuji di sini).
2. Kata "PENA" dan keyakinan per huruf karangan demo berlabel, bukan
   kata/transkrip item.
3. Panel batas verifikasi ditambahkan — tidak ada di item sumber;
   justru inti nilai entri referensi ini.

## Status fidelitas

**1:1 dengan deviasi tercatat** — pola inferensi dan batas buktinya
sesuai bahan yang dibuka; klaim item tetap belum terverifikasi dan
demo berlabel simulasi.

## Audit 1:1 2026-12-15
Galeri sumber di-crawl ulang (halaman utama Astra Gallery terbaca; data.json
gagal 429 dan tidak diulang). Item @_wangbooth tidak bisa dibandingkan
frame-per-frame tanpa menyalin video penulis — tidak dilakukan. Bug demo
diperbaiki: hitungan goresan 5→6 dan panel tebakan kini menunggu huruf utuh
(E/A dua goresan) sebelum menampilkan huruf+keyakinan. Kata/keyakinan tetap
karangan berlabel; klaim item tetap belum terverifikasi.

## Gelombang 2 referensi (2026-12-16)
Sumber galeri dicek ulang: HTTP 402, tidak terverifikasi ulang, video penulis tidak dibuka/disalin. Demo lama dinilai bukan slop generik (simulasi berlabel jujur) tetapi kurang kendali video. Ditambah: play/jeda, scrub timeline, kecepatan 0,5/1/2×, mode audio/video/gabungan yang benar-benar mengubah tampilan+log, log per goresan sinkron waktu. Kata/keyakinan tetap karangan berlabel; fidelitas tetap 1:1 dengan deviasi tercatat.
