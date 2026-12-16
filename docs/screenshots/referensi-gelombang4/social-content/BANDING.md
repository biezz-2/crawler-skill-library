# Banding referensi gelombang 4 — social-content

Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/social-content
Dibuka ulang 2026-12-16: folder hanya berisi `SKILL.md`; isi SKILL.md dibaca penuh
(14 bagian: Before Creating Content, Platform Strategy Guide, Content Pillars
Framework, Post Formats & Templates, Hook Formulas, Content Repurposing System,
Content Calendar Structure, Engagement Strategy, Analytics & Optimization,
Platform-Specific Tips, Content Ideas by Situation, Scheduling Best Practices,
Reverse Engineering Viral Content, Questions to Ask + Related Skills).
Tanpa lisensi eksplisit → ringkasan orisinal + atribusi, teks sumber tidak disalin;
parameter dipertahankan persis.

## Vonis demo lama (`00-sebelum-demo-lama.png`, `00-sebelum-screenshot-lama.png`): SLOP

Templat generik gelombang awal: 6 kartu bernomor yang di-highlight bergiliran tombol
"Putar urutan", panel alur statis, dan ±150 baris CSS mati (browser/sidebar/film/
morph/swatches/plus-lighter/gutter/dither/grain/iso) yang tidak dipakai adegan ini.
Tidak ada konteks yang dikumpulkan, tidak ada pilar/persen, tidak ada strategi per
platform, template, hook, kalender, repurposing, analitik, atau reverse-engineering
yang dihitung. Mengganti judulnya dengan skill lain tidak mengubah apa pun.

## Yang dibangun ulang (`demos/social-content/index.html`, satu berkas, Bahasa Indonesia)

Perencana konten yang menjalankan alur skill sungguhan di browser, contoh isian
fiktif dinyatakan terbuka (KasirKu, aplikasi kasir warung):

- **Konteks (4 kelompok sumber):** tujuan/aksi/jenis brand, audiens/masalah/platform
  aktif, nada/topik dihindari/istilah, jam per minggu/konten lama/video/cerita-data.
  Meter kelengkapan + kolom kosong berubah jadi daftar pertanyaan (fungsi
  "Questions to Ask"); pilihan platform menggerakkan kartu, kalender, repurposing.
- **Platform (5):** LinkedIn, X, Instagram, TikTok, Facebook dengan cocok/audiens/
  frekuensi/jam persis sumber (mis. LinkedIn 3–5×/minggu Sel–Kam 07–08/12/17–18;
  TikTok 1–4×/hari hook 1–2 detik <30 detik 9:16) + yang jalan / tidak jalan /
  kiat format / catatan algoritma. TikTok & Facebook jujur ditandai tidak punya
  bagian algoritma khusus di sumber.
- **Pilar:** contoh founder SaaS sumber 30/25/25/15/5, slider+angka, total wajib
  100% (rusak = vonis merah), promosi >10% diperingatkan, alokasi posting/minggu
  dihitung, 5 pertanyaan pengembangan pilar.
- **Template & hook:** 9 template sumber (4 LinkedIn, 3 thread X, 2 Instagram)
  diisi kolom sama → draf nyata + salin; cek parameter (LinkedIn 1.200–1.500
  karakter — draf bawaan 1.302 lolos; tautan di badan post = peringatan jangkauan;
  cuitan <100 karakter; carousel 10 slide; Reel 0–2/2–5/5–25/25–30 detik).
  5 keluarga formula hook (penasaran/cerita/nilai/kontrarian/bukti sosial) diisi
  topik pengguna, klik = jadi hook draf.
- **Kalender:** templat mingguan sumber dipetakan ke platform aktif, sel diberi jam
  terbaik + pilar bergiliran berbobot persen (interleave, bukan menumpuk), campuran
  bulanan 4 minggu, checklist batching 2–3 jam, jadwalkan vs live, antrean 1–2
  minggu divonis.
- **Repurposing:** matriks blog/podcast → format turunan per tabel sumber, hanya
  platform aktif; slider wawasan 3–5; alur 5 langkah checklist.
- **Engagement:** rutinitas harian 5+15+5+5=30 menit checklist berprogres, komentar
  berkualitas/negatif, relasi 20–50 akun divonis, ide per situasi (baru/mapan/buntu).
- **Analitik:** impressions/suka/komentar/bagikan/simpan/klik → engagement rate,
  porsi komentar, CTR, simpan+bagikan dihitung; tindakan optimasi per kondisi
  (rendah/turun/sehat); pantauan mingguan top-3/bottom-3.
- **Reverse-engineering 6 langkah:** checklist NICHE ID (10–20 kreator) → SCRAPE
  (500–1.000+ post) → ANALYZE → PLAYBOOK (10 hook/5 format/5 CTA) → LAYER VOICE →
  CONVERT; tabel mini 8 post contoh fiktif yang bisa disunting/ditambah, peringkat
  engagement rate + top 10% + format/keluarga hook pemenang dihitung; pemeriksa
  suara menandai kata samar (banyak/cepat/bagus…) dan ketiadaan angka.

## Bukti terukur (Chromium headless lokal, CDP, 2026-12-16)

- Awal: konteks 100%, pilar 100% promosi 5% lolos, draf LinkedIn 1.302 karakter
  masuk rentang sumber, kalender 8 baris × 4 kolom (3 platform aktif).
- Kosongkan tujuan → kelengkapan 91% + pertanyaan tujuan muncul.
- Aktifkan 5 platform → kalender 6 kolom; klik TikTok → detail hook 1–2 detik.
- Promosi 25% → "Total 120% — belum 100%"; template X → 5 cuitan, hook kontrarian
  terpasang; tautan di badan LinkedIn → peringatan jangkauan.
- Repurposing podcast → 7 baris + catatan YouTube Shorts sumber.
- Analitik impressions 10.000 → rate 28,94% terhitung ulang; tambah post viral →
  10 baris; kalimat spesifik berangka → lolos uji suara; antrean 4 minggu → vonis
  terlalu jauh.
- Error konsol: **0**. Overflow mobile 390: **0** (atas + pilar). Screenshot
  diperiksa visual desktop 1440 + mobile 390; cacat yang ditemukan & diperbaiki
  sebelum selesai: header kalender menempel, rotasi pilar menumpuk, badge mobile
  patah, nav sticky menimpa judul anchor, draf bawaan di bawah target karakter.
- `demos/social-content/screenshot.png` diperbarui 1200×800 dari demo baru
  (`scripts/demo_screenshots.py social-content`, 44 KB).

## Deviasi

Tidak ada akun sosial disentuh, tidak ada posting/penjadwalan/scraping nyata: data
contoh fiktif dan dinyatakan terbuka di demo. Alat eksternal yang dirujuk sumber
untuk scraping (Apify/Phantom Buster/SparkToro) dirujuk namanya di checklist,
tidak dijalankan. Teks SKILL.md sumber tidak disalin (tanpa lisensi eksplisit);
pola hook/template diterjemahkan dan diisi contoh orisinal.
