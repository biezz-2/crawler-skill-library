---
name: nb3-pixel-character-craft
description: Buat sprite karakter pixel-art siap game (isometrik 8 arah, top-down 4 arah, atau side-scroller chibi 2 arah; idle/walk/run/jump) dengan alur Style Starter → restyle Nano Banana 3 → stamp manekin 2-bone IK CC0 → ekstrak native-pitch → rakit sheet auto-mirror untuk Godot 4/Unity/Phaser 3/RPG Maker. Ringkasan kata sendiri dari repo cayden970207/nb3-pixel-character-craft V2; dossier research/nb3-pixel-character-craft.md.
---

# NB3 Pixel Character Craft

Jangan menggambar sprite dari nol dan jangan meng-upscale satu kerangka ke semua ukuran.
Pilih starter yang proporsinya sudah benar, restyle gayanya di Nano Banana 3 (NB3), lalu
kunci geraknya ke manekin IK prosedural CC0 supaya 8 arah dan walk cycle-nya konsisten.

Sumber: https://github.com/cayden970207/nb3-pixel-character-craft (V2 v2.0.0, aset CC0 1.0,
kode/dokumen MIT). Instal sebagai Agent Skill: clone ke `~/.gemini/config/skills/` (Antigravity)
atau `./.agents/skills/` (Claude Code/Cursor/Codex).

## Kapan dipakai

Karakter 2D game indie: RPG top-down, isometrik, atau platformer chibi, butuh sheet
idle/walk/run (+jump di side2) yang rapi di 32/48/64/128px. Bukan untuk sprite satu pose
ilustrasi, dan bukan pengganti pixel artist untuk aset hero yang sangat khas.

## Input yang dibutuhkan

- Perspektif: `iso8`, `topdown4`, atau `side2`; arketipe: `chibi_32`, `cozy_48`,
  `studio_64` (default aman), `heroic_128`, `side_chibi_64`.
- Deskripsi/foto karakter + gaya starter terdekat (jp_urban / xianxia / western fantasy).
- Akses NB3: Mode A tool gambar/API agen, atau Mode B relay web Gemini/Flow/AI Studio
  (agen menyiapkan prompt + path, kamu unduh hasil ke `raw/`).
- Python + `uv` (tools jalan `uv run --with pillow --with numpy`, tanpa setup lain).

## Alur kerja

1. **Onboarding + Pilot Gate.** Jawab 4 pertanyaan skill (perspektif, arketipe, gaya, engine
   tujuan). Selalu pilot 1 arah dulu (2 panggilan: restyle ref + 1 kartu arah) dan periksa
   sebelum membakar panggilan arah lain.
2. **Restyle starter.** Ambil kartu 512×512 `#FF00FF` dari `starters/<arch>/`, minta NB3
   mengganti rambut/baju/palet jadi karaktermu sambil mempertahankan kualitas pixel, tinggi
   karakter (studio_64: 54–59px), dan outline. Hasil ini `ref1`, acuan gaya semua arah.
3. **Stamp ke manekin.** Untuk tiap arah kanonik, generate kartu 4:3 `2×4` (8 frame sekali
   tembak; heroic_128 dan side2 memakai 16:9 `1×4`) memakai kartu manekin `ref2` arah itu.
   Arah kanonik saja: iso8 = S/SE/E/NE/N, topdown4 = S/E/N, side2 = R.
4. **Ekstrak native-pitch.** `tools/extract_nb3_strip.py --input raw/<arah>_2x4.jpg
   --archetype studio_64 --output strips/<arah>.png` — `--auto-pitch` mendeteksi ukuran blok
   pixel virtual, clamp per slot anti-bleed tetangga, keying magenta, despill outline.
5. **Rakit + auto-mirror + QC.** `tools/assemble_sheet.py --perspective iso8 --archetype
   studio_64 --input-dir strips --prefix hero --output out/hero_walk.png --emit-meta`.
   Arah cermin dibuat otomatis (NW←NE, W←E, SW←SE). Baca laporan QC gait: foot planting,
   rentang bob, neck shear. Bila kepala bergetar 1px, ulangi dengan stabilizer/`--lock-head`.
6. **Periksa di viewer + impor engine.** `python3 -m http.server 8899`, buka `viewer/`
   (kompas 8 arah, zoom integer, sandbox WASD topdown4). Impor mengikuti
   `references/engine-import-guide.md` — pivot `foot_y` dan FPS tiap engine beda
   (side2: 180 ms/frame).

## Anggaran panggilan (klaim penulis)

Pilot 2 · topdown4 lengkap 3 · iso8 lengkap 5 · side2 lengkap 1 (+1 ref) · aksi NPC 1–2.
Mode B zero-API memindahkan biaya ke kuota web-mu sendiri; tetap hitung sebelum generate.

## Output

Sheet PNG transparan per aksi (idle/walk/run/jump) + metadata, strip per arah, dan GIF
pratinjau. Aset manikin/starter CC0 boleh dipakai komersial; hasil restyle tunduk syarat
layanan model gambar yang kamu pakai.

## Jebakan umum

- Menggenerate semua 8 arah: buang 37,5% panggilan, arah cermin justru lebih konsisten.
- Arketipe salah skala: heroic_128 dari kerangka chibi akan blur; tiap tier proporsinya sendiri.
- Leak magenta di rambut terang/keriting lebar: cek QC, clamp slot, jangan terima diam-diam.
- Furnitur ikut terbakar ke sprite aksi NPC: patuhi `propScope`, sprite harus bisa Y-sort
  di belakang meja/kursi.
- Angka leak 0,00% / head-boil <1% adalah klaim penulis; verifikasi sheet-mu sendiri di viewer.
- LICENSE Part 1 menyebut `mannequins/`+`samples/` CC0; README juga menyebut `starters/` CC0 —
  untuk pemakaian komersial starter, cek teks LICENSE versi yang kamu clone.

Fidelitas entri ini: 1:1 dengan deviasi tercatat (demo karakter prosedural, bukan aset repo).
