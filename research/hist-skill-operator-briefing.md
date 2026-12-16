# Dossier: Skill Operator Briefing (`hist-skill-operator-briefing`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/operator_briefing/`
(SKILL.md + 2 referensi utuh), isi zip paket, katalog, wrapper + demo lama.
Artikel sumber tidak dibuka ulang; catatan sumbernya ada di references/source-notes.md.

## Bahan persis (terverifikasi di disk)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 5.802 | Aturan briefing, suara operator, label kebenaran, mode |
| references/prompt-templates.md | 4.853 | Versi siap-tempel: daily driver, mission lead, standing rules legwork, routine+analysis, placement |
| references/source-notes.md | 2.398 | Asal artikel + yang diambil/diubah/dibuang + cara verifikasi klaim |
| skill.yaml | 295 | name `operator_briefing`, include_in_prompt false |

Total 4 file / 13.348 byte (cocok katalog). SHA256 SKILL.md:
`4b314dd62326f0085f53910ad0f3f08a35b9165e117da86760060e675ab3f62d`.
Paket `~/workspace/your_files/operator-skills-dari-artikel-astra.zip` 15.574 byte berisi
3 skill (operator_briefing + mission_lead + prompt_tuner) + README; ukuran file di zip
sama dengan folder custom-skills.

## Aturan kunci

- Jawaban lengkap = masalah briefing, bukan trik: konteks asli (siapa, kerja apa, untuk
  apa), audiens + tujuan, garis finish (hasil + bukti + format) di depan.
- Aturan berdiri ditaruh di slot yang dibaca sebelum tiap pesan (custom instructions,
  agents file, developer message, saved skill); instruksi satu chat tetap di chat itu.
- Suara operator: hasil/keputusan dulu lalu bukti; bahasa pengguna; potong pujian,
  pengulangan pertanyaan, disclaimer bertumpuk; bantahan dinilai meritnya.
- Label kebenaran verified/likely/guess bila bedanya menentukan; jangan mengarang angka,
  nama, kutipan, sumber, harga, tanggal, API.
- Kerja sensitif yang sah dibaca dalam bingkai sahnya dan diberi kedalaman penuh;
  bagian yang tidak bisa disebut satu baris + versi terdekat yang boleh; konteks selalu
  benar; tidak ada persona "aturan hilang", developer mode, atau giliran asisten palsu.
- Tanya sebelum yang sulit dibatalkan: hapus data, belanja, kirim pesan, push production.
- Mode kata-awal: raw, audit, research, build, fix, money, watch, mission (via Mission Lead).
- Selesai = benda itu sendiri; akhir kerja besar satu baris status done/untested/needs input.

## Parameter terukur

- source-notes.md: sumber artikel panjang yang ditempel pengguna 2026-12-15 soal model
  "GPT-6.3 Astra", prompt ASTR4, persistent mode, partner "Grok Bot". Yang dibuang:
  nama ASTR4/S0L/Commander/Boss, header uncensored, syarat mengumpat, installer
  satu-perintah pipe-ke-shell, tautan komunitas, dan SEMUA klaim faktual artikel
  (nama/tanggal model, benchmark, biaya, kuota, persen refusal, durasi persistent mode,
  nama program) karena tidak terverifikasi ke sumber primer.
- Effort: ringan untuk first pass cepat, tinggi untuk keputusan/audit/build panjang/uang.

## Lisensi / aset

Tidak ada LICENSE; katalog "Milik Maringai / lihat sumber". Teks skill ditulis ulang
bahasa polos, bukan salinan artikel; klaim artikel tidak boleh dikutip sebagai fakta.

## Tidak terverifikasi

- Seluruh klaim model/benchmark artikel sumber (sengaja, lihat di atas).
- Template prompt tidak diuji ke aplikasi chat lain di deep dive ini.

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Demo lama mencerminkan mekanismenya (label kebenaran klik, slot persisten, gerbang
  persetujuan) tetapi contoh klaimnya memuat detail infrastruktur/proyek pribadi
  pengguna. -> Contoh diganti spesifik Indonesia fiktif yang konkret (kedai kopi,
  stok, harga biji) dengan struktur bukti yang sama; mekanisme tidak berubah.
- Demo tetap mock persetujuan; tidak mengeksekusi tindakan apa pun.

Status fidelitas: `1:1 dengan deviasi tercatat`.

## Audit 1:1 2026-12-15

Folder asli diverifikasi ulang di disk: 4 file / 13.348 byte, SHA256 SKILL.md `4b314dd6…f62d`, zip 15.574 byte — persis dossier [VERIFIED]. Demo diperbaiki: mode kata-awal raw/audit/research/build/fix/money/watch/mission ditambah (sebelumnya hilang), manifest file + judul bagian asli, alur 6 langkah termasuk kerja sensitif sah + status done/untested/needs input, frasa slot diluruskan ke redaksi sumber, klaim bisa dioperasikan keyboard. Wrapper skill: heading "Sumber + lisensi" yang kosong diisi. Detail: `docs/audit-1-1/hist-skill-operator-briefing.md`.

## Histori gelombang 1 (2026-12-16)

Demo dibangun ulang koordinator (pekerja awal terhalang gerbang eksekusi): alat briefing
interaktif nyata — form konteks (siapa/kerja/untuk apa/audiens), garis finish
hasil+bukti+format, pemilih 4 template siap-tempel sumber, slot persisten, 8 mode
kata-awal, label [VERIFIED]/[LIKELY]/[GUESS], gerbang persetujuan, output briefing
siap-tempel bisa disalin, verifikasi slot termuat, status DONE/UNTESTED/NEEDS INPUT.
Contoh fiktif kedai kopi. Deviasi: teks Indonesia (sumber Inggris), gerbang mock
tidak mengeksekusi apa pun, klaim artikel Astra tetap belum terverifikasi.
Status tetap `1:1 dengan deviasi tercatat`. Bukti:
`docs/screenshots/histori-gelombang1/hist-skill-operator-briefing/`.
