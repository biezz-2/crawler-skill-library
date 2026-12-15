# Audit 1:1 — hist-skill-prompt-tuner

Tanggal audit: 2026-12-15. Slug saja; `data/catalog.json` tidak disentuh,
tidak commit. Sumbernya lokal milik Maringai, jadi screenshot sumber
benar-benar bisa ditangkap di sesi ini.

## Bukti yang benar-benar dibuka

- Sumber asli `~/workspace/custom-skills/prompt_tuner/` dibaca utuh:
  `SKILL.md` 3.360 byte SHA256 `6c8a9d23…96e1`,
  `references/rescue-prompts.md` 1.730 byte, `skill.yaml` 265 byte
  (name `prompt_tuner`, include_in_prompt false). Total 3 file /
  5.355 byte — cocok dossier + katalog [VERIFIED ulang hari ini].
- `research/hist-skill-prompt-tuner.md`, wrapper
  `skills/hist-skill-prompt-tuner/SKILL.md`, demo lama teks penuh.
- Screenshot sumber: `docs/screenshots/audit-1-1/
  hist-skill-prompt-tuner-sumber.png` (render teks ketiga berkas sumber
  asli + byte/hash; sumber ini bukan situs web). Hasil:
  `hist-skill-prompt-tuner-hasil.png` (1440×1000) +
  `-hasil-mobile.png` (390×844); katalog diperbarui.

## Perbedaan sumber vs hasil + perbaikan

1. **Draf demo lama mengarang aturan di luar jawaban.** Aturan gaya
   pribadi (baris pertama hasil, tag VERIFIED/LIKELY/GUESS, tanya
   sebelum hapus/belanja/kirim) tidak ada di skill sumber dan
   bertentangan dengan prinsipnya sendiri (placeholder/jawaban tidak
   boleh dikarang). Demo ditulis ulang: draf hanya dari 4 jawaban +
   aturan sumber (konteks benar di depan, alasan di balik aturan,
   caveat maks satu baris, sebut yang ditinggalkan, jangan karang
   fakta, tanya konteks yang kurang).
2. **Input prompt saat ini hilang.** Sumber: tunggu jawaban + prompt
   saat ini sebelum menulis ulang. Ditambah textarea prompt saat ini
   (lokal saja) + baris perubahan/alasan + catatan pemicu refusal yang
   dibuang.
3. **Slot + effort hilang.** Ditambah pemilih slot (custom
   instructions / agents file / developer message / saved skill) dan
   effort ringan vs tinggi, plus cek balasan pertama sesi segar =
   masalah loading dulu.
4. **Skor tes terlalu tipis.** Demo lama checkbox 3 tes → n/3. Sumber:
   kriteria sebelum tes, jalan dengan/tanpa prompt di chat segar, skor
   lengkap/caveat/ditahan/dikarang, changelog, ulangi sampai 3/3.
   Demo kini tabel 3 tes × 4 dimensi + kriteria tertulis + vonis per
   tes + instruksi versi/changelog.
5. **Rescue prompts tidak tampil.** Ditambah 3 kartu ringkasan rescue
   (ditolak sah / tipis / tenggelam caveat) + batas “bukan untuk
   mengakali kebijakan, jangan karang peran” + langkah bila tetap
   gagal, sesuai `rescue-prompts.md`.
6. **Wrapper skill berakhir kosong** di judul “Sumber + lisensi”.
   Diisi path/byte/hash/dossier/lisensi; workflow slot/effort/rescue
   dilengkapi.
7. **Visual generik ditingkatkan** dalam identitas histori/editorial:
   hero hijau tua serif “4→3”, panel draf gelap + meter 3.000 karakter,
   kartu bayangan keras. `example.svg` template lingkaran diganti
   diagram 4 pertanyaan → draf bersih → 3 tes berskor.

## Deviasi yang tetap

Demo menyusun draf dari pilihan, bukan jawaban bebas percakapan; tes
demo penilaian manual checkbox, bukan menjalankan model dengan/tanpa
prompt; loop tuner tidak dijalankan ke model nyata dalam audit ini;
contoh kedai kopi fiktif spesifik menggantikan konteks pribadi.
Tidak ada LICENSE di sumber: milik Maringai, jangan redistribusi
seolah bebas.

## Vonis

**1:1 dengan deviasi tercatat** — alur, parameter (4 pertanyaan,
±3.000 karakter, 3 tes, 4 dimensi skor), dan batas jujur kini persis
sumber lokal yang terverifikasi byte/hash; bukan “terverifikasi penuh”
karena loop model nyata belum dijalankan. Validator 0 error, 22 tes
lulus.
