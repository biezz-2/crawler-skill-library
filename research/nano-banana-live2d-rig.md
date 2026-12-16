# Dossier: nano-banana-live2d-rig

Penulis sumber: fanhhh1103. Sumber: https://github.com/fanhhh1103/nano-banana-3-live2d-rig
Tanggal riset: 2026-12-15, dibangun ulang 2026-12-16. Status fidelitas usulan:
**1:1 dengan deviasi tercatat** (bukan terverifikasi penuh — viewer asli tidak dijalankan
di sini, perbandingan dari README + kode viewer + manifest + docs/breakdown.png).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/fanhhh1103/nano-banana-3-live2d-rig | 2026-12-15 | README terbaca penuh: commit `19dd886531e0742f825229fb872583c491be86d1`, 1 commit, dibuat 2026-12-09, lisensi MIT. Root: `assets/parts/ docs/ scripts/ viewer/ index.html LICENSE`. |
| Clone `git clone --depth 1` ke `/tmp/wave2` | 2026-12-15 | Clone selesai sekali (~9,6 MB) tetapi direktori bersama dibersihkan pekerja lain sebelum berkas sempat dibaca; struktur dari README. |
| Clone ulang ke `work/nb-live2d-src` | 2026-12-16 | Commit kini `8be08702c361b7017b1e76fe788971b71cf9923b` (2026-12-15, lebih baru dari `19dd886` dossier awal). Dibaca teksnya: README, `viewer/index.html` (124 baris), `viewer/style.css` (444), `viewer/rig.js` (1096), `viewer/engine.js` (496, grep struktur), `assets/parts/rig_manifest.json` (25 layer, kanvas 1752×2336, grid + explodeZ per bagian), `docs/breakdown.png`, LICENSE MIT (Copyright Evan @evanpunk2077). Kode/aset repo tidak dijalankan dan tidak disalin; demo ditulis ulang sendiri. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #7 dari 16: gambar → 25 bagian RGBA → rig Live2D. |

## Bahan persis penulis

Viewer rig gaya Live2D WebGL2 zero-dependency + pipeline ekstraksi 25 bagian RGBA, dibuat
dengan Nano Banana 3 (Google Flow 2K) + Antigravity, karakter contoh maskot paus DeepSeek.

25 bagian pixel-locked persis README: ekor paus, rambut belakang bergelombang, gaun maid +
badan, telinga sirip paus kiri/kanan, hiasan kepala maid + pita, wajah dasar kulit bersih,
per mata: sklera/iris/kulit kelopak/bulu mata atas/mata tertutup, alis melengkung organik,
4 keadaan mulut (`closed`/`open`/`pout`/`surprised`), poni depan, ahoge memantul.

Mesin viewer (`viewer/engine.js`, ~500 baris, nol library):
- Mesh segitiga deformable WebGL2 murni; stencil buffer hardware untuk clip pupil di sklera.
- Putar wajah silinder 2.5D dengan paralaks kedalaman mata/alis/mulut terkunci tengkorak.
- Rig alis 3 parameter (tinggi, tilt terbatas, lengkung kuadratik, kopling kedip).
- Fisika spring-damper orde-2 (`Spring1D`): poni, side lock, rambut belakang, ahoge,
  telinga sirip, ekor paus dua sirip, bounce dada/lompat.
- Wireframe mengikuti siluet alpha (`Show Mesh`); exploded view 2.5D (`Layer Split`).

7 ekspresi: Normal, Pout, Blush, Wink, Surprised, Sleepy, Thinking (487s) (easter egg).
6 motion: Nod, Head Tilt, Talk, Ocean Breeze, Bounce, Tail Wag.
Kontrol: drag kiri gaze + rotasi kepala, klik hop, drag kanan/scroll pan & zoom,
hotkey R reset, M mesh, E layer split.

Alur 3 langkah:
1. Master potret 2K hadap depan di latar green-screen `#00FF00` (Google Flow, NB3).
2. Belah in-place di editor Flow pada gambar yang sama: `body`, `back_hair`, `whale_tail`,
   `front_hair`, `headdress_ears`, `head_clean`; turunan `closed_eyes`, `open_mouth`,
   `blank_skin`; daerah tersembunyi (dahi di bawah poni, bahu di belakang rambut, pangkal
   ekor) di-inpaint otomatis tetap pixel-locked.
3. `scripts/build_rig_assets.py` (PIL+NumPy) mengekstrak 25 PNG tight-crop despilled
   RGB-edge-bled + `assets/parts/rig_manifest.json`; digerakkan `viewer/engine.js`+`rig.js`.
   Ada juga `scripts/compose_audio.py` (soundtrack + SFX prosedural).
Jalan: server statis root repo (`python3 -m http.server 8000`), buka `viewer/index.html`.

## Parameter terukur

- 25 bagian, 7 ekspresi, 6 motion, master 2K, green-screen `#00FF00`, engine ~500 baris.
- Daftar 25 bagian demo menamai ulang rincian README menjadi 25 id eksplisit. Sejak
  perbaikan audit 2026-12-15: mata tertutup per mata terpisah (`closed_eye_l/r`) sesuai
  README; hiasan kepala + pita satu lapis dan poni + side lock satu lapis `front_hair`
  agar total tetap 25 — pemetaan dinyatakan di halaman demo.

## Lisensi

MIT (berkas LICENSE + README: bebas belajar, remix, adaptasi untuk karakter sendiri).
Perhatian: karakter contoh adalah maskot DeepSeek; lisensi MIT repo tidak memberi hak atas
karakter/merek DeepSeek. Demo menggambar karakter prosedural sendiri dan tidak menyalin
aset `assets/parts/` repo.

## Tidak terverifikasi (klaim penulis)

- "Google Flow 2K, 0 credits": klaim penulis; kuota Flow berubah per akun/waktu.
- Kualitas inpaint pixel-locked dan fisika spring: tidak diuji dengan aset asli.
- Bukan format Live2D resmi (`.moc3`); kompatibilitas VTube Studio tidak diklaim README.

## Vonis demo lama (sebelum 2026-12-16)

AI slop prosedural: karakter chibi SVG datar (kepala raksasa, ekor dua sirip di bawah
badan) padahal aslinya full-body maid dengan ekor paus melengkung di sisi kanan;
bukan WebGL2/mesh/stencil sama sekali; UI viewer asli (toolbar pill, panel parameter
17 slider, daftar layer berthumbnail, thought bubble, banner split, 4 tema BG) hilang,
diganti halaman artikel + panel tombol. Hitungan 25/7/6 saja yang benar.

## Demo baru (2026-12-16)

`demos/nano-banana-live2d-rig/index.html` satu berkas offline, stack sama dengan asli:
WebGL2 zero-dependency tulisan sendiri, mesh segitiga deformable per bagian dengan
grid cols×rows + explodeZ persis manifest, stencil buffer hardware untuk clip iris
di sklera, wireframe mengikuti siluet alpha (`Show Mesh`), exploded isometric
(`Layer Split` + banner), spring-damper orde-2 (poni, side lock, rambut belakang
2 tahap, ahoge, telinga sirip, ekor 2 tahap, dada/hop), putar wajah silinder 2.5D
dengan paralaks kedalaman, alis 3 parameter + kopling kedip, blush shader di
face_base, kedip asimetris 0,165 dtk, idle drift, napas.
UI 1:1 viewer asli: brand card + FPS, 8 pill toolbar (Drag Gaze/Auto Blink/
Breathing/Physics/Show Mesh/Layer Split/BG 4 tema Deep Sea-Dark-Studio-Chroma/
Reset View), panel kiri 7 ekspresi (termasuk tag ツン/照れ/487s + thought bubble
Thinking) dan 6 motion, panel kanan 17 slider parameter (rentang/default sama)
+ daftar layer teratas-dulu berthumbnail checkbox (sub-bagian mata/mulut
disembunyikan seperti `hideInList` manifest), hint kontrol. Preset ekspresi,
durasi motion, konstanta spring, dan perilaku kontrol (drag kiri gaze+kepala,
klik hop, drag kanan pan, roda zoom 0,55–2,8, R/M/E) mengikuti rig.js yang dibaca.
Karakter 25 bagian dilukis sendiri di canvas (gradasi, strand rambut, frill,
shading) dengan komposisi full-body seperti breakdown asli: rambut panjang
bergelombang, gaun maid navy + celemek, ekor paus melengkung kanan, telinga
sirip, headdress frill + pita, ahoge. Diverifikasi screenshot headless Chromium
(SwiftShader): default, full-body, Wink, Layer Split + Show Mesh; `example.mp4`
45 frame freeze deterministik (gaze sweep + Tail Wag + Wink).

## Deviasi dari 1:1 + alasan

- Karakter lukisan canvas sendiri, bukan PNG hasil Nano Banana 3 repo dan bukan
  maskot DeepSeek (hak karakter bukan MIT repo). Detail lukisan lebih sederhana
  dari ilustrasi AI 2K asli; proporsi/komposisi mengikuti breakdown.
- Engine/rig ditulis ulang sendiri dari perilaku yang dibaca, bukan salinan
  `engine.js`/`rig.js`; hasil visual setara fungsi, bukan identik piksel.
- Judul brand tanpa nama DeepSeek + baris kredit rekreasi di hint box.
- Kamera default digeser (zoom 1,60, panX −0,30; asli 1,72/−0,05/−0,60) agar
  karakter di tengah panggung terlihat pada 1200×800 (panel kanan overlay).
- Panel kanan disembunyikan <900px (asli tidak responsif).
- Tanpa mipmap tekstur (LINEAR) agar ringan; ekstraktor Python, compose_audio,
  dan alur Google Flow tidak direkreasi, dijelaskan di SKILL.md.
- Alasan: satu berkas offline, tanpa aset berhak pihak ketiga, tanpa akun Flow.

## Status fidelitas

**1:1 dengan deviasi tercatat** (usulan, katalog belum diubah) — UI, parameter,
preset, grid/explodeZ, dan stack WebGL2 mengikuti viewer + manifest yang dibaca
2026-12-16; karakter dan kode adalah rekonstruksi sendiri, bukan aset/kode repo,
dan viewer asli tidak dijalankan untuk perbandingan piksel langsung.
