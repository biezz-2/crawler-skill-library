# Deep Dive & Spesifikasi 1:1 — Kōenji Station 3D (Three.js)

## 1. Ringkasan Proyek

Entri ini mendokumentasikan arsitektur, pemilihan aset, dan verifikasi teknis dari rekreasi 3D interaktif **Stasiun Kōenji (高円寺駅 · JC 07)** pada pukul 17:25 Golden Hour dalam berkas tunggal `demos/koenji-station-3d-threejs/index.html`.

## 2. Pipeline Rendering & Pencahayaan

- **Engine**: Three.js r170 (ES Modules via `esm.sh`), dilengkapi `EffectComposer`, `RenderPass`, `GTAOPass`, `UnrealBloomPass`, dan `OutputPass`.
- **Tone Mapping**: `THREE.AgXToneMapping` meniru profil warna sinematik Blender 4.x untuk mempertahankan detail sorotan matahari sore (*Golden Hour*) tanpa *clipping* berlebihan.
- **GPU Path Tracing**: Integrasi `three-gpu-pathtracer@0.0.23` (`WebGLPathTracer`) dengan BVH akselerasi untuk pantulan akurat pada kaca vending machine, bodi Shinkansen, dan bayangan tidak langsung (*Global Illumination*).

## 3. Spesifikasi Geometri & Aset 3D

| Subsistem | Implementasi Teknis | Validasi Visual |
|---|---|---|
| **Shinkansen N700S** | 2 gerbong aerodinamis, celah peron 48 cm, pintu geser otomatis sinkron dengan pagar PSD | Tidak menembus pagar pembatas; celah peron proporsional |
| **Kanopi Baja PBR 2K** | Portal H-beam, 210 rusuk atap bergelombang 3D, *cable ladder tray*, LED gantung, PA speaker | Tekstur logam bergelombang 2K PBR tajam pada sudut dekat |
| **Vending Machine `aqua+`** | 36 botol PET 2 lapis & kaleng logam 3D, label kanvas 512×256, kaca *tempered* Fresnel | Pantulan kaca jernih; label kemasan terbaca jelas |
| **Aset Poly Haven (14 glTF)** | Pohon & semak (GPU wind shader), AC, kotak utilitas, lampu jalan, CCTV, pipa, talang, tempat sampah | Semua tekstur terikat penuh; daun bergerak halus tertiup angin |
| **Kota & Permukaan Tanah** | Bangunan 3D arsitektural bertingkat, aspal `asphalt_06`, viaduk beton, trotoar, *crosswalk* | Seluruh bangunan menapak tanah; bebas foto fasad datar |
| **Navigasi & Fisika** | `CatmullRomCurve3` (20.15s tour) + Free Walk WASD dengan *circle-vs-AABB sliding collision* | Pemain tidak menembus dinding, vending machine, atau PSD |

## 4. Optimasi Paket CSL

- Seluruh 6 tekstur tersemat dikonversi ke **WebP** untuk memangkas ukuran berkas dari ~781 KB menjadi **309 KB** (`SHA-256: 7bdcbdcebb3b441907ae4b2953325d6ac33217aefbe3fdca4b7b24c0c05b35a5`) tanpa menurunkan ketajaman visual.
- Diverifikasi dengan pemeriksa statis web app (`0 issues`) serta tangkapan layar langsung WebGL2 (`screenshot.png`).
