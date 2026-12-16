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

## Audit gelombang web-ui 1:1 — 2026-12-16

Catatan sumber: `resolved_url` katalog entri ini adalah
https://github.com/mrdoob/three.js, tetapi gelombang ini menilai rasa situs
asli https://threejs.org/ (halaman utama). Keduanya dibuka/diukur; katalog
tidak diubah pada gelombang ini.

### Vonis demo lama: generik (AI slop templat dashboard)

Screenshot demo lama 1440×900 dibandingkan sumber: dashboard gelap
`#101216`, kicker "WEB-UI · DEEP DIVE", kartu radius 14px, aksen
`#8fb4ff`/`#2563eb` (bukan biru sumber `#049EF4`), font system-ui (bukan
Roboto Mono), komposisi klise bola kaca transmisi + cincin logam + pedestal,
slider material generik. Cacat visual nyata: poster SVG bocor tampil di bawah
canvas dan `<code>vendor/</code>` inline melebar jadi blok. Tidak ada satu pun
ciri threejs.org (panel putih 300px, grid thumbnail edge-to-edge, mono biru).
Scene-nya sendiri asli (three r187 vendor), yang generik adalah kulitnya.

### Token sumber terukur (threejs.org/files/main.css, diunduh 2026-12-16)

- `--panel-width:300px` (360px ≥1700px), `--header-height:48px`,
  `--panel-padding:16px`, `--font-size:16px` (html 15px), `--line-height:26px`.
- `--color-blue:#049EF4`, `--text-color:#444`, `--secondary-text-color:#9e9e9e`,
  `--border-color:#E8E8E8`, latar `#fff`; dark: `#222/#bbb/#666/#444`.
- Font Roboto Mono 400/500; h1 18/24 weight 500 biru; badge versi border biru
  radius 4px; h2 15px biru weight 500, margin-top 18px (home), ul margin-bottom
  20px, link `#444` hover biru.
- `#projects`: grid 6 kolom (7 ≥1500, 8 ≥1700, 9 ≥1900, 5 ≤1100, 4 ≤900,
  3 ≤700, 2 ≤640), img aspect 200/150, hover `transform:scale(1.08)`
  transisi 0.15s, tanpa gap/label.
- Pill "submit project": fixed bottom/right 16px, radius 25px, padding
  12px 20px, putih, shadow `0 0 4px rgba(0,0,0,.15)`, teks biru weight 500;
  dialog popover 380px radius 12px.
- Mobile ≤640px: header 56px + tombol expand, panel jadi drawer kanan
  `calc(100vw - 60px)` max 360px dengan scrim.

Screenshot sumber 1440×900: Chromium headless tidak bisa menembus proxy
egress VM, jadi halaman sumber dimirror persis via curl (index.html +
main.css + Roboto Mono + 60 thumbnail pertama) lalu dirender lokal — pikselnya
render asli berkas sumber, bukan rekonstruksi. Thumbnail hanya untuk
screenshot bukti di `docs/screenshots/webui-1-1/three-js-source.png`, tidak
masuk demo.

### Demo baru

Layout/token di atas dipakai persis. Grid tidak memakai thumbnail proyek
pihak ketiga (tidak berlisensi untuk disalin): 72 tile = scene three.js
r187 asli dari `vendor/` lokal, dirender satu `WebGLRenderer` dengan scissor
viewport per tile terlihat (12 arketipe prosedural: torus knot
MeshNormalMaterial, icosahedron+wireframe, instanced boxes wave, points
sphere, torus rings, wireframe terrain, instanced cones, clearcoat sphere,
helix, circular bars, octahedron, tube curve; palet seed deterministik,
kontras fg/bg dijaga). Hover tile = zoom kamera 1.08/0.15s (padanan scale
sumber), klik tile = viewer overlay OrbitControls (damping 0.05, jarak
2.2–10, Esc tutup, deep-link `#tile-N`). Badge versi diisi dari
`THREE.REVISION` live (r187), readout panel membaca fps nyata. Panel memuat
seksi/link persis sumber plus seksi tambahan "Demo ini" (jeda animasi, acak
palet, catatan) — deviasi tercatat. Roboto Mono woff2 divendor
(Apache-2.0, dicatat di `vendor/NOTICE.md`). `prefers-reduced-motion`
menjeda animasi; dark mode mengikuti token sumber.

### Verifikasi

- Screenshot 1440×900 sumber vs hasil berdampingan di
  `docs/screenshots/webui-1-1/three-js-source.png` /
  `three-js-result.png`; `demos/three-js/screenshot.png` diperbarui.
- Overlay `#tile-4` dan mobile 390×844 dirender headless tanpa cacat layout.
- Console headless bersih (selain peringatan swiftshader); readout DOM:
  `three r187 · 72 tile live`. FPS headless swiftshader tidak mewakili GPU
  nyata — tidak diklaim.
- Tidak menyentuh `data/catalog.json`, `index.html`, atau `assets/` bersama.

### Deviasi jujur tersisa

1. Isi grid berbeda total dari sumber (scene live prosedural vs thumbnail
   proyek komunitas) — disengaja, alasan lisensi; rasa/layout sama.
2. Seksi "Demo ini" + label tile saat hover tidak ada di sumber.
3. Hover zoom kamera, bukan scale gambar; efek visual setara, mekanik beda.
4. Panel demo tidak punya search/filter seperti halaman docs/examples sumber
   (halaman utama sumber juga tidak menampilkannya).
