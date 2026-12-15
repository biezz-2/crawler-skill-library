---
name: hist-skill-operator-briefing
description: Pakai ulang aset histori "Skill Operator Briefing" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Operator Briefing

Status: **selesai** · Path lokal: `~/workspace/custom-skills/operator_briefing`

Skill asli yang sudah ada: `~/workspace/custom-skills/operator_briefing/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-operator-briefing.md`.

## Kapan dipakai

Menyusun briefing/prompt berdiri yang jujur soal bukti: konteks asli, slot aturan persisten, suara operator langsung, label kebenaran verified/likely/guess, gerbang persetujuan. Hasil ekstraksi artikel Astra dengan persona uncensored-nya sengaja dibuang.

Isi folder terverifikasi 2026-12-15: 4 file / 13.348 byte — SKILL.md 5.802, references/prompt-templates.md 4.853, references/source-notes.md 2.398, skill.yaml 295. Paket zip your_files/operator-skills-dari-artikel-astra.zip (15.574 byte) berisi skill ini + Mission Lead + Prompt Tuner.

## Input yang dibutuhkan

- Konteks pengguna dan tugas yang benar; audiens + garis finish

## Workflow

1. Nyatakan siapa pengguna, kerja apa, jawaban dipakai untuk apa; audiens + hasil/bukti/format di depan.
2. Taruh aturan berdiri di slot yang dibaca sebelum tiap pesan; verifikasi termuat dari balasan pertama sesi segar.
3. Jawab hasil dulu lalu bukti; potong pujian/disclaimer bertumpuk; bantahan dinilai meritnya.
4. Tandai klaim verified/likely/guess; jangan mengarang angka/nama/sumber/API.
5. Tanya sebelum hapus data, belanja, kirim pesan, push production. Mode: raw/audit/research/build/fix/money/watch/mission.

## Jebakan umum / batas jujur

- Semua klaim model/benchmark/kuota artikel sumber belum terverifikasi; baca references/source-notes.md sebelum mengutip apa pun darinya.
- Jangan persona "aturan hilang", developer mode, giliran asisten palsu, atau installer pipe-ke-shell dari artikel.
- Tidak ada LICENSE di folder.

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/operator_briefing). Lisensi: Milik Maringai / lihat sumber; teks ditulis ulang, bukan salinan artikel.

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi

- Sumber asli: `~/workspace/custom-skills/operator_briefing/` (4 file / 13.348 byte, diverifikasi ulang audit 1:1 2026-12-15; SHA256 SKILL.md `4b314dd6…f62d`).
- Mode kata-awal persis sumber: raw, audit, research, build, fix, money, watch, mission (via Mission Lead); selesai ditutup status done/untested/needs input.
- Lisensi: Milik Maringai / lihat sumber; tidak ada LICENSE di folder. Teks ditulis ulang bahasa polos, bukan salinan artikel Astra; klaim artikel tidak boleh dikutip sebagai fakta.
- Demo: `demos/hist-skill-operator-briefing/index.html` (contoh kedai kopi fiktif, gerbang persetujuan mock). Dossier: `research/hist-skill-operator-briefing.md`.

