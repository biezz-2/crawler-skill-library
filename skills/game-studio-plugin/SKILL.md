---
name: game-studio-plugin
description: Routing dan pembangunan game browser 2D/3D ala plugin Game Studio OpenAI v0.1.2 — Phaser default 2D, Three.js vanilla untuk 3D TS/Vite, React Three Fiber untuk React, GLB/glTF 2.0, Rapier, HUD DOM low-chrome, tutup dengan playtest.
---

# Game Studio (plugin openai/plugins)

Plugin payung v0.1.2 (author OpenAI, brand `#0F766E`) untuk merancang,
memprototipe, dan merilis game browser [VERIFIED plugin.json clone
2026-12-15, HEAD 89a096c]. Asimetris sengaja: 2D jalur eksekusi
terkuat v1; 3D satu ekosistem default opinionated. Dossier:
`research/game-studio-plugin.md`.

## Kapan dipakai

- "Bantu buat game browser" tapi stack belum dipilih → klasifikasi dulu.
- Scene 3D di app React → React Three Fiber; scene 3D Vite polos →
  Three.js vanilla; platformer/sprite 2D → Phaser.
- Masalah aset GLB, HUD, sprite, atau QA browser → skill spesialisnya.
- Bukan default: Babylon.js/PlayCanvas (hanya perbandingan), raw WebGL
  (hanya bila shader-first), 3D untuk kebutuhan 2D biasa.

## Routing persis plugin

| Klasifikasi | Skill spesialis |
|---|---|
| 2D default (Phaser, sprite, tilemap, platformer) | `phaser-2d-game` |
| 3D + plain TS/Vite, kontrol loop imperatif | `three-webgl-game` |
| 3D + React, state bersama/deklaratif | `react-three-fiber-game` |
| Pipeline aset GLB/glTF, kompresi, LOD | `web-3d-asset-pipeline` |
| HUD/menu/frontend | `game-ui-frontend` |
| Sprite 2D generate/normalisasi | `sprite-pipeline` |
| QA/visual browser | `game-playtest` |
| Arsitektur bersama + pilihan engine | `web-game-foundations` |

## Workflow default (6 langkah resmi)

1. Kunci fantasi game + verb pemain.
2. Core loop, fail state, durasi sesi target.
3. Pilih track: Phaser (2D) / Three vanilla (3D non-React) / R3F (React).
4. Permukaan UI sejak awal: HUD DOM di atas canvas; 3D = low-chrome.
5. Workflow aset: sprite-pipeline (2D) / GLB-glTF 2.0 (3D).
6. Playtest loop sebelum menyebut siap produksi.

## Stack 3D vanilla (default non-React)

- Runtime `three`, TypeScript + Vite, aset GLB/glTF 2.0, loader
  `GLTFLoader` (+`DRACOLoader`/`KTX2Loader` bila pipeline menuntut),
  fisika Rapier JS, optimasi glTF Transform, debug SpectorJS,
  UI DOM overlay [VERIFIED threejs-stack].

Starter kanonis terkecil [VERIFIED threejs-vanilla-starter]:

```ts
import * as THREE from "three";
const scene = new THREE.Scene();
scene.background = new THREE.Color("#101418");
const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, 0.1, 200);
camera.position.set(0, 1.5, 4);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const light = new THREE.DirectionalLight(0xffffff, 1.2);
light.position.set(4, 6, 3); scene.add(light);
const mesh = new THREE.Mesh(new THREE.BoxGeometry(1,1,1),
  new THREE.MeshStandardMaterial({ color: "#3dd9b8" }));
scene.add(mesh);
addEventListener("resize", () => {           // resize eksplisit, selalu
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
renderer.setAnimationLoop(() => { mesh.rotation.y += 0.01; renderer.render(scene, camera); });
```

Fisika Rapier pola bridge [VERIFIED rapier-integration-starter]:

```ts
import RAPIER from "@dimforge/rapier3d-compat";
await RAPIER.init();
const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0, 2, 0));
world.createCollider(RAPIER.ColliderDesc.cuboid(0.5, 0.5, 0.5), body);
renderer.setAnimationLoop(() => {
  world.step();
  const p = body.translation();
  mesh.position.set(p.x, p.y, p.z);          // salin, jangan campur state
  renderer.render(scene, camera);
});
```

## Aturan inti three-webgl-game

1. State simulasi di luar objek Three.js (aturan/AI/timer bukan di mesh).
2. Render graph adalah adapter atas state.
3. Perilaku kamera eksplisit: orbit/follow/chase/rail/first-person.
4. UI di DOM, bukan WebGL, kecuali presentasi menuntut.
5. GLB/glTF 2.0 format kirim default.
6. Rapier, bukan collision ad hoc, bila fisika bermakna.
7. Layar pertama low-chrome: satu chip objektif + hint transien +
   strip status opsional; panel lain tertutup sampai diminta.

Struktur modul: `simulation/`, `render/{app,loaders,objects,materials}/`,
`physics/`, `ui/`, `diagnostics/`.

## Anggaran HUD 3D

Tengah layar bersih; chip objektif pojok atas; strip status sempit;
prompt interaksi pill bawah-tengah kontekstual; jurnal/quest tertutup
default; modal pause mematikan input kamera. Anti-pola: 4–6 kartu kaca
permanen membingkai viewport, dashboard simetris menyaingi scene.

Prompt add-on resmi (kredit OpenAI): "Default to a low-chrome playable
HUD. Keep the central playfield clear. Use one compact objective chip,
one small status surface, and transient prompts. Put lore, field notes,
full controls, and long checklists behind a drawer or pause menu. Avoid
equal-weight boxed panels in every corner."

## QA / playtest

- Mainkan di browser sungguhan: resize, context loss WebGL, fallback
  GPU lemah, draw call/tekstur/post-processing terukur.
- Post-processing opsional dan terukur; bloom tidak boleh menyembunyikan
  keterbacaan gameplay.
- Jangan klaim kedalaman 3D setara jalur Phaser (peringatan resmi plugin).

## Jebakan umum

- Mulai dari 3D padahal kebutuhan 2D; plugin default Phaser untuk 2D.
- HUD/menu dipaksa masuk canvas/WebGL padahal DOM lebih jelas.
- Aturan game terkubur di callback fisika/render.
- Lisensi MIT terverifikasi di plugin.json; repo induk tanpa lisensi
  repo-level terverifikasi — jangan asumsikan seluruh repo MIT.

## Sumber + lisensi

- Plugin: https://github.com/openai/plugins/tree/main/plugins/game-studio
  (v0.1.2, HEAD 89a096c 2026-12-14)
- Lisensi: MIT menurut `plugin.json` [VERIFIED manifest].
- Demo perpustakaan ini menjalankan jalur vanilla Three.js nyata via CDN
  (parameter starter persis, HUD low-chrome, drawer routing); fisika
  integrator sederhana setara pola bridge Rapier — deviasi di dossier.
