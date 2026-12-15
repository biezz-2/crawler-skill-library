# Dossier: nano-banana-live2d-rig

Penulis sumber: fanhhh1103. Sumber: https://github.com/fanhhh1103/nano-banana-3-live2d-rig
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/fanhhh1103/nano-banana-3-live2d-rig | 2026-12-15 | README terbaca penuh: commit `19dd886531e0742f825229fb872583c491be86d1`, 1 commit, dibuat 2026-12-09, lisensi MIT. Root: `assets/parts/ docs/ scripts/ viewer/ index.html LICENSE`. |
| Clone `git clone --depth 1` ke `/tmp/wave2` | 2026-12-15 | Clone selesai sekali (~9,6 MB) tetapi direktori bersama dibersihkan pekerja lain sebelum berkas sempat dibaca; struktur dari README. |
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

## Deviasi dari 1:1 + alasan

- Demo 25 lapis SVG prosedural + spring sederhana, bukan mesh WebGL2/stencil/deformasi repo;
  kedip, gaze, putar kepala, layer split, ekspresi, dan motion ditiru perilakunya.
- Karakter generik gadis ekor paus gambar sendiri, bukan maskot DeepSeek dan bukan PNG repo.
- Ekstraktor Python dan compose_audio tidak direkreasi; dijelaskan di SKILL.md.
- Alasan: satu berkas offline, tanpa aset berhak pihak ketiga, tanpa akun Flow.

## Status fidelitas

**1:1 dengan deviasi tercatat** — hitungan bagian/ekspresi/motion, kontrol, dan alur mengikuti
README yang dibuka; rendering demo adalah rekonstruksi SVG, bukan viewer WebGL2 asli.
