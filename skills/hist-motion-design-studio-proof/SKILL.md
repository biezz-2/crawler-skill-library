---
name: hist-motion-design-studio-proof
description: Pakai ulang aset histori "Motion Design Studio: proof render 540p" dari workspace Maringai — kapan dipakai, di mana berkasnya, dan batas jujurnya.
---

# Motion Design Studio: proof render 540p

Status: **proof** · Path lokal: `~/workspace/motion-design-studio`

Skill asli yang sudah ada: `~/workspace/custom-skills/motion_design_studio/SKILL.md` — baca berkas itu sebagai sumber utama; berkas ini adalah penunjuk + ringkasan pakai ulang.

## Kapan dipakai

Bukti render skill Motion Design Studio asli berjalan lokal: proof.mp4 960x540 30fps 10,000 detik, 2.154.725 byte, plus 5 frame PNG dan contact sheet. Render wide dan vertikal 60fps untuk brand Maringai belum dibuat karena input brand belum lengkap.

Contoh penggunaan: Pakai proof ini sebagai bukti pipeline jalan sebelum mengisi input brand untuk wide+tall 60fps.

## Input yang dibutuhkan

- Brand, logo SVG, warna aksen, produk, harga (belum lengkap)

## Workflow (yang dulu dipakai / cara pakai ulang)

1. Pasang skill ke ~/.claude/skills dengan venv lokal
2. Pasang libegl1 agar skia-python bisa diimpor
3. Render proof 540p/30fps
4. Ekstrak frame dan contact sheet untuk QA

## Output

- proof.mp4 2.154.725 byte, 960x540, 30fps, 10,000 dtk
- frames/ 5 PNG (41K-246K)
- contact-sheet.png 458.085 byte
- INPUT-YANG-DIBUTUHKAN.md 1.4K
- brand-template.json 336 byte (contoh bawaan, bukan brand Maringai)
- Total 9 file / 3,2M

## QA/verifikasi

- Pastikan berkas di path lokal di atas masih ada sebelum mengklaim aset ini bisa dipakai.
- Video besar tidak disalin ke repo library; hanya metadata + cover SVG. Ambil berkas asli dari path lokal.
- Jangan salin nama kontak/nomor WhatsApp asli dari aset mana pun ke laporan, commit, atau data demo.

## Jebakan umum / batas jujur

- INPUT-YANG-DIBUTUHKAN.md masih menyebut proof menunggu libEGL, padahal proof.mp4 sudah ada; dokumen itu basi di bagian tersebut.
- brand-template.json berisi contoh bawaan skill, bukan data brand Maringai.

## Sumber + lisensi

Aset histori milik Maringai dari sesi kerja sebelumnya (~/workspace/motion-design-studio). Lisensi: Milik Maringai / lihat sumber.

## Deep dive 2026-12-15

Bahan persis, parameter terukur, lisensi, dan deviasi: `research/hist-motion-design-studio-proof.md` di repo crawler-skill-library. Baca dossier itu sebelum memakai ulang; angka di berkas ini ringkasan katalog.
