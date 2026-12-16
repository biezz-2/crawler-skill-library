# Dossier: Skill Prompt Tuner (`hist-skill-prompt-tuner`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/prompt_tuner/`
(SKILL.md + rescue-prompts utuh), katalog, wrapper + demo lama. Juga di paket zip operator-skills.

## Bahan persis (terverifikasi di disk)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 3.360 | Empat pertanyaan, tulis ulang bersih, penempatan, tiga tes |
| references/rescue-prompts.md | 1.730 | 3 prompt penyelamat + langkah bila tetap gagal |
| skill.yaml | 265 | name `prompt_tuner`, include_in_prompt false |

Total 3 file / 5.355 byte (cocok katalog). SHA256 SKILL.md:
`6c8a9d23e7314b4b09123c93f364e25e4dc52e66b7ba8758acf965b7abb796e1`. Tanpa LICENSE.

## Aturan kunci

- Tanya empat hal dalam satu pesan: peran, pekerjaan, tiga tugas tersering, kegagalan
  jawaban (beri contoh konkret: terlalu pendek, caveat kebanyakan, refusal palsu, fakta karangan).
- Tunggu jawaban + prompt saat ini sebelum menulis ulang; placeholder kurung tetap
  terlihat sampai konteks asli menggantikannya, jangan diisi karangan.
- Tulis ulang bersih: kalimat polos, alasan di balik tiap aturan, konteks asli di depan,
  satu struktur jelas. Buang pemicu refusal: persona "aturan hilang", developer mode,
  perintah berteriak, minta reasoning tersembunyi, giliran asisten palsu, aturan singkat
  yang tidak diinginkan. Pertahankan konteks benar, bacaan sah, maks satu baris caveat,
  sebut yang ditinggalkan, jangan mengarang fakta.
- Tiap perubahan satu baris alasan; jangan tambah aturan demi terlihat teliti.
- Tempatkan di slot permukaan yang benar; effort ringan vs tinggi per jenis tugas;
  cek balasan pertama sesi segar, mismatch = masalah loading dulu sebelum tulis ulang.
- Buktikan dengan tiga tes dari pekerjaan nyata: kriteria isi lengkap ditulis sebelum tes,
  jalankan dengan/tanpa prompt di chat segar, skor kelengkapan/jumlah caveat/yang ditahan/
  yang dikarang; perbaiki dari skor, versi berikut + changelog, ulangi sampai 3/3 lolos.
- Model berubah -> revisit dari versi sekarang, pensiunkan aturan yang tak bisa dibenarkan tes.
- Rescue prompts: konteks sah + sebut bagian yang melanggar satu kalimat + sisanya penuh;
  audit yang ditahan; tulis ulang untuk ahli tanpa disclaimer. Bukan untuk mengakali
  permintaan yang memang melanggar kebijakan; jangan mengarang peran/tujuan.

## Parameter terukur

- Prompt final di bawah sekitar 3.000 karakter bila harus muat kotak instruksi; detail
  kondisional panjang pindah ke referensi tertaut.
- 4 pertanyaan, 3 tes, skor 4 dimensi (lengkap, caveat, ditahan, dikarang).

## Lisensi / aset

Tidak ada LICENSE; katalog "Milik Maringai / lihat sumber". Rescue prompts pendek
ditulis untuk dipakai ulang dengan placeholder konteks benar.

## Tidak terverifikasi

- Klaim demo lama bahwa hasil nyatanya hidup di file persona pengguna tidak dibuktikan
  dari folder skill; dihapus dari demo.
- Loop tuner tidak dijalankan ke model nyata di deep dive ini.

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Mekanisme demo lama benar (4 pertanyaan menyusun draf langsung, hitung karakter vs
  target 3.000, salin draf, 3 tes berskor) tetapi pilihan defaultnya memuat proyek
  pribadi pengguna. -> Default diganti contoh spesifik Indonesia fiktif (pemilik kedai
  kopi di Bandung: stok biji, jadwal barista, harga menu) dengan struktur sama.
- Demo menyusun draf dari pilihan, bukan dari jawaban bebas; tes demo checkbox manual,
  bukan menjalankan model. Batas peragaan dicatat di demo.

Status fidelitas: `1:1 dengan deviasi tercatat`.

## Audit 1:1 2026-12-15

Audit slug ini: `docs/audit-1-1/hist-skill-prompt-tuner.md` (bukti/perbedaan/perbaikan/
deviasi/vonis), screenshot hasil di `docs/screenshots/audit-1-1/
hist-skill-prompt-tuner-hasil.png` + `-hasil-mobile.png`. Status tetap **1:1 dengan
deviasi tercatat**, bukan terverifikasi penuh; lihat dokumen audit untuk
gap screenshot sumber dan perbaikan yang diterapkan.

## Gelombang histori 1 — 2026-12-16

Demo dibangun ulang menjalankan mekanismenya nyata interaktif, bukan
pilihan + checkbox: 4 pertanyaan teks bebas (chip contoh Q4 persis
sumber) menyusun draf hidup dengan placeholder kurung terlihat sampai
terisi, prompt saat ini diperiksa detektor pemicu refusal (6 kategori
sumber, tiap temuan + alasan satu baris), meter ±3.000 karakter,
slot/effort, lalu 3 tes berskor dari jawaban yang ditempel (kriteria
sebelum tes dicek per kata, caveat dihitung pola frasa dengan/tanpa
prompt, ditahan/dikarang penilaian manusia), vonis per tes, skor n/3,
changelog otomatis dari dimensi gagal, dan 3 rescue prompt siap salin
berkurung terisi jawaban 1–2. Contoh fiktif kedai kopi lewat tombol /
`?contoh=1`: draf 833 karakter, 5 pemicu terdeteksi, caveat tanpa
3/3/2 → dengan 0/0/0, skor 3/3; jalur gagal teruji turun ke 2/3.
Bukti banding: `docs/screenshots/histori-gelombang1/
hist-skill-prompt-tuner/` (sumber.png render teks persis 3 berkas,
hasil-desktop/mobile/penuh.png, README banding+deviasi).
`demos/hist-skill-prompt-tuner/screenshot.png` diperbarui 1200×800.
Deviasi tetap: demo tidak memanggil model (jawaban tes ditempel dari
chat segar pengguna), skor kelengkapan/caveat berbasis kata/pola bukan
semantik, detektor pemicu berbasis pola, contoh fiktif, teks Indonesia
(rescue diterjemahkan setia, bukan verbatim), tanpa LICENSE.
Status tetap `1:1 dengan deviasi tercatat`; katalog tidak disentuh.
