---
name: hist-skill-mission-lead
description: Pakai ulang aset histori "Skill Mission Lead" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Skill Mission Lead

Status: **selesai** · Path lokal: `~/workspace/custom-skills/mission_lead`

Skill asli yang sudah ada: `~/workspace/custom-skills/mission_lead/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang. Dossier deep dive: `research/hist-skill-mission-lead.md`.

## Kapan dipakai

Pekerjaan besar multi-langkah yang butuh artefak final terverifikasi, dijalankan sebagai misi bukan rantai prompt lepas. Dipasangkan dengan Operator Briefing (suara, label kebenaran, gerbang persetujuan).

Isi folder terverifikasi 2026-12-15: 2 file / 3.621 byte — SKILL.md 3.383, skill.yaml 238. Tanpa referensi/script/LICENSE.

## Input yang dibutuhkan

- Tujuan pekerjaan besar; cakupan yang disetujui

## Workflow

1. Definisikan done dalam dua baris + artefak yang dibuka pengguna + cek pembuktinya; asumsi reversibel dinyatakan terbuka; tetapkan deadline/stopping condition untuk kerja otonom panjang.
2. Pecah sub-tugas bernomor urutan dependensi, tiap langkah punya cek; bukti tersulit/terisiko dulu; serialkan edit yang menyentuh repo/mesin/akun/file sama, paralelkan riset independen; perubahan cakupan eksplisit (ditambah/dibuang/di luar).
3. Eksekusi end-to-end dalam cakupan; periksa keadaan aktual saat laporan gagal; progres tanpa mengarang waktu selesai; selesaikan yang tidak terhalang lalu sebut blocker + izin/input yang membukanya.
4. Verifikasi hasil gabungan terhadap kriteria done asli; pisahkan terverifikasi vs belum teruji; tantang asumsi kapasitas/biaya/jadwal/kinerja tak realistis sejak awal.
5. Lapor apa/di mana/cara pakai/yang terbuka + satu baris status DONE / UNTESTED / NEEDS INPUT (skill asli menulisnya kecil: done / untested / needs input) + pilihan langkah berikut yang jelas.

## Jebakan umum / batas jujur

- Persetujuan tetap wajib sebelum hapus data, belanja, kirim pesan, terbit, push production, bahkan di tengah run otonom panjang.
- Sukses satu langkah tidak mewakili seluruh misi; tantang asumsi kapasitas/biaya/jadwal tak realistis sejak awal.

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/custom-skills/mission_lead). Lisensi: Milik Maringai / lihat sumber; tidak ada file LICENSE di folder skill.

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Sumber + lisensi

Sumber utama `~/workspace/custom-skills/mission_lead/SKILL.md`; dossier
`research/hist-skill-mission-lead.md`; demo `demos/hist-skill-mission-lead/index.html`.
Milik Maringai, tanpa file LICENSE.

