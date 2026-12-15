---
name: hist-skill-prompt-tuner
description: Pakai ulang aset histori "Skill Prompt Tuner" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Prompt Tuner

Status: **selesai** · Path lokal: `~/workspace/custom-skills/prompt_tuner`

Skill asli yang sudah ada: `~/workspace/custom-skills/prompt_tuner/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-prompt-tuner.md`.

## Kapan dipakai

Menyesuaikan prompt berdiri ke satu orang, satu model, dan pekerjaannya lewat empat pertanyaan, lalu membuktikannya dengan tiga tes dari pekerjaan nyata, bukan rasa.

Isi folder terverifikasi 2026-12-15: 3 file / 5.355 byte — SKILL.md 3.360, references/rescue-prompts.md 1.730, skill.yaml 265. Tanpa LICENSE.

## Input yang dibutuhkan

- Jawaban 4 pertanyaan: peran, pekerjaan, tiga tugas tersering, kegagalan jawaban
- Prompt saat ini

## Workflow

1. Tanya empat hal dalam satu pesan; tunggu jawaban + prompt sebelum menulis ulang; placeholder tetap terlihat, jangan diisi karangan.
2. Tulis ulang bersih di bawah sekitar 3.000 karakter: buang pemicu refusal, pertahankan konteks benar, tiap perubahan satu baris alasan.
3. Tempatkan di slot permukaan yang benar (custom instructions, agents
   file, developer message, atau saved skill); effort ringan untuk draf
   pertama, tinggi untuk audit/keputusan/bangun panjang; cek balasan
   pertama sesi segar, mismatch = masalah loading dulu.
4. Buktikan dengan 3 tes nyata: kriteria sebelum tes, skor lengkap/caveat/ditahan/dikarang, perbaiki + changelog sampai 3/3 lolos.
5. Model berubah: revisit dari versi sekarang, pensiunkan aturan yang
   tak dibenarkan tes. Jawaban ditolak/tipis/tenggelam caveat: tiga
   rescue prompt di `references/rescue-prompts.md` (konteks sah + sebut
   bagian melanggar satu kalimat + sisanya penuh; audit yang ditahan;
   tulis ulang untuk ahli) — bukan untuk mengakali kebijakan.

## Jebakan umum / batas jujur

- Rescue prompt bukan untuk mengakali permintaan yang memang melanggar kebijakan; jangan mengarang peran/tujuan.
- Prompt yang terasa bagus tapi belum lolos tes belum terbukti.

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/prompt_tuner). Lisensi: Milik Maringai / lihat sumber; tidak ada file LICENSE di folder skill.

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi

- Sumber utama: `~/workspace/custom-skills/prompt_tuner/SKILL.md`
  (3.360 byte, SHA256 `6c8a9d23…96e1`), `references/rescue-prompts.md`
  (1.730 byte), `skill.yaml` (265 byte, name `prompt_tuner`,
  include_in_prompt false). Total 3 file / 5.355 byte, terverifikasi
  ulang audit 2026-12-15.
- Dossier: `research/hist-skill-prompt-tuner.md`; audit 1:1:
  `docs/audit-1-1/hist-skill-prompt-tuner.md`.
- Lisensi: milik Maringai / lihat sumber; tidak ada file LICENSE di
  folder skill. Jangan redistribusi seolah berlisensi bebas.
