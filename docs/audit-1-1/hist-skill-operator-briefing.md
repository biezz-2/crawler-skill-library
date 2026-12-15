# Audit 1:1 — hist-skill-operator-briefing

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (mekanisme,
mode, dan manifest persis SKILL.md asli; contoh klaim fiktif agar tidak
membawa detail pribadi).

## Bukti
- Sumber sah = berkas lokal Maringai, diverifikasi ulang di disk:
  `~/workspace/custom-skills/operator_briefing/` — 4 file / 13.348 byte
  (SKILL.md 5.802, prompt-templates.md 4.853, source-notes.md 2.398,
  skill.yaml 295), SHA256 SKILL.md
  `4b314dd62326f0085f53910ad0f3f08a35b9165e117da86760060e675ab3f62d`,
  zip paket `operator-skills-dari-artikel-astra.zip` 15.574 byte.
  Persis dossier/katalog [VERIFIED]. Artikel Astra asal tidak dibuka
  ulang dan klaimnya tidak dikutip.
- Dossier/demo/skill dibaca: `research/hist-skill-operator-briefing.md`,
  `demos/hist-skill-operator-briefing/index.html`,
  `skills/hist-skill-operator-briefing/SKILL.md`, entri katalog.
- Screenshot: [sumber](../screenshots/audit-1-1/hist-skill-operator-briefing-sumber.png)
  (kartu bukti berkas lokal) ·
  [hasil](../screenshots/audit-1-1/hist-skill-operator-briefing-hasil.png)
  (1280×900) ·
  [sebelum](../screenshots/audit-1-1/hist-skill-operator-briefing-hasil-sebelum.png) ·
  [mobile](../screenshots/audit-1-1/hist-skill-operator-briefing-hasil-mobile.png).
  `demos/hist-skill-operator-briefing/screenshot.png` diperbarui 1200×800.
- Persis sumber [VERIFIED]: judul bagian Brief before asking · Place
  rules where they persist · Answer in operator voice · Handle sensitive
  legitimate work · Tell the truth about evidence · Finish and verify ·
  Modes (raw/audit/research/build/fix/money/watch/mission).

## Perbedaan ditemukan
1. **Mode kata-awal hilang total** dari demo (8 mode sumber tidak
   ditampilkan), begitu pula manifest file dan judul bagian asli.
2. Alur demo hanya 4 langkah: kerja sensitif yang sah, effort sesuai
   tugas, verifikasi aturan termuat, dan status penutup
   done/untested/needs input tidak ada.
3. Frasa slot "Aturan yang tidak ikut terkompresi" karangan demo;
   redaksi sumber: slot yang dibaca sebelum tiap pesan, instruksi satu
   chat tetap di chat itu.
4. Kartu klaim hanya bisa diklik mouse (div tanpa keyboard/aria).
5. Wrapper `skills/hist-skill-operator-briefing/SKILL.md` berakhir
   dengan heading "## Sumber + lisensi" **kosong**.

## Perbaikan (slug ini saja)
- Demo: strip mode interaktif `/raw … /mission` dengan deskripsi persis
  sumber; manifest 4 file + ukuran + zip + judul bagian asli; alur
  6 langkah lengkap; frasa slot diluruskan; klaim fokusable +
  Enter/Space + `aria-expanded`; fokus terlihat.
- Skill wrapper: heading Sumber + lisensi diisi (path, hash, mode,
  lisensi Milik Maringai, larangan kutip klaim artikel).
- Dossier: catatan audit. `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Contoh klaim kedai kopi fiktif (stok 4,2 kg, Rp18.000/Rp7.400) —
  struktur bukti sama, bukan data pribadi asli; gerbang persetujuan mock
  tidak mengeksekusi apa pun. Template prompt tidak diuji ke aplikasi
  chat lain. Teks demo Bahasa Indonesia, sumber Inggris.
- Seluruh klaim model/benchmark artikel Astra tetap belum terverifikasi
  (sengaja, sesuai source-notes.md).

## Vonis
**1:1 dengan deviasi tercatat.** Verifikasi: ukuran+hash disk cocok,
JS `node --check` OK, validator 0 error, 22 unit test lolos, screenshot
desktop+mobile dilihat manual.
