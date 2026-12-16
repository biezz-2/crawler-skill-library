# Bukti banding — hist-skill-prompt-tuner (gelombang histori 1)

Tanggal: 2026-12-16. `data/catalog.json` tidak disentuh, tidak commit/push.

## Berkas

- `sumber.png` (1440×2600) — render teks persis 3 berkas sumber asli
  `~/workspace/custom-skills/prompt_tuner/`: SKILL.md 3.360 byte
  (SHA256 `6c8a9d23e731…`), references/rescue-prompts.md 1.730 byte,
  skill.yaml 265 byte. Total 3 file / 5.355 byte [VERIFIED di disk].
- `hasil-desktop.png` (1440×1100) — demo baru keadaan contoh terisi
  (`?contoh=1`): 4 jawaban bebas menyusun draf 833/±3.000 karakter.
- `hasil-mobile.png` (390×844) — sama, mobile, tanpa overflow.
- `hasil-penuh.png` (1440×5600) — halaman utuh: 4 pertanyaan, detektor
  pemicu refusal, 3 tes berskor 3/3, changelog, 3 rescue prompt, alur.
- `demos/hist-skill-prompt-tuner/screenshot.png` (1200×800) diperbarui.

## Banding sumber → demo

| Sumber (SKILL.md) | Demo baru |
|---|---|
| 4 pertanyaan satu pesan; contoh konkret Q4 (terlalu pendek, caveat kebanyakan, refusal palsu, fakta karangan) | 4 input teks bebas + chip contoh Q4 persis; draf tersusun tiap ketikan |
| Tunggu jawaban + prompt saat ini; placeholder kurung tetap terlihat | Keadaan awal placeholder `[peranmu]` dst terlihat di draf + status "belum boleh dipasang"; textarea prompt saat ini |
| Buang pemicu refusal: persona aturan hilang, developer mode, perintah berteriak, reasoning tersembunyi, giliran asisten palsu, aturan singkat tak diinginkan | Detektor pola pada prompt saat ini, tiap temuan + alasan satu baris; contoh terisi menemukan 5/6 kategori (tanpa giliran asisten palsu) [VERIFIED DOM] |
| Kalimat polos, alasan di balik aturan, konteks benar di depan, caveat ≤1 baris, sebut yang ditinggalkan, jangan karang fakta | Aturan 1–5 draf persis itu; daftar perubahan + alasan satu baris |
| Di bawah ±3.000 karakter; detail panjang ke referensi tertaut | Meter + hitungan karakter hidup, peringatan lewat batas |
| Slot: custom instructions/agents file/developer message/saved skill; effort ringan vs tinggi; mismatch balasan pertama = masalah loading | Pemilih slot + effort + catatan cek sesi segar |
| 3 tes pekerjaan nyata; kriteria sebelum tes; chat segar dengan/tanpa prompt; skor lengkap/caveat/ditahan/dikarang; changelog; ulangi sampai 3/3 | 3 kartu tes: pertanyaan, kriteria koma, jawaban tanpa + dengan prompt; kelengkapan dicek kata kriteria, caveat dihitung pola (contoh: tanpa 3/3/2 → dengan 0/0/0), ditahan/dikarang penilaian manusia; vonis per tes, skor n/3, changelog otomatis dari dimensi gagal |
| Model berubah: revisit dari versi sekarang, pensiunkan aturan tanpa bukti tes | Langkah 6 alur + baris changelog |
| Rescue: ditolak sah / tipis / tenggelam caveat + bila tetap gagal | 3 kartu teks siap salin, kurung terisi jawaban 1–2; batas anti-mengakali kebijakan |

## Uji yang dijalankan

- Headless Chromium: desktop 1440, mobile 390, halaman penuh — dilihat
  sendiri; tumpang tindih dekorasi "4→3" di mobile diperbaiki (z-index +
  ukuran), difoto ulang.
- DOM `?contoh=1`: draf 833 karakter, jawaban 4/4, 5 temuan pemicu,
  skor bukti 3/3, ketiga vonis LOLOS.
- Jalur gagal (injeksi jawaban caveat 3 + kriteria hilang + dikarang):
  skor turun 2/3, vonis BELUM LOLOS, dimensi merah benar.

## Deviasi jujur (tetap)

1. Demo tidak memanggil model: jawaban tes ditempel pengguna dari chat
   segar; loop tuner ke model nyata tidak dijalankan di sini.
2. Skor kelengkapan = cek kata kriteria dan caveat = hitung pola frasa,
   bukan penilaian semantik; ditahan/dikarang sengaja penilaian manusia.
3. Detektor pemicu refusal berbasis pola kata; prompt licik bisa lolos.
4. Contoh kedai kopi Bandung fiktif spesifik menggantikan konteks
   pribadi; jawaban contoh tes juga fiktif, dilabeli di demo.
5. Teks demo Bahasa Indonesia; sumber Inggris — rescue prompt diterjemahkan
   setia, bukan verbatim.
6. Tanpa LICENSE di sumber: milik Maringai, jangan redistribusi bebas.

Vonis: **1:1 dengan deviasi tercatat** — mekanisme kini dijalankan nyata
interaktif, bukan pilihan + checkbox; bukan terverifikasi penuh karena
loop model nyata belum dijalankan.
