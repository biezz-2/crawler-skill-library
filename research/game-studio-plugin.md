# Dossier: game-studio-plugin

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(routing, stack, parameter starter, dan pola HUD persis dari plugin resmi;
demo menjalankan jalur vanilla Three.js-nya secara nyata via CDN, fisika
Rapier diganti integrator sederhana setara pola bridge-nya — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/openai/plugins/tree/main/plugins/game-studio —
  clone dangkal sparse (`--depth 1 --filter=blob:none --sparse`,
  sparse-checkout `plugins/game-studio`) ke `/tmp/dd-plugins` pada
  2026-12-15, HEAD `89a096c0a8e28ea159dac28ce1d2313b2045a5fa`
  bertanggal 2026-12-14 [VERIFIED `git log` clone].
- Dibaca penuh: `.codex-plugin/plugin.json`,
  `skills/game-studio/SKILL.md`, `skills/three-webgl-game/SKILL.md`,
  `references/engine-selection.md`, `references/threejs-stack.md`,
  `references/threejs-vanilla-starter.md`,
  `references/rapier-integration-starter.md`,
  `references/three-hud-layout-patterns.md`. Inventaris lengkap:
  9 skill spesialis, 15 file referensi, 3 skrip Python sprite
  (`render_sprite_preview_sheet.py`, `normalize_sprite_strip.py`,
  `build_sprite_edit_canvas.py`) [VERIFIED `find`].
- Skill lain (phaser-2d-game, react-three-fiber-game, sprite-pipeline,
  web-3d-asset-pipeline, game-ui-frontend, game-playtest,
  web-game-foundations) hanya diinventaris nama+baris deskripsinya dari
  routing resmi, tidak dibaca penuh dalam riset ini — parameter internal
  mereka jangan dikutip dari dossier ini.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Plugin `game-studio` v0.1.2, author OpenAI, `brandColor #0F766E`, defaultPrompt "Design a browser game and plan the core loop" | Payung routing game browser 2D/3D | `plugin.json` [VERIFIED] |
| Phaser | Jalur default 2D (sprite/tilemap/top-down/platformer) | engine-selection + game-studio SKILL [VERIFIED] |
| Three.js vanilla (`three`) + TypeScript + Vite | Jalur 3D non-React, kontrol loop imperatif | threejs-stack + three-webgl-game [VERIFIED] |
| React Three Fiber (+ Drei, `@react-three/rapier`) | Jalur 3D di dalam app React | engine-selection [VERIFIED] |
| GLB / glTF 2.0 | Format aset 3D yang dikirim; loader `GLTFLoader`, `DRACOLoader`, `KTX2Loader` | threejs-stack [VERIFIED] |
| Rapier JS (`@dimforge/rapier3d-compat`) | Fisika 3D jalur vanilla; `@react-three/rapier` jalur React | rapier-integration-starter [VERIFIED] |
| glTF Transform | Optimasi/packaging/kompresi aset | threejs-stack [VERIFIED] |
| SpectorJS | Debug frame WebGL/GPU | threejs-stack [VERIFIED] |
| HUD/menu DOM di atas canvas | UI tidak masuk WebGL secara default | three-webgl-game aturan 4 [VERIFIED] |
| Babylon.js / PlayCanvas | Hanya alternatif/perbandingan, bukan default | engine-selection [VERIFIED] |

Plugin ini asimetris secara sengaja [VERIFIED game-studio SKILL]: 2D
adalah jalur eksekusi terkuat di v1; 3D punya satu ekosistem default
opinionated. Jangan klaim kedalaman 3D setara Phaser
[VERIFIED three-webgl-game "Scope Warning"].

## Parameter terukur

### Routing (game-studio SKILL) [VERIFIED]

Klasifikasi dulu, lalu route: `2D default`→phaser-2d-game;
`3D + plain TS/Vite`→three-webgl-game; `3D + React`→react-three-fiber-game;
`3D asset pipeline`→web-3d-asset-pipeline; HUD/menu→game-ui-frontend;
sprite 2D→sprite-pipeline; QA browser→game-playtest; arsitektur
bersama→web-game-foundations. Workflow default 6 langkah: kunci fantasi+
verb pemain → core loop/fail state/durasi sesi → pilih track → permukaan
UI (HUD low-chrome untuk 3D) → workflow aset → playtest sebelum disebut
siap produksi.

### Starter vanilla Three.js (`threejs-vanilla-starter.md`) [VERIFIED]

```ts
scene.background = new THREE.Color("#101418");
camera = PerspectiveCamera(60, aspect, 0.1, 200); camera.position.set(0, 1.5, 4);
renderer = WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
AmbientLight(0xffffff, 0.7);
DirectionalLight(0xffffff, 1.2); light.position.set(4, 6, 3);
mesh = BoxGeometry(1,1,1) + MeshStandardMaterial({color:"#3dd9b8"});
renderer.setAnimationLoop(...); mesh.rotation.y += 0.01;
```

Resize ditangani eksplisit (aspect + updateProjectionMatrix + setSize).

### Starter Rapier (`rapier-integration-starter.md`) [VERIFIED]

`await RAPIER.init()`; `new RAPIER.World({x:0, y:-9.81, z:0})`;
body dinamis di `(0,2,0)`, collider `cuboid(0.5,0.5,0.5)`; loop:
`world.step()` lalu salin `body.translation()` ke `mesh.position` —
pola bridge eksplisit, state fisika tidak menelan aturan game.

### Aturan inti three-webgl-game [VERIFIED]

1. State simulasi di luar objek Three.js. 2. Render graph = adapter.
3. Perilaku kamera eksplisit (orbit/follow/chase/rail/first-person).
4. UI di DOM. 5. GLB/glTF 2.0 default. 6. Rapier, bukan collision
ad hoc, bila fisika bermakna. 7. Layar pertama low-chrome: satu chip
objektif + hint transien + strip status opsional. Struktur modul:
`simulation/ render/{app,loaders,objects,materials}/ physics/ ui/
diagnostics/`.

### Anggaran HUD 3D (`three-hud-layout-patterns.md`) [VERIFIED]

Tengah layar bersih; desktop satu klaster persisten utama + satu kecil;
chip objektif pojok atas; prompt interaksi pill bawah-tengah yang muncul
kontekstual; strip status sempit tepi; jurnal/quest tertutup default;
modal pause mematikan input kamera. Anti-pola: 4–6 kartu kaca permanen,
panel lore besar saat bergerak, dashboard simetris menyaingi scene.

Prompt add-on HUD resmi (pendek, diterbitkan untuk dipakai ulang,
kredit OpenAI) [VERIFIED]: "Default to a low-chrome playable HUD. Keep
the central playfield clear. Use one compact objective chip, one small
status surface, and transient prompts. Put lore, field notes, full
controls, and long checklists behind a drawer or pause menu. Avoid
equal-weight boxed panels in every corner."

## Lisensi

`plugin.json` menyatakan `"license": "MIT"` [VERIFIED]. Repo induk
openai/plugins tidak punya file lisensi repo-level yang terverifikasi
dalam clone sparse ini (hanya subtree plugin yang diambil) — klaim
katalog lama "tanpa lisensi repo-level di GitHub API" tidak dicek ulang
[LIKELY]. Perlakukan isi plugin sebagai MIT sesuai manifest-nya;
jangan asumsikan seluruh repo induk MIT.

## Demo yang dibangun (`demos/game-studio-plugin/index.html`)

Jalur yang dijalankan nyata: **vanilla Three.js** (CDN modul ES
`three@0.160.0`) sesuai starter resmi — background `#101418`, kamera
FOV 60, ambient 0,7, directional 1,2 di (4,6,3), aksen `#3dd9b8`,
brand plugin `#0F766E`, `setPixelRatio(min(dpr,2))`, resize eksplisit,
`setAnimationLoop`.

Game-nya sendiri mengikuti aturan plugin: state simulasi terpisah dari
mesh, fisika fixed-timestep 1/60 dengan gravitasi −9,81 dan bridge
salin posisi (pola Rapier starter), HUD DOM low-chrome (chip objektif
kiri-atas, strip status kanan-atas, hint bawah-tengah yang memudar),
drawer routing stack yang tertutup default berisi klasifikasi resmi
(Phaser/Three vanilla/R3F/asset pipeline) yang bisa diklik untuk melihat
keputusan routing-nya. Pemain menggerakkan bola inti (WASD/panah),
melompat (spasi), mengumpulkan 8 inti energi di arena berplatform dan
berpeti jatuh; selesai → keadaan akhir eksplisit + tombol main lagi.

## Deviasi dari 1:1 + alasan

1. **Rapier diganti integrator sederhana** (gravitasi, AABB, pantulan).
   `@dimforge/rapier3d-compat` adalah WASM ~beberapa MB; demo satu file
   mempertahankan pola bridge + parameter gravitasi persis starter
   (−9,81, step lalu salin translation) tanpa beban unduhan. Untuk
   produksi ikuti starter Rapier asli — dinyatakan di demo.
2. Aset GLB tidak dimuat (tidak ada file GLB berlisensi yang disertakan);
   geometri prosedural Three.js dipakai, jalur GLTFLoader didokumentasikan
   di SKILL.md. Ini deviasi bahan, bukan deviasi arsitektur.
3. TypeScript+Vite diganti modul ES langsung di browser (bahan Three.js
   sama, tanpa bundler) agar demo satu file bisa dibuka.
4. Jalur Phaser/R3F tidak dijalankan; hanya ditampilkan sebagai keputusan
   routing di drawer, sesuai peran plugin sebagai payung.

## Yang tidak terverifikasi

- Isi penuh 7 skill spesialis selain game-studio + three-webgl-game.
- Lisensi repo induk openai/plugins di luar manifest plugin.
- Versi three/rapier yang dipin plugin: plugin tidak memin versi npm
  apa pun [VERIFIED tidak ada package.json di subtree]; demo memilih
  three@0.160.0 sebagai versi stabil yang dikenal [LIKELY kompatibel
  dengan API starter].

## Status fidelitas

**1:1 dengan deviasi tercatat** — routing, parameter starter, pola
bridge fisika, dan anggaran HUD persis sumber; Rapier/GLB/TypeScript
diganti padanan satu-file yang dinyatakan terbuka.

## Audit 1:1 (2026-12-15)
Stage demo sebelumnya kolaps (tinggi 0) bila modul Three gagal dimuat
(file:// CORS / WebGL headless), poster+HUD tak terlihat. Diperbaiki
tinggi stage eksplisit 540/440px; WebGL asli terverifikasi via HTTP +
SwiftShader. Detail: `docs/audit-1-1/game-studio-plugin.md`.

## Addendum gelombang 2 (2026-12-16)

Demo dibangun ulang dengan bahan aslinya; deviasi #1 (Rapier diganti
integrator) dan #2 (GLB tidak dimuat) di atas **sudah hilang**: Rapier
`@dimforge/rapier3d-compat@0.14.0` (Apache-2.0) dan hero
`RobotExpressive.glb` CC0 (Tomás Laulhé, modifikasi Don McCurdy, dari repo
three.js r160) divendor lokal, dimuat `GLTFLoader` three 0.160.0. Routing
drawer kini 8/8 route, ada fail state 90 detik, modal jeda, dan
reduced-motion. Verifikasi ulang sumber hari itu: HEAD openai/plugins
`b81fd9e`, plugin tetap v0.1.2 MIT, inventaris 9 skill + **16** referensi
(koreksi dari 15 di atas) + 3 skrip sprite, lisensi repo induk tetap 404.
Deviasi tersisa: TypeScript/Vite diganti modul ES, jalur Phaser/R3F hanya
keputusan routing, versi three/Rapier pilihan demo. Bukti banding lengkap:
`docs/screenshots/motion-gelombang2/game-studio-plugin/PERBANDINGAN.md`.
