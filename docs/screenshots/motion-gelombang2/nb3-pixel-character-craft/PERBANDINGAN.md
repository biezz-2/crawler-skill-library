# Perbandingan 1:1 — nb3-pixel-character-craft (motion gelombang 2)

Tanggal: 2026-12-16. Sumber: https://github.com/cayden970207/nb3-pixel-character-craft
Clone segar `--depth 1` commit `3a37fe5c6fab144d0a0f09b746d99e3a8a242684` (2026-12-15, ~23 MB),
sama dengan dossier `research/nb3-pixel-character-craft.md`. README V2, SKILL.md,
`references/engine-import-guide.md`, `references/prompt-templates.md` (judul template),
`starters/STARTER_CATALOG.json`, dan LICENSE dibaca langsung dari clone.
Catatan keamanan: clone terflag execution-risk oleh runtime, jadi tidak ada kode/git repo
yang dijalankan dan tidak ada berkas repo yang disalin — hanya baca teks pasif.
Demo: `demos/nb3-pixel-character-craft/index.html` (860 baris, satu berkas, offline, tanpa kredit NB3).

## Vonis slop demo lama

Demo lama (18.191 byte) dinilai **slop, dibangun ulang total**:

- Karakter rect vektor berskala, bukan grid pixel native: badan kotak, kepala persegi,
  kaki hilang di bawah robe, lengan tak terlihat, mata/mulut melanggar anggaran wajah repo.
- Hanya iso8; `topdown4` dan `side2` (fitur utama V2) cuma disebut di teks.
- Tidak ada grid starter, kartu ref1, kartu strip 2×4, simulasi ekstrak/keying,
  sheet hasil rakitan, sandbox WASD, tabel arketipe/engine, maupun 14 aksi NPC.
- Yang sudah benar dan dipertahankan: kompas gold/mint + cermin sejati, label arketipe,
  strip Contact-Down-Passing-Up, kartu `#FF00FF`, anggaran panggilan.

## Lisensi (terbaca dari LICENSE clone)

- Part 1: `mannequins/` + `samples/` — CC0 1.0.
- Part 2: `tools/`, `viewer/`, `*.md` — MIT © 2026 kontributor nb3-pixel-character-craft.
- Selisih dicatat apa adanya: README menyatakan `starters/` juga CC0-1.0, teks LICENSE
  Part 1 tidak mencantumkan `starters/` eksplisit. Demo tidak menyalin aset apa pun,
  jadi selisih ini tidak memengaruhi demo; tetap ditampilkan di halaman demo.

## Banding sumber vs demo baru

| Aspek sumber (persis) | Demo baru | Status |
|---|---|---|
| Alur: starter → restyle ref1 → stamp ref2 → ekstrak → rakit → viewer/impor | 6 seksi bernomor mengikuti alur yang sama, state starter/restyle mengalir ke semua seksi | 1:1 alur |
| 12 starter 4 arketipe × 3 gaya (jp_urban/cn_xianxia/west_fantasy) + 2 bonus xianxia studio_64 | Grid 12 starter prosedural klik-untuk-pilih + catatan 2 bonus (cn_xianxia_maple, cn_xianxia_sister) | 1:1 struktur, visual prosedural |
| Kartu starter/ref1 512×512 `#FF00FF`, Template A1, Pilot Gate 2 panggilan, Mode A/B | Kartu ref1 512×512 digambar ulang, prompt A1 siap salin (pola katalog), Pilot Gate + Mode A/B dijelaskan, 5 preset restyle lokal | 1:1 parameter, restyle disimulasikan |
| 3 perspektif: iso8 (5 gold + 3 mint, hemat 37,5%), topdown4 (S/E/N, W←E), side2 (R, L←R, 1 panggilan) | Ketiganya bisa dimainkan; arah mint adalah flip pixel sejati kanoniknya | 1:1 |
| Manekin 2-bone IK, gait Contact/Down/Passing/Up, bob 2px, heel-strike/toe-off | Sprite pixel-map native per sel (32/48/64/128), kaki/lengan 2 segmen bersendi, bob 2px (1px simetris side2), strip frame berlabel | Pendekatan prosedural, bukan mesin IK V5.2 repo |
| Aksi idle/walk/run 8 frame; side2 idle/walk/run/jump 4 frame, 180 ms/frame | Keempatnya beranimasi nyata; FPS walk 9 / run 12 / idle 6 / side2 180 ms sesuai engine guide | 1:1 timing |
| 5 arketipe: sel, tinggi, proporsi, kartu NB3, pitch (22,2×/16,5×/12,8×/10,6×/13,3×) | Tabel persis + proporsi kepala benar-benar digambar per arketipe | 1:1 |
| Anggaran wajah: chibi/cozy mata 1×2 tanpa mulut; studio jewel 2×3 + catchlight tanpa mulut; heroic alis+ekspresi; side2 outline `#000000`, mulut titik, blush; belakang nol mata | Diterapkan di renderer per arketipe/arah | 1:1 aturan |
| Ekstrak `--auto-pitch`, clamp slot, keying magenta, despill; kartu 4:3 2×4 / 16:9 1×4 | Kartu strip sesuai arketipe/perspektif + toggle keying magenta→transparan + perintah CLI persis; angka leak/boil dilabeli klaim penulis | Simulasi visual, bukan extractor asli |
| Rakit auto-mirror + QC gait + `--emit-meta`, urutan baris engine | Sheet digambar ulang urutan baris engine (iso8 S..SW, topdown4 S/E/N/W, side2 R/L), baris mint ditandai, **unduh PNG native transparan berfungsi** | 1:1 bentuk output |
| Viewer: zoom integer, penyalin prompt, kompas, showcase side2, sandbox WASD topdown4 | Sandbox WASD/panah/D-pad sentuh bisa dimainkan (W = cermin E), prompt copier, kompas; zoom integer implisit skala canvas | 1:1 fungsi inti |
| Engine guide: foot_y 27/40/58/110/59, pivot, FPS, Godot/Unity/Phaser/RPG Maker | Tabel + ringkasan persis; garis foot_y digambar di stage | 1:1 |
| 14 aksi NPC, propScope none/handheld, 1–2 panggilan | 14 chip persis dari README + detail propScope per aksi | 1:1 data, tanpa animasi per aksi |
| Anggaran: pilot 2, topdown4 3, iso8 5, side2 1 (+1 ref), NPC 1–2 | Tabel persis, dilabeli klaim penulis | 1:1 |

## Deviasi tercatat

1. Seluruh karakter digambar prosedural (pixel-map + outline siluet 1px), bukan starter/
   manikin CC0 repo dan bukan hasil restyle Nano Banana — satu berkas offline, nol kredit,
   nol aset biner. Kualitas pixel di bawah starter studio repo; ini batas jujurnya.
2. Gait adalah pendekatan 2-segmen + kurva bob/swing, bukan mesin IK analitik V5.2 repo
   (kode 4-tone limb, soft-spine, QC foot-planting numerik tidak direkreasi).
3. Ekstrak/keying disimulasikan visual; `extract_nb3_strip.py`/`assemble_sheet.py` asli
   tidak dijalankan (juga terhalang flag execution-risk clone). Perintah CLI ditampilkan persis.
4. Aksi NPC hanya data + penjelasan propScope, tanpa sprite animasi per aksi.
5. Prompt A1 mengikuti pola `STARTER_CATALOG.json` dengan slot karakter/arketipe dinamis;
   template B0/S1/S2/D tidak ditampilkan verbatim (diringkas di SKILL.md entri).

## Bukti verifikasi [VERIFIED]

- Render headless Chromium (chrome-headless-shell): desktop 1280, mobile 390/360,
  full-page 1280×5600, mode side2+jump+restyle — tanpa error console.
- Overflow-x mobile: audit DOM 360px scrollW=345, 390px scrollW=375, elemen pelanggar 0
  (setelah perbaikan tabel). Screenshot: `demo-desktop-full.png`, `demo-mobile-390.png`,
  `demo-side2-restyle.png`, `demo-screenshot.png` di folder ini.
- Cacat visual ditemukan & diperbaiki sebelum final: rambut belakang menutup badan,
  starter heroic_128 skala 0 (tak terlihat), label starter terpilih tak terbaca,
  strip frame kekecilan, overflow tabel 9px di 360px.
- `demos/nb3-pixel-character-craft/screenshot.png` 1280×900, 146.155 byte.
- `demos/nb3-pixel-character-craft/example.mp4`: ffprobe h264, 960×600, 12 fps,
  60 frame, 5,000 dtk, 337.550 byte (iso8 walk/run/cermin → side2 walk/jump → topdown4
  4 arah). Frame 0,5 dtk & 4,5 dtk diperiksa visual.
- Katalog tidak diedit; tidak commit/push.

## USULAN field katalog (untuk diterapkan parent, katalog TIDAK diedit di tugas ini)

```json
{
  "description_id": "Agent Skill V2 cayden970207: 12 Style Starter direstyle Nano Banana 3 lalu ditempel ke manekin 2-bone IK CC0 (1.184 frame) untuk sprite iso8/topdown4/side2 idle-walk-run-jump, ekstrak native-pitch, rakit auto-mirror siap Godot/Unity/Phaser/RPG Maker. Demo: alur 6 langkah bisa dimainkan — grid starter, kartu ref1 #FF00FF + prompt A1, sprite pixel native 3 perspektif gold/mint, kartu strip 2x4/1x4 + keying, sheet unduh PNG, sandbox WASD.",
  "materials": [
    "12 Style Starter 4x3 + 2 bonus xianxia, kartu 512x512 #FF00FF",
    "28 sheet manekin IK CC0 1.184 frame (iso8/topdown4/side2)",
    "14 kerangka aksi NPC propScope",
    "5 CLI Python tools/ (uv + pillow + numpy)",
    "Viewer kompas 8 arah + sandbox WASD topdown4",
    "Prompt Template A1/B0/S1/S2/D + engine-import-guide foot_y"
  ],
  "outputs": [
    "Sheet PNG transparan idle/walk/run/jump per perspektif",
    "Strip per arah + metadata .meta.json",
    "GIF pratinjau walk cycle",
    "Demo: sheet PNG native bisa diunduh dari halaman"
  ],
  "example_video": "demos/nb3-pixel-character-craft/example.mp4",
  "fidelity": "1:1 dengan deviasi tercatat"
}
```

Fidelitas tetap **1:1 dengan deviasi tercatat** — bukan terverifikasi penuh, karena
visual karakter prosedural kami, bukan perbandingan pixel terhadap aset repo.
