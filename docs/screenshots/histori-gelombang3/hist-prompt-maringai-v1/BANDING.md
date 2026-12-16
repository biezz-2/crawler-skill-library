# Banding demo hist-prompt-maringai-v1 — histori gelombang 3

Tanggal: 2026-12-16. Sumber diverifikasi ulang hari ini:
`~/workspace/your_files/prompt-tuner-maringai/prompt-maringai-v1.txt`
2.899 byte di disk (2.898 karakter isi + newline), SHA-256
`f453afed248883f26e6126ea3b44fbea0a3d650f0a4fcbe50361add21024faba`
(cocok dossier + audit 2026-12-15); `README.md` 3.769 byte.
Struktur sumber: identitas builder-operator + 3 mesin, 10 aturan
bernomor, 6 mode (/mission /build /fix /audit /research /plan),
3 tes pembuktian di README, batas 3.000 karakter, dari 4 jawaban
terkonfirmasi. Teks prompt penuh TIDAK dimuat di demo/dossier ini
(personal, lisensi milik Maringai) — screenshot sumber sengaja tidak
dibuat, bukti = hash + hitungan struktur.

## Vonis demo lama: lengkap strukturnya, mati isinya

- `00-sebelum-screenshot-lama.png` — setelah audit 2026-12-15 demo lama
  sudah 10 aturan + 6 mode, tetapi hanya accordion parafrase + terminal
  contoh statis karangan per mode: pengunjung tidak menjalankan apa pun.
- Tidak ada deteksi pemicu (gerbang izin, 1:1, angka tanpa sumber,
  privasi kontak, mesin tertukar), tidak ada banding dengan/tanpa
  prompt (padahal itu metode 3 tesnya), tidak ada anggaran karakter
  prompt-tuner, tidak ada rubrik skor, status belum test-scored hanya
  tersirat.

## Demo baru: mesin aturan deterministik

Identitas krem/tinta/hijau demo lama dipertahankan. Demo secara
eksplisit berlabel simulator deterministik, bukan LLM: ia menyusun
kerangka jawaban dari format mode dan tidak mengarang hasil kerja
(aturan 3–4 diterapkan ke demonya sendiri).

1. **Strip fakta terverifikasi + banner status** — 2.898/3.000
   karakter, 2.899 byte, sha256 f453afed…faba, 10 aturan, 6 mode,
   README 3.769 byte, badge "belum test-scored", teks penuh tidak
   dimuat.
2. **Mesin aturan** — textarea permintaan + 5 preset (Tes 1 audit
   OmniGate, Tes 2 video 1:1, Tes 3 aula 3.500 — parafrase prompt tes
   README; gerbang izin; mesin tertukar). Klasifikasi mode dari awalan
   `/mode` atau kata kunci; deteksi pemicu aturan 5 (sama persis/1:1),
   6 (model 3D), 7 (kontak/nomor/WhatsApp), 8+9 (hapus/kirim/publish/
   push/restart/bayar → BERHENTI DI GERBANG IZIN, NEEDS INPUT), 10
   (bantahan/upstream), angka → label belum terverifikasi, dan peta
   mesin WahaDesk→RADS / OmniGate→biezz / Blender→biezz-pc dengan
   koreksi bila permintaan menukar mesin. Chip 10 aturan menyala +
   jejak alasan per aturan; terminal menyusun kerangka persis format
   mode (/audit urut dampak, /fix penyebab+diff, /plan langkah hari
   ini, /build artefak final, dst.).
3. **Banding dengan/tanpa prompt** — toggle menjalankan metode 3 tes:
   tanpa prompt = jawaban generik berlabel khas (filler, angka kira-kira,
   tak-terbalikkan langsung dikerjakan); dengan prompt = kerangka
   beraturan. Berlabel ilustrasi metode, bukan hasil tes nyata.
4. **10 aturan parafrase** — tiap aturan: isi, pemicu, tombol "coba
   pemicu" yang memuat contoh ke mesin.
5. **6 kartu mode** — definisi format persis SOUL.md, tombol coba
   memuat `/mode contoh` ke mesin.
6. **Meter anggaran karakter** — 2.898/3.000 (96,6%); ketik aturan
   tambahan, meter menghitung total dan memperingatkan lewat batas;
   menyebut yang dibuang saat penalaan (persona uncensored,
   Commander/Boss, wajib mengumpat, brevity tak diminta).
7. **Rubrik 3 tes** — kartu per tes dengan 4 kriteria README
   (lengkap, caveat, yang ditahan, yang dikarang) sebagai checklist
   skor sesi pengguna sendiri; demo tidak mengklaim skor v1.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama (accordion + terminal statis).
- `01-desktop-tes1-audit.png` — desktop 1200×800 preset Tes 1: mode
  /audit terklasifikasi, chip aturan 1/3/4 menyala, kerangka urut dampak.
- `02-desktop-gerbang-izin.png` — preset gerbang: BERHENTI DI GERBANG
  IZIN (aturan 9), NEEDS INPUT, yang aman tetap dikerjakan (aturan 8).
- `03-desktop-tanpa-prompt.png` — toggle tanpa prompt pada Tes 3.
- `04-mobile-390.png` — mobile 390px preset Tes 2, tanpa overflow terlihat.
- `demos/hist-prompt-maringai-v1/screenshot.png` diperbarui 1200×800 via
  `scripts/demo_screenshots.py hist-prompt-maringai-v1` (59 KB).

## Verifikasi (Chromium headless shell, dump-dom + screenshot visual)

- Klasifikasi preset: Tes 1→/audit, Tes 2→/build (frasa "bukan rencana"
  tidak lagi salah jadi /plan; bug ditemukan dan diperbaiki saat QA),
  Tes 3→/plan + label angka belum terverifikasi, gerbang→/mission +
  gerbang izin, mesin tertukar→/fix + koreksi tiga mesin.
- `/fix capture timeout` eksplisit → kerangka penyebab asli + diff.
- Toggle tanpa prompt: tidak ada chip menyala, keluaran generik berlabel.
- Screenshot desktop + mobile diperiksa visual sendiri: tidak ada teks
  tenggelam/terpotong, chip dan terminal terbaca.
- `python3 scripts/validate.py` → 0 error (18 peringatan lama entri lain).

## Deviasi

1. Teks prompt penuh tidak dimuat (lisensi personal) — parafrase setia
   struktur 10 aturan + 6 mode; tidak ada tampilan sumber untuk ditiru
   (sumber teks polos 15 baris).
2. Kerangka jawaban disusun mesin aturan deterministik, bukan keluaran
   LLM nyata dan bukan hasil tiga tes; v1 tetap belum test-scored.
3. Prompt tes di preset adalah parafrase/ringkasan README, bukan kutipan
   persis; rubrik skor adalah alat sesi pengguna, bukan skor v1.
4. Deteksi pemicu berbasis kata kunci — permintaan ambigu bisa
   terklasifikasi mode lain; awalan `/mode` selalu menang.

Status fidelitas: **1:1 dengan deviasi tercatat** — struktur, angka,
hash, format mode, dan metode tes persis sumber terverifikasi; teks dan
keluaran nyata memang tidak boleh/tidak bisa diterbitkan di demo.
