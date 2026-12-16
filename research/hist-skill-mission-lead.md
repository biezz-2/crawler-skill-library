# Dossier: Skill Mission Lead (`hist-skill-mission-lead`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/mission_lead/`
(SKILL.md utuh, skill.yaml), katalog, wrapper + demo lama. Juga termasuk dalam paket zip
operator-skills (ukuran sama).

## Bahan persis (terverifikasi di disk)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 3.383 | Definisi selesai, rencana bercek, eksekusi, verifikasi, laporan |
| skill.yaml | 238 | name `mission_lead`, include_in_prompt false |

Total 2 file / 3.621 byte (cocok katalog). SHA256 SKILL.md:
`6b997bf2d7782cd11986b53b62d728e3f1e76cdccdd88540b6d1b4188459753b`.
Tanpa referensi, tanpa script, tanpa LICENSE.

## Aturan kunci

- Definisikan done sebelum mulai: tujuan + arti selesai dalam dua baris, termasuk artefak
  yang benar-benar dibuka/dipakai pengguna; sebut cek yang membuktikannya (tes, frame
  render, hash, screenshot, keadaan halaman live, angka terlacak sumber).
- Asumsi reversibel dinyatakan terbuka; berhenti bertanya hanya bila tebakan salah sulit
  dibatalkan atau membuang waktu nyata. Deadline/stopping condition untuk kerja otonom panjang.
- Rencana: sub-tugas bernomor urutan dependensi, tiap sub-tugas punya cek sendiri;
  bukti tersulit/terisiko dulu; serialkan edit repo/mesin/akun/file yang sama,
  paralelkan riset independen; perubahan cakupan eksplisit (ditambah/dibuang/di luar).
- Eksekusi tanpa babysitting di dalam cakupan berizin; laporan gagal tidak membuktikan
  tidak ada yang terjadi, periksa keadaan aktual; progres tanpa mengarang waktu selesai.
- Gerbang persetujuan tetap: hapus data, belanja, kirim pesan, terbit, push production.
- Verifikasi terhadap kriteria done asli; pisahkan terverifikasi vs belum teruji;
  tantang asumsi kapasitas/biaya/jadwal/kinerja tak realistis sejak awal.
- Laporan: apa dibangun/diputuskan, di mana, cara pakai, yang masih terbuka; satu baris
  status done / untested / needs input. Pasangan: Operator Briefing (suara/label/gerbang).

## Parameter terukur

Tidak ada parameter numerik; parameternya prosedural: 2 baris definisi done, 1 cek per
langkah, 1 baris status akhir dari 3 pilihan. Itu memang isi skillnya, bukan kekurangan data.

## Lisensi / aset

Tidak ada LICENSE; katalog "Milik Maringai / lihat sumber".

## Tidak terverifikasi

- Skill prosedural; tidak ada klaim eksternal untuk diverifikasi. Efektivitasnya
  bergantung agen yang menjalankannya.

## Deviasi demo vs skill asli

- Demo lama TIDAK diubah: sudah mencerminkan skill persis (definisi selesai + bukti,
  6 langkah bercek yang hanya tercentang bila cek lolos, status UNTESTED -> DONE /
  NEEDS INPUT mengikuti cek, contoh misi spot 15 dtk dengan bukti frame/decode/loudness/hash).
- Deviasi tercatat: contoh misi fiktif berlabel contoh; angka 900 frame = 15 dtk x 60 fps
  konsisten internal, bukan hasil render nyata; checkbox demo tidak memverifikasi bukti
  sungguhan, itu memang batas peragaan.

Status fidelitas: `1:1 dengan deviasi tercatat`.

## Audit 1:1 2026-12-15 (tambahan)
- SKILL.md + skill.yaml sumber dibaca ulang utuh; ukuran terverifikasi ulang
  3.383 + 238 = 3.621 byte. Bagian “Available connectors” di akhir SKILL.md
  adalah konteks Muse (Aimcp Biezz, connector/skill search), bukan aturan
  misi; demo/skill wrapper tidak menampilkannya sebagai alur.
- Aturan yang sebelumnya hilang dari demo/wrapper (deadline, serial/paralel,
  perubahan cakupan, selesaikan yang tidak terhalang, langkah berikut)
  ditambahkan. Detail: `docs/audit-1-1/hist-skill-mission-lead.md`.

## Histori gelombang 1 — demo dibangun ulang 2026-12-16

Demo lama (9.691 byte: definisi contoh + 6 checkbox berurutan + 6 kartu
aturan) diganti konsol misi 5 fase terkunci yang benar-benar menjalankan
alur skill: hasil + definisi selesai dua baris dikunci (asumsi reversibel
terbuka, cek pembukti dipilih, deadline/stopping condition, klaim frame
ditantang hitungannya), rencana bercek divalidasi (bukti tersulit langkah 1,
paralel bentrok sumber daya ditolak, cakupan ditambah/dibuang/di luar
eksplisit), eksekusi dengan cek yang dieksekusi di browser (900 frame
digambar+dihitung, beat dijumlah 15,0 dtk, VO 19 kata = 7,6 dtk, SHA-256
manifes `58ac5e08…e2d` cocok hitungan independen), kegagalan laporan ekspor
diinspeksi keadaan aktualnya, gerbang terbit menghentikan langkah →
NEEDS INPUT, verifikasi terhadap kriteria fase 1 dengan terverifikasi vs
belum teruji terpisah, laporan berakhir satu baris status terhitung
(DONE/UNTESTED/NEEDS INPUT). Bukti banding:
`docs/screenshots/histori-gelombang1/hist-skill-mission-lead/` (BANDING.md +
11 screenshot desktop/mobile); screenshot katalog diperbarui 1200×800.
Verifikasi CDP simulasi klik penuh, konsol bersih, overflow 0.

Deviasi tersisa (jujur): misi spot fiktif berlabel, tidak ada render/publish
sungguhan; loudness contoh berlabel; langkah riset/manual tak terverifikasi
di luar browser; status huruf besar vs kecil di skill asli; deadline syarat
definisi, bukan timer pemutus otomatis; tanpa LICENSE. Detail di BANDING.md.

Status fidelitas tetap: `1:1 dengan deviasi tercatat`.
