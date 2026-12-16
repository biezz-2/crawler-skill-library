# Banding referensi gelombang 3 — hermes-wag-summarizer

Sumber: `julianromli/ai-skills/skills/hermes-wag-summarizer` (HEAD b5f7deb,
dibaca 2026-12-15), tanpa lisensi eksplisit — ringkasan orisinal + atribusi,
teks/kode sumber tidak disalin.

## Vonis demo lama (`00-sebelum-demo-lama.png`): SLOP

Templat generik gelombang awal: 5 kartu bernomor yang di-highlight bergiliran
tombol "Putar urutan", panel alur statis, dan ±150 baris CSS mati
(browser/sidebar/film/morph/swatches/grain/iso) yang tidak dipakai adegan ini.
Tidak ada satu pun kerja skill yang dijalankan: tidak ada input chat, tidak ada
ekstraksi keputusan/tugas/pertanyaan, tidak ada wrapper, cron, prompt, atau
digest. Mengganti judulnya dengan skill lain tidak mengubah apa pun.

## Yang dibangun ulang (`demos/hermes-wag-summarizer/index.html`, satu berkas)

Alur skill dijalankan lokal di browser, Bahasa Indonesia:

- Input chat yang bisa diedit (format `[07.01] Peran: pesan` dan ekspor
  WhatsApp `16/12/26, 07.01 - Peran: pesan`); ekstraksi nyata per pesan ke
  keputusan / tugas / pertanyaan / lainnya dengan aturan kata kunci transparan
  (dijelaskan di panel "Cara ekstraksi bekerja"), penanggung jawab dan tenggat
  tugas ditebak dari isi pesan, tiap butir digest mengutip pengirim, waktu,
  dan nomor pesan sumbernya.
- Pratinjau bubble chat berlabel kategori + filter kategori + statistik hidup.
- Wrapper per grup (nama), jadwal cron (jam + hari → ekspresi cron dan waktu
  jalan berikutnya dihitung nyata), prompt ringkasan kustom, pilihan bagian
  digest, JSON konfigurasi cronjob yang terbentuk, tombol jalankan sekarang
  dengan log jalan, salin/unduh digest Markdown.
- Jebakan skill dibuat nyata: bridge dimatikan → tombol jalan nonaktif +
  peringatan "cron berjalan sebelum bridge sehat"; pola mirip nomor telepon
  di chat otomatis disamarkan dan dihitung.
- Data demo 100% fiktif generik terbukti: hanya peran (Koordinator, Desainer,
  Bendahara, Sekretaris, Pengembang / Moderator, Pemateri, Peserta A/B, Admin
  Jadwal), tanpa nama kontak dan tanpa nomor WhatsApp asli; tidak ada data
  dikirim ke mana pun.

## Bukti terukur

- Node (fungsi logika diekstrak dari berkas demo): contoh A 14 pesan →
  3 keputusan, 5 tugas, 3 pertanyaan, 3 lainnya, 5 pengirim; contoh B 10 pesan
  → 2/3/2/3. Tugas contoh A seluruhnya berpenanggung jawab + tenggat terbaca
  (Desainer/besok, Pengembang/malam ini, Sekretaris/sebelum hari Jumat,
  Bendahara/hari ini). Cron `0 7 * * *` harian, `30 18 * * 1,2,3,4,5` hari
  kerja; jalan berikutnya terhitung benar. Tes awal menemukan 3 salah
  klasifikasi ("poster final", "pesan tersemat") — aturan diperbaiki dan
  dites ulang.
- Chromium headless (CDP): 0 error konsol; klik Jalankan → log jalan +
  5/5 langkah alur selesai; bridge mati → tombol nonaktif + peringatan tampil;
  contoh B dan filter tugas (3 bubble) benar; cron tanpa akhir pekan
  `0 7 * * 1,2,3,4,5`; masking nomor tampil; overflow mobile 390 = 0
  (scrollWidth 390; tangkapan pertama sempat overflow karena textarea `pre`,
  diperbaiki `min-width:0` lalu diukur ulang).
- Screenshot: `baru-desktop.png` (1440), `baru-mobile-390.png`,
  `demos/hermes-wag-summarizer/screenshot.png` (1200×800) — diperiksa visual.

## Deviasi

Tidak ada akun WhatsApp/Hermes yang disentuh: bridge, wrapper, dan cron
disimulasikan lokal; ekstraksi memakai aturan kata kunci transparan
menggantikan LLM Hermes dari prompt kustom skill aslinya — dinyatakan terbuka
di demo. Teks contoh chat, prompt bawaan, dan JSON konfigurasi ditulis
orisinal; berkas pendukung sumber tidak disalin.
