# Dossier: Motion Design Studio proof 540p

Sumber dibuka 2026-12-15: `~/workspace/motion-design-studio/` (proof.mp4 di-ffprobe+sha256, contact-sheet.png dilihat, INPUT-YANG-DIBUTUHKAN.md, brand-template.json). Tanpa URL publik.

## Bahan persis
- Skill Motion Design Studio terpasang `~/.claude/skills/motion-design-studio/` venv lokal; renderer skia-python, butuh `libegl1`/`libEGL.so.1`.
- Konfig contoh di frame: brand "Loopkit", headline "Make it. Sell it.", produk Motion Template pack $49.00, tombol Buy now, struk Sale receipt, stempel PAID, end card oranye "Made to move." Kartu hero patung chrome prosedural skill.
- `brand-template.json` (336 byte) contoh lain: brand fuckscales, aksen 7C3AED, seed 23 — BUKAN konfig proof dan bukan brand Maringai.

## Parameter terukur
proof.mp4 2.154.725 byte, H.264 960x540 30fps, 10,000 dtk, AAC 48kHz stereo, SHA-256 awalan `d0da072c6f4bad58`. 5 frame PNG t=1,4/3,5/5,0/6,9/9,2; contact-sheet.png 720x2025, 458.085 byte. Target belum dibuat: wide 1920x1080 + tall 1080x1920, 60fps, 10 dtk.

## Lisensi
Artefak milik Maringai; isi frame contoh bawaan skill pihak ketiga, jangan diterbitkan sebagai brand sendiri. Logo/brand Maringai belum masuk.

## Tidak terverifikasi / deviasi
INPUT-YANG-DIBUTUHKAN.md basi: masih bilang proof menunggu libEGL padahal proof ada. Input wajib belum lengkap: nama brand, logo SVG outline, aksen hex, produk, harga. Demo memakai 5 frame asli diperkecil (aman, tanpa data pribadi) — bukan video.
Status fidelitas: 1:1 dengan deviasi tercatat (frame asli, gerak tidak diputar di demo).

Audit ulang 2026-12-15: frame sumber diekstrak ulang dari proof.mp4 di t=1,4/3,5/5,0/6,9/9,2 identik piksel dengan frames/frame_*.png; audio terukur ffmpeg loudnorm input_i −16,71 LUFS, input_tp −1,17 dBFS (demo sebelumnya menulis −16,2 LUFS, diperbaiki ke −16,7). Demo sebelumnya hanya menampilkan 4 dari 5 frame (6,9 struk PAID hilang) — ditambah.
