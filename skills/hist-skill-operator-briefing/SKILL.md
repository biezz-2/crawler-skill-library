---
name: hist-skill-operator-briefing
description: Pakai ulang aset histori "Skill Operator Briefing" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Operator Briefing

Status: **selesai** · Path lokal: `~/workspace/custom-skills/operator_briefing`

Skill asli yang sudah ada: `~/workspace/custom-skills/operator_briefing/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Skill custom hasil ekstraksi artikel Astra: briefing konteks asli, slot aturan persisten, suara operator langsung, label kebenaran, dan gerbang persetujuan. Isi folder 4 file, 13.348 byte; paket zip yang sama ada di your_files.

Contoh penggunaan: Pakai untuk menyusun briefing/prompt berdiri yang jujur soal bukti.

## Input yang dibutuhkan

- Konteks pengguna dan tugas

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Nyatakan konteks, audiens, dan garis finish
2. Taruh aturan di slot persisten
3. Jawab hasil dulu lalu bukti
4. Tandai klaim verified/likely/guess

## Output

- SKILL.md 5.802 byte
- references/prompt-templates.md
- references/source-notes.md
- Total 4 file / 13.348 byte
- Paket: ~/workspace/your_files/operator-skills-dari-artikel-astra.zip 15.574 byte (isi 3 skill)

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Klaim model/benchmark dari artikel sumber belum terverifikasi; baca source-notes.md sebelum mengutipnya. Persona uncensored artikel sengaja tidak diambil.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/operator_briefing). Lisensi: Milik Maringai / lihat sumber.
