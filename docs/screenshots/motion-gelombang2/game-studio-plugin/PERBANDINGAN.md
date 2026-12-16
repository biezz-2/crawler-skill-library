# Bukti banding motion gelombang 2 — game-studio-plugin (2026-12-16)

## Sumber yang benar-benar diverifikasi hari ini

- `resolved_url` katalog https://github.com/openai/plugins/tree/main/plugins/game-studio
  dicek ulang via GitHub API + raw (clone sparse gagal: `/tmp` VM penuh 512M
  oleh agen lain): HEAD repo `b81fd9eb0c96f5cfa06cab4479560bdec4c52592`
  (2026-12-14), `plugin.json` tetap v0.1.2, author OpenAI, MIT,
  `brandColor #0F766E`, defaultPrompt "Design a browser game and plan the
  core loop" [VERIFIED]. Inventaris: 9 skill spesialis, **16** file referensi
  (dossier lama menulis 15 — koreksi), 3 skrip Python sprite [VERIFIED API].
  Endpoint lisensi repo induk tetap 404: MIT hanya dari manifest plugin
  [VERIFIED].
- Starter dibaca ulang dari raw dan parameternya tidak berubah:
  `threejs-vanilla-starter.md` (`#101418`, FOV 60, ambient 0,7, directional
  1,2 di (4,6,3), Box 1×1×1 `#3dd9b8`, `setPixelRatio(min(dpr,2))`, resize
  eksplisit), `rapier-integration-starter.md` (`@dimforge/rapier3d-compat`,
  `RAPIER.init()`, World −9,81, body (0,2,0), cuboid 0,5, bridge
  `world.step()` → salin `translation()`), `gltf-loading-starter.md`
  (`GLTFLoader` + traverse `castShadow`, GLB/glTF 2.0 default) [VERIFIED].
- Bahan baru divendor lokal (rincian + sha256 di
  `demos/game-studio-plugin/vendor/NOTICE.md`): Rapier
  `@dimforge/rapier3d-compat@0.14.0` 2.059.628 byte Apache-2.0 [VERIFIED
  registry npm: versi terbaru 0.21.0 Apache-2.0, 4,34 MB — dipilih 0.14.0
  yang API-nya persis starter dan separuh ukurannya; plugin tidak memin
  versi]; `GLTFLoader.js` + `BufferGeometryUtils.js` three 0.160.0 MIT;
  hero `RobotExpressive.glb` 463.988 byte dari repo three.js r160, CC0 1.0
  karya Tomás Laulhé modifikasi Don McCurdy [VERIFIED README folder aslinya;
  14 klip animasi terbaca dari JSON GLB: Idle/Walking/Running/Jump/Dance/
  Death/dll.].

## Vonis demo lama: playable, tapi dua bahan inti cuma padanan

Bukan slop total — `sebelum-desktop-1440x900.png`: parameter starter persis,
HUD low-chrome benar di desktop, game bisa dimainkan. Yang membuatnya belum
1:1 bahan:

1. **Rapier diganti integrator ad-hoc** (gravitasi+AABB+pantulan tulisan
   sendiri) — persis yang dilarang aturan inti plugin: "Use Rapier instead of
   ad hoc collision code when the game has meaningful 3D physics".
2. **GLB tidak ada**: pemain bola prosedural generik; jalur
   `GLTFLoader`/glTF 2.0 cuma didokumentasikan, tidak dijalankan.
3. Routing drawer 6/8 route — `sprite-pipeline` dan `web-game-foundations`
   hilang; strip 9 skill tidak ditampilkan.
4. HUD mobile tumpang tindih terukur (`sebelum-mobile-390x844.png`: chip
   x49–284 dan status x133–341 pada y yang sama), badge header wrap jelek.
5. Workflow resmi tidak utuh: tidak ada fail state (langkah 2), tidak ada
   modal pause (pola HUD resmi), tidak ada reduced-motion.
6. Screenshot katalog lama timer 0,0 dtk hint sudah pudar — tidak menunjukkan
   aksi; tidak ada `example.mp4`.

## Demo baru

| Aspek | Plugin asli | Demo lama | Demo gelombang 2 |
|---|---|---|---|
| Fisika | Rapier JS, bridge eksplisit, −9,81 | integrator ad-hoc | **Rapier WASM asli** divendor; kubus starter `#3dd9b8` 1×1×1 dijatuhkan dari (0,2,0) cuboid 0,5 persis dua starter; peti dinamis bisa didorong/dipanjat |
| Aset 3D | GLB/glTF 2.0 via `GLTFLoader` | geometri prosedural | **RobotExpressive.glb CC0** dimuat `GLTFLoader`, animasi Idle/Running/Jump/Dance (menang)/Death (gagal) |
| Routing | 9 skill, 8 route spesialis | drawer 6 route | strip 9 skill + drawer 8 route lengkap, verdict per skenario |
| Workflow | 6 langkah, fail state, playtest penutup | core loop saja | strip 6 langkah; fail state 90 dtk; hook playtest `window.__game` |
| HUD | chip objektif + strip status + hint transien; pause modal; drawer tertutup | benar di desktop, tabrakan di mobile | sama + modal jeda Esc/P (fisika+kamera berhenti), mobile status di bawah chip tanpa tabrakan |
| Akses | — | — | `prefers-reduced-motion` + toggle (inti diam, kamera lebar tetap), kontrol sentuh, fokus keyboard |

Cacat yang ditemukan & diperbaiki sebelum final (bukti frame, bukan klaim):
robot GLB awalnya tak terlihat — track animasi meng-override skala armature
100× setelah `mixer.update`, robot jadi 149 m dan kamera di dalam badannya;
diperbaiki dengan mengukur bbox setelah pose pertama. Pemain sempat nyangkut
di tepi platform (ray grounded + friksi kapsul); diperbaiki friksi 0
`CoefficientCombineRule.Min` + anti-nyangkut autopilot. Pill status mobile
sempat tertutup hint dua baris; dipindah ke bawah chip.

## Verifikasi gerak/frame [VERIFIED, Chromium headless CDP + SwiftShader]

- Autopilot deterministik (`__game.step`, 60 Hz): menang 8/8 dalam 9,97 dtk
  simulasi, aksi akhir `Dance`; di video skor 0→7 dalam 6,67 dtk.
- Keyboard nyata via CDP: tahan W 1 dtk pemain z 5,8→0,61 (tertahan kubus
  starter), Spasi lompat y→2,27 aksi `Jump`; Esc membuka modal jeda
  (`paused:true`), Esc lagi resume.
- Fail state: timer dimulai lalu step 92 dtk → `playing:false`, judul
  "Waktu habis", aksi `Death`, pada t=90,02.
- Routing: klik skenario sprite → verdict `route : sprite-pipeline`.
- Overflow horizontal nol desktop 1440 (`scrollWidth==clientWidth`) dan
  mobile 390; error konsol nol di semua run.
- `demos/game-studio-plugin/screenshot.png` 1200×800 di tengah aksi
  (inti 2/8, peti jatuh, robot melompat), kuantisasi PIL seperti
  `scripts/demo_screenshots.py`.
- `demos/game-studio-plugin/example.mp4`: 1280×720, 30 fps, 200 frame,
  6,67 dtk, H.264, 1.298.467 byte, sha256 `8777e7b7…` [ffprobe] — frame
  di-step dari simulasi asli (`?video=1`, step 2/frame, peti dijatuhkan di
  frame 15), bukan rekaman layar bebas. Contact sheet:
  `sesudah-contact-sheet-mp4.jpg`.
- Batas jujur: muat pertama di headless SwiftShader VM ini ±20–27 dtk
  (parse WASM Rapier 2 MB + GLB di CPU bersama); di browser GPU biasa jauh
  lebih cepat [LIKELY — tidak diukur di mesin Maringai]. Screenshot massal
  `demo_screenshots.py` (virtual-time 4 dtk) mungkin menangkap poster+HUD
  sebelum mesin siap; poster memang dirancang untuk itu.

## Deviasi jujur dari 1:1

1. TypeScript+Vite diganti modul ES langsung di browser (bahan sama, tanpa
   bundler) agar demo satu folder bisa dibuka offline.
2. Jalur Phaser (2D) dan React Three Fiber tidak dijalankan; ditampilkan
   sebagai keputusan routing, sesuai peran plugin sebagai payung. Demo ini
   menjalankan jalur `three-webgl-game` saja — dan plugin sendiri menyatakan
   3D bukan jalur terkuatnya.
3. Versi three 0.160.0 / Rapier 0.14.0 pilihan demo (plugin tidak memin
   versi npm apa pun). `DRACOLoader`/`KTX2Loader` tidak divendor: GLB demo
   tidak terkompresi Draco/KTX2, jadi loader-nya tidak dibutuhkan; jalur
   kompresinya tetap di verdict routing asset pipeline.
4. Tambahan visual di luar starter, dinyatakan: hemisphere light 0,5, rim
   light teal, ACES tone mapping, fog, pilar/bintang latar, tekstur lantai
   prosedural. Parameter starter sendiri tidak diubah.
5. Kamera follow (aturan inti 3 plugin: perilaku kamera eksplisit), bukan
   kamera diam starter (0,1.5,4) — posisi starter hanya titik awal sebelum
   follow mengambil alih.
6. Satu baris komentar `sourceMappingURL` dihapus dari `rapier.es.js`
   vendor (sourcemap tidak ikut); isi kode utuh, tercatat di NOTICE.

## USULAN field katalog (tidak diedit di tugas ini)

- `materials`: ["Plugin game-studio v0.1.2 MIT, 9 skill/16 referensi",
  "Three.js 0.160.0 + GLTFLoader, Rapier 0.14.0 WASM −9,81",
  "RobotExpressive.glb CC0 (Tomás Laulhé)"]
- `description_id`: "Plugin payung untuk merancang, memprototipe, dan
  merilis game browser 2D/3D dengan 9 skill spesialis dan 16 referensi
  starter [VERIFIED]. Jalur 2D defaultnya Phaser; jalur 3D memakai Three.js
  vanilla untuk TS/Vite polos atau React Three Fiber untuk React, aset
  GLB/glTF 2.0, fisika Rapier, dan HUD DOM low-chrome. Demo menjalankan
  jalur vanilla-nya nyata: robot GLB CC0 mengumpulkan 8 inti energi dengan
  fisika Rapier asli sebelum fail state 90 detik. Lisensi MIT tercantum di
  plugin.json, walau repo induk tidak punya lisensi repo-level."
- `outputs`: ["Prototipe game browser", "Rencana stack + pipeline aset",
  "Hasil playtest QA", "Demo playable: Three.js vanilla + Rapier + GLB,
  routing 8 route, fail state"]
- `example_video`: "demos/game-studio-plugin/example.mp4"
- `fidelity`: tetap "1:1 dengan deviasi tercatat" — deviasi kini tinggal
  TypeScript/Vite, jalur Phaser/R3F tidak dijalankan, dan pilihan versi;
  deviasi Rapier/GLB lama sudah hilang.
