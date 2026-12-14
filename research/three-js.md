# Dossier: three-js

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(pustaka asli three@0.187.0 via CDN import map + addon resmi OrbitControls &
RoomEnvironment; scene-nya orisinal demo ini, bukan reproduksi contoh resmi
tertentu; belum dibandingkan screenshot live — screenshot di luar cakupan).

## Sumber yang benar-benar dibuka

- https://github.com/mrdoob/three.js — dibuka 2026-12-15: "JavaScript 3D
  Library", lisensi MIT, default branch `dev`, README berisi contoh kanonik
  Scene + PerspectiveCamera(70, aspect, 0.01, 10) + BoxGeometry(0.2) +
  MeshNormalMaterial + WebGLRenderer({antialias:true}) + setAnimationLoop,
  rotasi mesh.x=time/2000, mesh.y=time/1000 [VERIFIED].
- Pencarian web 2026-12-15 (beberapa sumber independen): r187 = npm
  `three@0.187.0` terbit 30 Okt 2026; import map CDN jsDelivr
  `three@0.187.0/build/three.module.js` + `three/addons/` →
  `examples/jsm/`; WebGLRenderer butuh WebGL2 sejak r163; entry `three/webgpu`
  untuk WebGPURenderer/TSL [LIKELY — konsisten antar sumber, halaman manual
  resmi tidak terbaca langsung dalam riset ini].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| `three` (npm), ES module | Core: Scene, PerspectiveCamera, WebGLRenderer, geometri, material, loader | README repo [VERIFIED] |
| `three/addons/*` | Addon resmi: OrbitControls, RoomEnvironment, GLTFLoader, post-processing; alias `examples/jsm/*` | Pola import map [LIKELY] |
| Vite (dev dependency) | Bundler yang direkomendasikan manual untuk proyek nyata | [LIKELY dari ringkasan manual] |
| `@types/three` | Tipe TypeScript, versi minor disamakan dengan three | [LIKELY] |
| WebGL2 | Syarat WebGLRenderer sejak r163 | [LIKELY] |
| WebGPU/TSL | Renderer generasi berikutnya, masih berkembang; WebGLRenderer tetap dirawat | [LIKELY] |

Instalasi asli: `npm install three` (+ `npm install --save-dev vite`, `npx vite`),
atau tanpa bundler lewat import map CDN dengan versi dipin sama persis untuk
core dan addons. Dua salinan three berbeda versi dalam satu halaman merusak
`instanceof`/cache [LIKELY].

## Parameter terukur (demo ini)

- Kamera: PerspectiveCamera fov 40, near 0.1, far 100, posisi (4.2, 2.4, 6.0),
  target OrbitControls (0, 0.1, 0); dampingFactor 0.05, minDistance 3,
  maxDistance 10, maxPolarAngle 1.45 rad, autoRotateSpeed 1.2.
- Renderer: antialias, setPixelRatio(min(devicePixelRatio, 2)),
  ACESFilmicToneMapping exposure 1.05, outputColorSpace SRGBColorSpace,
  shadowMap PCFSoftShadowMap.
- Lingkungan: RoomEnvironment melalui PMREMGenerator.fromScene(env, 0.04).
- Cahaya kunci: DirectionalLight 0xffffff intensitas 3 di (4,6,3), shadow map
  2048×2048, frustum ±4, bias −0.0002; rim PointLight 0x6ea8ff intensitas 18
  jarak 20 di (−4,2,−3).
- Kaca: SphereGeometry(0.82, 64, 48), MeshPhysicalMaterial transmission 1,
  thickness 1.2, roughness 0.05, ior 1.5, clearcoat 0.4.
- Cincin: TorusGeometry(1.15, 0.32, 64, 180), MeshStandardMaterial
  color 0xd8dde6, metalness 1, roughness 0.18; inti IcosahedronGeometry(0.34, 5)
  emissive 0x0b2a66; pedestal CylinderGeometry(1.5, 1.65, 0.22, 96);
  tanah ShadowMaterial opacity 0.25.
- HUD membaca THREE.REVISION + FPS + posisi kamera langsung dari scene —
  bukti versi yang benar-benar termuat, bukan klaim.
- prefers-reduced-motion: rotasi ambient dimatikan, orbit manual tetap jalan.

## Lisensi per komponen

- three.js core + addons examples/jsm: MIT [VERIFIED dari repo]. Boleh dipakai
  komersial, disalin, dimodifikasi; sertakan pemberitahuan lisensi.
- Model/tekstur pihak ketiga yang dimuat (GLTF/HDR) berlisensi sendiri-sendiri;
  MIT three.js tidak menutupinya. Demo ini tidak memuat aset eksternal sama
  sekali — semua geometri prosedural beresolusi tinggi, lingkungan dari
  RoomEnvironment bawaan.

## Deviasi dari 1:1 + alasan

1. Tidak ada satu "desain asli" untuk ditiru 1:1 — three.js adalah pustaka,
   bukan halaman/komponen. Yang dibuat persis adalah bahan dan API-nya
   (versi dipin, addon resmi, pola renderer/kamera/loop dari README);
   komposisi scene adalah karya demo.
2. Versi 0.187.0 dipilih dari bukti pencarian [LIKELY rilis terbaru saat
   riset]; bila CDN belum menyediakannya, halaman menampilkan fallback dan
   HUD tidak akan pernah mengklaim versi yang tidak termuat.
3. WebGPURenderer/TSL tidak dipakai: WebGLRenderer adalah jalur stabil dan
   yang dicontohkan README [VERIFIED].

## Yang tidak terverifikasi

- Tanggal rilis persis r187 dan isi manual terbaru (halaman manual tidak
  terbaca langsung) [GUESS bila dikutip lebih jauh dari ini].
- Performa FPS di perangkat pengguna — HUD mengukurnya live, tidak diklaim.
