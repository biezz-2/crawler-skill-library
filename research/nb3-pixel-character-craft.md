# Dossier: nb3-pixel-character-craft

Penulis sumber: cayden970207. Sumber: https://github.com/cayden970207/nb3-pixel-character-craft
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/cayden970207/nb3-pixel-character-craft | 2026-12-15 | README V2 terbaca penuh: commit `3a37fe5c6fab144d0a0f09b746d99e3a8a242684`, 8 commit, dibuat 2026-12-13, lisensi GitHub "Other (NOASSERTION)" karena lisensi ganda. |
| Clone `git clone --depth 1` ke `/tmp/wave2/nb3-pixel-character-craft` | 2026-12-15 | Sukses (~23 MB). Berkas LICENSE, struktur `starters/ mannequins/ tools/ viewer/ references/ samples/`, 5 skrip di `tools/` terverifikasi dari daftar berkas. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #5 dari 16; salah satu dari 3 saran mulai penulis pos. |

## Bahan persis penulis

Agent Skill Nano Banana 3 V2 (`v2.0.0`) untuk sprite karakter pixel 2D siap game, 3 perspektif
kamera: isometrik 8 arah (`iso8`), top-down 4 arah (`topdown4`), side-scroller chibi 2 arah
(`side2`/`side_chibi_64`, baru di V2).

- `starters/`: 12 Style Starter (4 arketipe × 3 gaya + 2 bonus xianxia 64×64), PNG transparan 1:1,
  kartu NB3 512×512 latar `#FF00FF`, prompt restyle siap salin, `STARTER_CATALOG.json`.
- `mannequins/`: 28 sheet manekin prosedural 2-bone IK (1.184 frame): iso8+topdown4 V5.2
  8-frame idle/walk/run + side2 4-frame idle/walk/run/jump; 72 kartu single-shot 4:3 `2×4` dan
  kartu 16:9 `1×4`. Gait analitik kurva Contact/Down/Passing/Up Richard Williams, heel-strike/
  toe-off, bob 2px, ayunan lengan siku menekuk, kode 4-tone kaki kiri/kanan.
- `mannequins/actions/`: 14 kerangka aksi NPC harian (tidur, minum teh, ngobrol, berdebat, bungkuk,
  tepuk tangan, melambai, dsb.), `studio_64`, loop 4 frame, aturan `propScope` (furnitur tidak
  dibakar ke sprite).
- `tools/`: 5 CLI Python zero-setup (`uv run --with pillow --with numpy`):
  `build_mannequin_library.py`, `build_side2_mannequins.py`, `extract_nb3_strip.py`
  (native-pitch `--auto-pitch`), `stabilize_strip.py` (QC gait), `assemble_sheet.py` (auto-mirror).
- `SKILL.md` + `references/`: runbook agen (onboarding 4 pertanyaan, Pilot Gate, Mode A API +
  Mode B relay web zero-API), `prompt-templates.md`, `engine-import-guide.md`
  (Godot 4/Unity/Phaser 3/RPG Maker, pivot `foot_y`).
- `viewer/index.html`: viewer lokal zoom integer, penyalin prompt starter, inspektur kompas 8 arah,
  showcase side2, sandbox topdown4 WASD yang bisa dimainkan.
- Instalasi: clone ke folder skill Antigravity (`~/.gemini/config/skills/`) atau project-local
  `./.agents/skills/` untuk Claude Code/Cursor/Codex.

## Parameter terukur

| Arketipe | Sel | Tinggi karakter | Proporsi | Kartu NB3 |
|---|---|---|---|---|
| chibi_32 | 32×32 | 22–28px | ~1,8 kepala | 4:3 2×4 104×78 |
| cozy_48 | 48×48 | 33–39px | ~2,2 kepala | 4:3 2×4 140×105 |
| studio_64 | 64×64 | 54–59px | ~2,7 kepala | 4:3 2×4 180×135 |
| heroic_128 | 128×128 | 85–91px | ~3,7 kepala | 16:9 1×4 h0+h1 256×144 |
| side_chibi_64 | 64×64 | 54–58px | ~1,8 kepala | 16:9 1×4 192×108 |

- Arah iso8: S, SE, E, NE, N digenerate (gold); NW←NE, W←E, SW←SE cermin otomatis (mint),
  hemat 37,5% panggilan. topdown4: S/E/N digenerate, W←E. side2: R digenerate, L←R.
- Anggaran panggilan NB3 (klaim penulis): pilot 1 arah 2, topdown4 lengkap 3, iso8 lengkap 5,
  side2 lengkap 1 (+1 ref), aksi NPC 1–2.
- side2: wajah 3/4 24°, badan profil 72°, sepatu terkunci y=58–59, bounce simetris 1px,
  180 ms/frame, outline hitam 1px `#000000`.
- Extractor `--auto-pitch`: autokorelasi gradien mendeteksi ukuran blok pixel virtual
  (contoh 6,99×/7,15×/8,39×), clamp per slot, keying lubang magenta, despill outline.

## Lisensi

Lisensi ganda di berkas LICENSE (terbaca dari clone): Part 1 aset seni/manikin
(`mannequins/`, `samples/`) CC0 1.0; Part 2 kode/tools/viewer/dokumentasi MIT
(© 2026 kontributor nb3-pixel-character-craft). README menyebut `starters/` juga CC0-1.0,
tetapi teks LICENSE Part 1 tidak mencantumkan `starters/` secara eksplisit — selisih dicatat
apa adanya; demo ini tidak menyalin aset starter/manikin apa pun.

## Tidak terverifikasi (klaim penulis)

- "100% clean-room original", zero clipping, leak 0,00%, head-boil <1%, tinggi 56–59px konsisten:
  pengukuran penulis, tanpa audit independen.
- Biaya/akses Nano Banana 3 tidak dijelaskan repo (Mode A API agen / Mode B relay web).
- Jumlah bintang/fork berubah; tidak dicatat sebagai fakta tetap.

## Deviasi dari 1:1 + alasan

- Demo menggambar karakter prosedural canvas sendiri (bukan starter/manikin CC0 repo dan bukan
  hasil restyle NB3), agar satu berkas offline tanpa aset biner dan tanpa panggilan model berbayar.
- Yang dipertahankan persis: kompas 8 arah gold/mint + aturan cermin, 5 arketipe dengan sel/
  tinggi/proporsi, strip 8 frame Contact-Down-Passing-Up, kartu `#FF00FF`, anggaran panggilan,
  alur 3 langkah. Gait demo pendekatan (bob + scissor), bukan mesin IK V5.2 repo.
- Viewer WASD sandbox dan extractor/assembler tidak direkreasi; dijelaskan di SKILL.md.

## Status fidelitas

**1:1 dengan deviasi tercatat** — parameter, alur, dan angka mengikuti README + clone yang dibuka;
visual karakter adalah gambar prosedural kami, bukan perbandingan pixel terhadap aset repo.

## Audit 1:1 (2026-12-15)
Bug lama: arah NE ditandai cermin (mint) padahal kanonik gold — diperbaiki.
Arah cermin kini flip sejati kanoniknya; proporsi kepala per arketipe
(1,8/2,2/2,7/3,7) benar-benar digambar, bukan hanya label. Detail:
`docs/audit-1-1/nb3-pixel-character-craft.md`.
