---
name: video-understanding-handwriting
description: Pola inferensi multimodal membaca tulisan tangan tanpa melihat tinta - dari suara gesekan pena dan gerak tangan di video (acousto-kinematic word inference), lengkap dengan batas verifikasi dari benchmark nyata. Entri konsep/referensi berdasarkan item galeri Astra @_wangbooth; dossier research/video-understanding-handwriting.md.
---

# Video Understanding — Membaca Tulisan dari Suara + Gerak Pena

Penulis merekam diri menulis **tanpa memperlihatkan teksnya**, lalu
mengklaim model menyimpulkan kata yang ditulis dari dua sinyal tidak
langsung: suara gesekan pena di kertas dan kinematika gerak tangan.
Ini entri konsep: yang dipelajari adalah pola inferensinya dan —
yang lebih penting — seberapa jauh klaim semacam itu bisa dipercaya.

Atribusi sumber: @_wangbooth (WangBooth), item galeri Astra
2026-12-12, video 16,8 dtk 1280×800, kategori Video understanding.
Tidak ada prompt, kata yang ditulis, atau transkrip model yang
dibagikan galeri. Klaim penulis dan model galeri belum terverifikasi.

## Kenapa ini sulit (bukti, bukan kesan)

- **The Unwritten Benchmark** menamai tugas ini *acousto-kinematic word
  inference*: kata ditulis tanpa jejak tinta terlihat, model hanya
  menerima audio gesekan pena dan/atau video gerak tangan, tiga gaya
  tulisan. Hasil abstrak: manusia >80% akurasi huruf berurutan; model
  multimodal terdepan yang diuji (GPT-4o, Gemini 2.5-Pro) **di bawah
  10%**, dan menggabungkan audio+video sering *menurunkan* performa
  model dibanding satu modalitas (paradoks fusi).
- **Pentelligence (CHI 2018)** menunjukkan sisi sebaliknya dengan
  sensor khusus: pena bermikrofon + IMU di ujung pena mengenali digit
  tulisan tangan dari suara+gerak, 78,4% lintas 10 penulis uji (9.408
  digit, 26 orang), naik ke 98,3% akurasi keseluruhan setelah dilatih
  ulang per penulis. Sensor di pena ≠ kamera+mic ruangan.
- Riset akustik pena lama (Seniuk & Blostein, ICDAR 2009): dari emisi
  akustik saja, >70% huruf kursif dan >90% dari 26 kata, satu penulis,
  template matching — kosakata kecil dan penulis dikenal.

Pola umumnya: sinyalnya nyata, tapi akurasi runtuh saat penulis, kata,
dan gaya tidak dikenal — persis kondisi klaim video viral.

## Pola inferensi (yang direkonstruksi demo)

1. **Segmentasi goresan.** Suara gesekan punya awal/akhir tajam tiap
   goresan; jeda = pena terangkat. Jumlah dan durasi goresan menyaring
   kandidat huruf (E = 2 goresan, N = 1, A = 2).
2. **Kinematika.** Arah, kecepatan, dan titik balik gerak tangan dari
   video memberi bentuk kasar lintasan ujung pena.
3. **Kandidat per huruf + keyakinan.** Tiap posisi huruf menghasilkan
   peringkat kandidat (mis. A vs H vs 4) — bukan satu jawaban pasti.
4. **Model bahasa sebagai penutup.** Kata yang masuk akal dipilih dari
   kandidat; di sinilah tebakan terlihat "pintar" padahal sebagian
   besar dari konteks, bukan sinyal.

## Cara menguji klaim seperti ini (protokol verifikasi)

1. Kata dipilih pihak ketiga, acak, tidak diberitahu ke model/operator;
   beberapa kata, bukan satu demo pilihan.
2. Tinta tidak terlihat di frame mana pun (termasuk pantulan/bayangan);
   audio asli tanpa potongan.
3. Transkrip model dicatat utuh sebelum kata asli diungkap; skor per
   huruf berurutan, bukan "mirip".
4. Bandingkan tiga kondisi: audio saja, video saja, gabungan —
   benchmark menunjukkan gabungan bisa lebih buruk.
5. Ulangi dengan penulis dan gaya berbeda; satu penulis = hasil
   Pentelligence per-penulis, bukan kemampuan umum.

Tanpa protokol ini, satu video berhasil adalah anekdot — bisa dari
konteks, keberuntungan, kata yang mudah ditebak, atau tinta yang
bocor di frame.

## Kapan dipakai

Menilai klaim video-understanding, merancang benchmark multimodal,
atau memahami batas fusi audio-video. Bukan teknik produksi: untuk
membaca tulisan sungguhan pakai OCR/pena digital bersensor.

## Jebakan umum

- Menganggap simulasi/demo konsep sebagai bukti kemampuan model.
- Skor dari kata yang sudah diketahui konteksnya (model bahasa menebak).
- Menggabungkan modalitas lalu mengklaim pasti lebih baik.
- Satu penulis, satu kata, satu kali coba = kesimpulan umum.

## Lisensi bahan

Paper Pentelligence dan The Unwritten Benchmark diringkas dengan
atribusi; tidak ada aset/video penulis yang disalin. Demo library:
kata, goresan, dan angka keyakinan ditulis tangan di kode (simulasi
berlabel). Dossier: `research/video-understanding-handwriting.md`.
Fidelitas: 1:1 dengan deviasi tercatat (rekonstruksi konsep).
