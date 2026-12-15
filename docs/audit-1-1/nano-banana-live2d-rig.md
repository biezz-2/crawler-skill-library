# Audit 1:1 — nano-banana-live2d-rig

Tanggal: 2026-12-15 WIB. Tidak mengubah `catalog.json`, tidak commit.
Tidak menyalin aset `assets/parts/` repo sumber (karakter maskot
DeepSeek bukan hak MIT repo); tidak beli/daftar/gated (Google Flow
tidak dibuka).

## Batasan eksekusi (penting)

Exec pertama di repo ini kena execution-risk check sistem: dilarang
menjalankan/mengedit/menyalin isi repo sampai ada persetujuan eksplisit
pengguna setelah risikonya dijelaskan. Audit ini **baca teks + sumber
web sah + screenshot hasil yang sudah ada**. Screenshot sumber/hasil
baru di `docs/screenshots/audit-1-1/`, menjalankan demo/viewer asli,
dan upgrade visual **belum dilakukan** menunggu persetujuan itu.

## Bukti yang benar-benar dibuka

- Dossier `research/nano-banana-live2d-rig.md`, skill
  `skills/nano-banana-live2d-rig/SKILL.md`, demo
  `demos/nano-banana-live2d-rig/index.html` (teks penuh), screenshot
  hasil lama `demos/nano-banana-live2d-rig/screenshot.png`
  (105.973 byte, sha256
  `667e0f865a13c1351135c487477e29986e3ee44ee2dd86f287226de1f10a9d80`).
- Sumber sah 2026-12-15:
  https://github.com/fanhhh1103/nano-banana-3-live2d-rig — commit
  `19dd886531e0742f825229fb872583c491be86d1` (sama dengan dossier),
  1 commit, dibuat 2026-12-09, MIT, root `assets/parts/ docs/
  scripts/ viewer/ index.html LICENSE README.md`. README penuh:
  25 bagian RGBA pixel-locked, engine WebGL2 ~500 baris
  zero-dependency (mesh segitiga deformable, stencil sklera, putar
  wajah silinder 2.5D, alis 3 parameter, spring-damper orde-2,
  Show Mesh mengikuti siluet alpha, Layer Split), 7 ekspresi
  (Normal/Pout/Blush/Wink/Surprised/Sleepy/Thinking (487s)),
  6 motion (Nod/Head Tilt/Talk/Ocean Breeze/Bounce/Tail Wag),
  alur 3 langkah master 2K `#00FF00` -> belah in-place -> ekstrak
  `scripts/build_rig_assets.py` (PIL+NumPy) + `rig_manifest.json`,
  kontrol drag kiri gaze+rotasi, klik hop, drag kanan/scroll
  pan-zoom, hotkey R/M/E, jalan via server statis
  `python3 -m http.server 8000` ke `viewer/index.html`,
  `scripts/compose_audio.py` opsional, gambar breakdown
  `docs/breakdown.png` di README (tidak diunduh/disalin di audit ini).

## Cocok [VERIFIED]

- Hitungan dan nama: 25 bagian, 7 ekspresi persis termasuk easter
  egg Thinking (487s), 6 motion persis, hotkey R/M/E, alur 3 langkah
  dan nama lapisan belah (`body`, `back_hair`, `whale_tail`,
  `front_hair`, `headdress_ears`, `head_clean`, turunan
  `closed_eyes`/`open_mouth`/`blank_skin`), green-screen `#00FF00`,
  peringatan bukan `.moc3`/VTube Studio dan hak karakter DeepSeek.
- Demo 25 lapis SVG prosedural sendiri dengan daftar bagian
  belakang->depan yang bisa disembunyi/tampil, kedip, gaze, spring
  rambut/ekor, layer split slider, mesh toggle, reset — perilaku
  inti ditiru tanpa aset repo.

## Perbedaan / cacat visual

1. **Karakter terpotong di screenshot layak-pajang.** Frame pertama
   hanya menampilkan kepala + bahu; gaun/badan dan ekor paus dua
   sirip (bagian khas #1) di bawah lipatan viewport. Hiasan kepala
   terbaca sebagai tiga gumpalan putih, telinga sirip sangat besar.
   Komposisi belum menunjukkan rig utuh — wajib ditingkatkan:
   karakter utuh dalam satu frame hero.
2. **Pemetaan 25 bagian tidak persis README.** Sumber: per mata ada
   lapisan mata-tertutup tersendiri; demo menggabungkannya ke kulit
   kelopak dan menjadikan side lock bagian tersendiri agar tetap 25
   (dossier mencatat pemetaan ini, halaman demo tidak menyatakannya
   sejelas itu).
3. **Kontrol tidak 1:1.** Asli: drag kiri = gaze+rotasi, drag
   kanan/scroll = pan & zoom. Demo: hover pointermove (HUD menulis
   "seret" padahal tidak perlu seret), klik hop ada, pan/zoom tidak
   ada sama sekali. Slider layer-split/spring adalah tambahan demo.
4. **Mesin ditiru perilakunya, bukan bahannya** (deviasi tercatat):
   SVG transform, bukan mesh WebGL2; tidak ada stencil clip pupil
   (iris bisa bergeser melewati tepi sklera), alis hanya offset Y
   (bukan tinggi+tilt+lengkung kuadratik+kopling kedip), Show Mesh
   hanya outline/drop-shadow (bukan wireframe siluet alpha), layer
   split offset X sederhana.
5. Ekstraktor Python dan `compose_audio.py` tidak direkreasi
   (dijelaskan di skill, benar).
6. Klaim penulis "2K, 0 credits" ditampilkan demo dengan catatan
   kaki kuota berubah — sudah benar, jangan naikkan jadi janji.

## Rencana upgrade visual (identitas sumber, anti-slop)

Belum diterapkan (batasan eksekusi). Saat disetujui:

- Hero satu frame utuh: karakter prosedural sendiri tampil penuh
  kepala->ekor dua sirip, hiasan maid + pita terbaca, telinga sirip
  proporsional; panel ekspresi/motion tetap di samping. Ambil
  screenshot pada ekspresi Normal + satu frame Layer Split 100%
  dan satu frame motion (Tail Wag/Bounce) sebagai bukti gerak,
  bukan still saja.
- Samakan kontrol dengan aslinya: drag kiri gaze+rotasi (bukan
  hover), drag kanan/scroll pan-zoom, klik hop, R/M/E; HUD menulis
  kontrol yang benar-benar jalan.
- Pisahkan lapisan mata-tertutup per mata sesuai README dan
  nyatakan pemetaan 25 bagian di halaman; clip iris ke sklera
  (clipPath SVG sebagai padanan stencil), alis 3 parameter
  sederhana (tinggi/tilt/lengkung), mesh overlay mengikuti siluet
  tiap bagian sebisa SVG.
- Screenshot layak pajang ke
  `docs/screenshots/audit-1-1/nano-banana-live2d-rig-*.png`;
  perbandingan sumber memakai deskripsi/README resmi dan
  `docs/breakdown.png` hanya sebagai rujukan visual sah bila
  lisensi/hak karakter mengizinkan penayangan — jangan salin aset
  karakter DeepSeek ke repo.

## Deviasi yang sah (tetap)

- Rekonstruksi SVG prosedural, bukan viewer WebGL2/aset repo.
- Karakter generik gambar sendiri.
- Ekstraktor/audio dijelaskan, tidak direkreasi.

## Vonis

**1:1 dengan deviasi tercatat untuk hitungan/ekspresi/motion/alur;
visual frame pertama belum layak pajang (karakter terpotong) dan
kontrol pan/zoom + drag belum 1:1.** Bukan 1:1 terverifikasi penuh.
Naik kelas setelah upgrade hero utuh + kontrol asli diterapkan dan
screenshot Normal/Layer Split/motion dibandingkan dengan README
sumber.

## Perbaikan diterapkan 2026-12-15 (persetujuan eksplisit Maringai)

Maringai menyetujui setelah peringatan keamanan: "Ya, lanjutkan
terapkan perbaikan audit yang terhalang gerbang keamanan". Diterapkan
persis rencana upgrade di atas, tanpa commit/push, `catalog.json`
tidak diubah, aset karakter repo tidak disalin:

- Hero satu frame utuh: karakter prosedural tampil penuh
  kepala -> gaun -> ekor paus dua sirip (ekor diperlebar/diterangkan
  agar tidak tertutup rambut belakang), hiasan maid berenda + pita
  terbaca, telinga sirip diperkecil proporsional. Header/statistik
  dipadatkan agar stage muat 1200x800.
- Kontrol sama dengan aslinya: drag kiri = gaze + rotasi kepala
  (bukan hover), klik tanpa seret = hop, drag kanan = pan, scroll
  = zoom (0,5-2,5x), R reset (termasuk pan/zoom), M mesh, E layer
  split; HUD/status menulis kontrol yang benar-benar jalan. Slider
  layer-split/spring dilabeli tambahan demo.
- Lapisan mata tertutup per mata terpisah (`closed_eye_l/r`) sesuai
  README; pemetaan 25 dinyatakan di halaman (headdress+pita satu
  lapis, poni+side lock satu lapis `front_hair`, total tetap 25 —
  dihitung: 25 entri PARTS). Iris di-clip ke sklera via clipPath
  SVG (padanan stencil), alis 3 parameter (tinggi, tilt, lengkung
  kuadratik + kopling kedip), Show Mesh = outline dashed mengikuti
  siluet tiap bagian, layer split meledak radial dari pusat bagian.
- Screenshot baru: `demos/nano-banana-live2d-rig/screenshot.png`
  1200x800 Normal utuh (sha256
  `c51b1c6b2f2ce5f3e368c726d463341e59fa9007d4081e991343f8123cb5db7a`)
  = `docs/screenshots/audit-1-1/nano-banana-live2d-rig-hasil.png`,
  plus `-split.png` (Layer Split 100%), `-motion.png` (Tail Wag
  frame beku, ekor miring asimetris vs Normal), `-mesh.png` —
  ketiganya via parameter `?split/?motion/?mesh&freeze=1`.
  Dilihat sendiri; klaim "2K, 0 credits" tetap berlabel klaim penulis.
- Verifikasi: sintaks JS `node --check` OK; `scripts/validate.py`
  0 error.

Vonis sesudah perbaikan: cacat 1-4 tertutup sebatas padanan SVG;
**tetap 1:1 dengan deviasi tercatat** (SVG prosedural, bukan mesh
WebGL2/stencil asli; karakter generik; ekstraktor/audio dijelaskan
tidak direkreasi; tidak ada perbandingan screenshot vs
`docs/breakdown.png` sumber demi hak karakter) — bukan
terverifikasi penuh.
