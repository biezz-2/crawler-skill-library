---
name: three-js
description: Bangun scene 3D WebGL real-time di browser dengan three.js asli (npm/import map CDN, addon three/addons) — kamera, cahaya, material PBR, OrbitControls, terukur dan berlisensi MIT.
---

# three.js

## Kapan dipakai

Saat halaman butuh 3D real-time yang bisa diinteraksikan (orbit, zoom, material
yang bereaksi ke cahaya), bukan video atau gambar statis. Dossier:
`research/three-js.md`; demo: `demos/three-js/index.html`.

## Bahan asli

- `three` ES module (core: Scene, PerspectiveCamera, WebGLRenderer, geometri,
  material, loader) + addon resmi `three/addons/*` (alias `examples/jsm/*`):
  OrbitControls, RoomEnvironment, GLTFLoader, post-processing.
- Versi dirujuk sebagai revisi: r187 = npm `three@0.187.0` [LIKELY terbaru saat
  riset 2026-12-15]. Pin satu versi persis; jangan campur dua salinan three.
- WebGLRenderer butuh WebGL2 (sejak r163). `three/webgpu` (WebGPURenderer/TSL)
  adalah jalur generasi berikutnya; pakai WebGLRenderer untuk jalur stabil.

## Instalasi asli

```bash
npm install three
npm install --save-dev vite
npx vite
# TypeScript: npm install --save-dev @types/three (minor samakan dengan three)
```

Tanpa bundler (demo/prototipe): import map CDN, versi sama untuk core+addons:

```html
<script type="importmap">{"imports":{
  "three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
  "three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
</script>
```

## Workflow

1. Renderer: `new THREE.WebGLRenderer({antialias:true})`,
   `setPixelRatio(Math.min(devicePixelRatio,2))`, ACESFilmicToneMapping +
   exposure terukur, `outputColorSpace = SRGBColorSpace`, shadow PCFSoft bila
   ada bayangan.
2. Kamera PerspectiveCamera dengan fov/near/far/posisi eksplisit; catat angkanya.
3. Lingkungan PBR: `PMREMGenerator.fromScene(new RoomEnvironment(), 0.04)` agar
   metalness/transmission punya pantulan nyata; cahaya kunci DirectionalLight
   dengan shadow map terukur (mis. 2048², frustum ±4, bias −0.0002).
4. Material fisik, bukan warna datar: MeshStandardMaterial (metalness/roughness),
   MeshPhysicalMaterial untuk kaca (transmission 1, thickness, ior 1.5).
   Geometri beresolusi cukup (Sphere 64×48, Torus 64×180) — anti low-poly slop.
5. OrbitControls: enableDamping + dampingFactor 0.05, batasi min/maxDistance
   dan maxPolarAngle; panggil `controls.update()` tiap frame.
6. Loop `renderer.setAnimationLoop`, resize memperbarui ukuran renderer +
   `camera.aspect` + `updateProjectionMatrix()`.
7. Hormati prefers-reduced-motion (matikan rotasi ambient), sediakan fallback
   bila CDN/WebGL gagal, tampilkan REVISION + FPS terukur saat verifikasi.

## Parameter contoh terverifikasi (demo)

Kamera fov 40, near 0.1, far 100, pos (4.2, 2.4, 6.0); exposure 1.05; kaca
transmission 1 / thickness 1.2 / roughness 0.05 / ior 1.5; cincin
TorusGeometry(1.15, 0.32, 64, 180) metalness 1 roughness 0.18; tanah
ShadowMaterial opacity 0.25.

## QA/verifikasi

- HUD/log membuktikan `THREE.REVISION` yang termuat + FPS nyata, bukan klaim.
- Orbit/zoom/pan tidak menembus tanah (maxPolarAngle) dan tidak clipping.
- Resize mobile/desktop, DPR dibatasi 2, fallback CDN/WebGL tampil.
- Dispose geometri/material/renderer saat unmount di SPA.

## Jebakan umum

- Dua versi three (npm + CDN) dalam satu halaman: instanceof/cache rusak.
- Lupa `controls.update()` saat damping aktif → kamera terasa mati.
- Model/tekstur pihak ketiga berlisensi sendiri; MIT hanya pustakanya.
  Utamakan model berlisensi nyata (CC0/CC-BY) untuk hero object.

## Sumber + lisensi

- https://github.com/mrdoob/three.js (MIT) · https://threejs.org/
- Atribusi: mrdoob & kontributor. Sertakan pemberitahuan lisensi MIT.
