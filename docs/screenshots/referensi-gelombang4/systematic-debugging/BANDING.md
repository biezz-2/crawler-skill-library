# Banding demo systematic-debugging — referensi gelombang 4

Tanggal: 2026-12-16. Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/systematic-debugging
(SKILL.md + root-cause-tracing.md + defense-in-depth.md + condition-based-waiting.md dibuka ulang
2026-12-16; tanpa lisensi eksplisit — ringkasan orisinal + atribusi, teks sumber tidak disalin).

## Vonis demo lama: AI slop (template generik)

- `00-sebelum-demo-lama.png` — demo lama hanya 5 kartu langkah (4 fase + red flag) yang
  di-highlight bergantian oleh tombol "Putar urutan / Langkah berikut". Tidak ada bug yang
  direproduksi, tidak ada bukti, hipotesis, tes, atau perbaikan yang dijalankan.
- Berkas lama (12.098 byte) memuat CSS sisa template yang tidak dipakai sama sekali: scene
  browser, sidebar, film, swatches, morph, plus-lighter, gutter, dither, grain, iso — bukti
  tempelan template lintas entri, bukan demo yang dirancang untuk skill ini.

## Demo baru

Lab investigasi interaktif, skenario fiktif orisinal: total belanja jadi `NaN` saat kupon
dikosongkan karena refactor mengubah `parseKupon` dari `return 0` menjadi `return undefined`.
Kode bug-nya benar-benar dijalankan di browser. Empat fase dikunci berurutan sesuai hukum besi
(fase berikutnya tidak terbuka sebelum kriteria fase ini terpenuhi):

1. **Fase 1** — baca error utuh, reproduksi 3× (NaN konsisten, jalur kupon valid bekerja),
   periksa git log/diff terakhir, instrumentasi 5 batas komponen (form → API → checkout →
   total → pembayaran), telusuri aliran data mundur 5 lapis dari gejala ke pemicu asal
   (urutan salah ditolak). Tombol "Langsung perbaiki saja" ditolak hukum besi dan menghitung
   percobaan gagal; 3× memicu panel "STOP, pertanyakan arsitektur" (aturan 3+ sumber).
2. **Fase 2** — tabel bekerja vs rusak, tandai perbedaan yang relevan (jawaban salah ditolak).
3. **Fase 3** — hipotesis tertulis format "Saya kira X karena Y" (pilihan X/Y dinilai),
   uji minimal satu variabel (`diskon` dipaksa 0) mengonfirmasi.
4. **Fase 4** — tes gagal dijalankan dulu (merah), pilihan perbaikan dinilai: tutup gejala di
   tampilan = gagal (NaN tetap tersimpan), sekalian semuanya = red flag, perbaiki di sumber =
   hijau; suite regresi 6 tes dijalankan nyata; defense-in-depth 4 lapis (pintu masuk, logika
   bisnis, penjaga lingkungan, instrumentasi) diuji tembus 4 jalur serangan.

Ditambah detektor red flag untuk rencana perbaikan tulisan pengguna (heuristik kata kunci
dinyatakan terbuka), tabel rasionalisasi umum, dan lab condition-based waiting yang menjalankan
timer sungguhan: tidur tebakan 50 ms vs `waitFor` polling 10 ms timeout 5000 ms pada 10 durasi
pekerjaan tetap 30–200 ms — hasil terukur 3/10 vs 10/10.

## Bukti

- `01-desktop-awal.png` — keadaan awal 1440px, hukum besi + stepper 4 fase.
- `02-desktop-fase1-selesai-fase2-terbuka.png` — Fase 1 tuntas, Fase 2 terbuka, Fase 3–4 terkunci.
- `03-desktop-empat-fase-selesai.png` — regresi 6/6, defense-in-depth 4/4, checklist 10/10.
- `04-desktop-detektor-red-flag.png` — rencana "coba saja… sekalian… tesnya nanti saja" ditolak.
- `05-desktop-lab-condition-waiting.png` — lab selesai: menebak waktu 3/10, menunggu kondisi 10/10.
- `06-mobile-390.png`, `07-mobile-390-proses.png` — mobile 390px.
- `demos/systematic-debugging/screenshot.png` diperbarui (1200×800, dikuantisasi seperti
  `scripts/demo_screenshots.py`).

## Verifikasi (Chromium headless, CDP)

- Alur penuh disimulasikan klik: jalan pintas 3× → panel arsitektur (attempts=3) → reset;
  Fase 1–4 berurutan sampai checklist 10/10 dan 4 stepper done.
- Jalur salah terverifikasi ditolak: analisis pola salah, perbaikan gejala (attempts naik),
  defense 2/4 lapis dilaporkan belum cukup, red flag terdeteksi 3 pola.
- Lab condition-based waiting dijalankan nyata: tidur(50) 3/10, waitFor 10/10.
- Overflow horizontal: 390px = 0; 1440px ≤ 0 (scrollWidth − innerWidth = −15, selisih scrollbar).
- Konsol bersih: tanpa error/exception/log-error selama seluruh alur.

## Deviasi

1. Skenario, kode, commit, dan angka lab fiktif orisinal; yang direplikasi 1:1 adalah hukum
   besi, empat fase + kriteria selesainya, aturan 3+ perbaikan, red flag/rasionalisasi, dan
   parameter teknik pendukung (polling 10 ms, timeout 5000 ms, jeda tebakan 50 ms, 4 lapis
   defense-in-depth).
2. Skrip sumber `find-polluter.sh` (biseksi tes pencemar) tidak dijalankan; hanya disebut di
   catatan deviasi demo. Uji tekanan sumber (test-pressure-*.md) tidak direplikasi sebagai
   interaksi; detektor red flag adalah padanan heuristiknya.
3. Teks SKILL.md sumber diringkas orisinal berbahasa Indonesia (tanpa lisensi eksplisit),
   bukan verbatim. Klaim dampak sumber (15–30 menit vs 2–3 jam; 95% vs 40%) dilabeli klaim
   penulis, belum terverifikasi independen.
