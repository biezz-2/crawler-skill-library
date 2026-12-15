---
name: hist-blender-3d-engineering-audit
description: Pakai ulang aset histori "Audit dan rencana skill 3D Engineering Video" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Audit dan rencana skill 3D Engineering Video

Status: **selesai** · Path lokal: `~/workspace/blender-3d-engineering-video`

## Kapan dipakai

Audit skill video explainer 3D vertikal 1080x1920/30fps 60-75 detik, cek lingkungan, dan opsi rencana produksi lokal tanpa kredit Higgsfield. Tiga dokumen utama: AUDIT_SKILL.md, ENV_CHECK.md, PLAN_OPTIONS.md, di folder total 164M termasuk job kulkas dan skill sumber.

Contoh penggunaan: Pakai sebagai acuan sebelum membuat video explainer 3D berikutnya dengan jalur lokal.

## Input yang dibutuhkan

- Zip skill 3d-engineering-video

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Ekstrak dan audit zip skill tanpa menjalankan kodenya
2. Cek OmniGate, Higgsfield, dan mesin render yang tersedia
3. Susun opsi topik dan jalur render lokal Eevee
4. Tetapkan gerbang persetujuan sebelum kredit apa pun

## Output

- AUDIT_SKILL.md 13.356 byte
- ENV_CHECK.md 8.688 byte
- PLAN_OPTIONS.md 19.622 byte
- 3d-engineering-video/SKILL.md sumber

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- Jalur asli skill butuh Higgsfield berbayar; adaptasi lokal Eevee menyimpang dari jalur teruji Cycles.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/blender-3d-engineering-video). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-blender-3d-engineering-audit.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.

## Bahan persis kit asli (dari dossier, audit 2026-12-15)

- Kit v1.1.0 (23 Nov 2026): vertikal 1080x1920 30fps 60-75 dtk saja; adegan Blender dari kode (`bpy==5.3.0`, Python 3.13, pillow, numpy).
- Jalur asli: Cycles+OptiX 64spp+denoise di GPU sewaan Higgsfield L40S (71 kredit/jam); suara ElevenLabs v4 (Cillian EN / Marcus ID, ±0,47 kredit/100 karakter); faster-whisper `words.json`; caption cards Baloo 2 / phrases Inter di 67-70% tinggi; encode H.264 BT.709 -14 LUFS; tanpa musik/SFX.
- Estimasi video ±70 dtk: 72-84 kredit GPU + 6-12 suara. Gerbang persetujuan batas kredit ±1,6x estimasi wajib sebelum produksi berbayar.
- Tiga contoh bawaan: septic 66 dtk/48,09 kredit; kolam 68,4 dtk/148,95; CR-V 75,9 dtk/117,34. Harga kredit Nov 2026, belum dicek ulang.
- Pipeline asli: setup/selftest → gerbang kredit → ElevenLabs + words.json → preview still/contact sheet/motion strip/`scene_check.py` → render Cycles L40S → scan frame → encode -14 LUFS → clean master + laporan kredit vs batas + production record.
- Risiko keamanan kode zip: pola `exec(open(...).read())`, pipe-to-shell di box sewaan sekali pakai, URL presigned rahasia sementara untuk upload. Jangan jalankan kode zip tanpa audit; jalur lokal menghilangkan risiko presigned.
- Opsi rencana: A buat ulang contoh kolam renang; B video baru Bahasa Indonesia kulkas (dipilih, lihat entri hist-kulkas-video); C topik dari Maringai.
- Lisensi folder skill GNU GPL v3; hak kit mengikuti pengirimnya, jangan redistribusi kit dari repo ini.
- Deviasi adaptasi: Eevee lokal ≠ Cycles sewaan (material transparansi/bayangan beda). Angka hasil job kulkas milik entri hist-kulkas-video, jangan kutip sebagai fakta slug audit ini.
