---
name: koenji-station-3d-threejs
description: Rekreasi 3D interaktif Stasiun Kōenji (高円寺駅 · JC 07) Tokyo pukul 17:25 Golden Hour menggunakan Three.js r170, Blender AgX + GTAO, GPU Path Tracing, Shinkansen N700S, 14 model glTF/GLB Poly Haven, dan kanopi baja PBR 2K.
---

# Kōenji Station 3D — Three.js 1:1 Physical Path Tracing

Rekreasi 3D interaktif berskala 1:1 dari peron layang **Stasiun Kōenji (高円寺駅 · JC 07)** di Jalur Chūō, Tokyo pada pukul **17:25 Golden Hour**. Dibangun dalam satu berkas HTML mandiri tanpa bundler (*single-file ES modules*) menggunakan Three.js r170, `AgXToneMapping`, `GTAOPass`, serta mode **GPU Path Tracing** (`three-gpu-pathtracer@0.0.23`).

## Arsitektur & Pipeline Visual

- **Renderer & Tone Mapping**: `THREE.WebGLRenderer` dengan `ACES`/`AgXToneMapping`, exposure terkalibrasi Golden Hour 17:25, serta `EffectComposer` + `GTAOPass` (Ground-Truth Ambient Occlusion).
- **Physical Path Tracing**: Toggle langsung ke `WebGLPathTracer` (`three-gpu-pathtracer@0.0.23`) dengan progresif BVH untuk pantulan kaca, bayangan lembut, dan Global Illumination murni.
- **Kamera & Navigasi**:
  - **1:1 Video Tour (20.15s)**: Jalur kamera sinematik berbasis `CatmullRomCurve3` mengikuti titik-titik ikonik peron.
  - **Free Walk (WASD + Mouse Look)**: Navigasi orang pertama dengan deteksi tabrakan *circle-vs-AABB* yang mulus (*sliding collision*) sehingga pemain tidak menembus dinding, pagar PSD, mesin penjual otomatis, atau tiang.
  - **Preset Kamera Instan**: Papan Stasiun, `aqua+` Vending Machine, Bangku & LED Keberangkatan, dan Sunset Kota Tokyo.

## Komponen 3D Realistis

1. **Shinkansen N700S ("Supreme") 2-Gerbong**:
   - Hidung aerodinamis hasil pahatan kurva, jendela penumpang bernuansa gelap, pantograf, bogie roda, serta celah peron realistis **48 cm**.
   - Pintu kereta teranimasi dan sejajar 1:1 dengan *Platform Screen Doors* (PSD) peron.
2. **Kanopi Peron Baja H-Beam PBR 2K**:
   - Struktur portal rangka baja H-beam, 210 rusuk atap bergelombang (*corrugated steel*) 3D dengan tekstur 2K PBR, *cable ladder tray*, lampu LED gantung, serta pengeras suara PA stasiun.
3. **Vending Machine `aqua+` 3D & Kaca Fresnel**:
   - 36 botol PET dua lapis dan kaleng logam 3D (bukan gambar datar) dengan label kemasan merek Jepang beresolusi `512×256`, rak harga LED `¥120–¥160`, panel pembayaran IC Suica/PASMO, di balik kaca *tempered* bening dengan refleksi Fresnel.
4. **Lingkungan Kota Tokyo & 14 Model glTF Poly Haven**:
   - Bangunan 3D arsitektural bertingkat (balkon, kusen jendela, unit AC eksternal, papan nama vertikal), bukan foto fasad datar.
   - Jalan raya aspal Tokyo (`asphalt_06`), viaduk beton layang, trotoar, *crosswalk*, dan pot tanaman — semua menapak di tanah tanpa bangunan melayang.
   - 14 aset glTF/GLB asli dari Poly Haven: pepohonan & semak dengan *vertex shader* animasi daun tertiup angin sepoi-sepoi, unit AC, kotak utilitas, lampu jalan, penghalang jalan, tutup saluran, tempat sampah, kamera CCTV, pipa industri, dan talang hujan.
   - Blok taktil disabilitas kuning (*tenji blocks*) dibuat secara 3D menggunakan `InstancedMesh`.

## Cara Pakai & Integrasi

1. Buka langsung berkas demo di browser modern dengan WebGL2:
   - Live CSL: `https://csl.biezz.my.id/demos/koenji-station-3d-threejs/index.html`
   - Lokal: jalankan server statis (`python3 -m http.server 8000`) lalu buka `demos/koenji-station-3d-threejs/index.html`.
2. Gunakan tombol HUD atas untuk mengganti mode **Path Tracing**, **Kereta** (buka/tutup pintu & kedatangan), **Waktu (17:25 Sore / Malam)**, **Audio Ambience**, dan **Toggle UI**.
3. Gunakan tombol bawah untuk **1:1 Video Tour**, **Free Walk (WASD)**, atau lompat ke preset sudut pandang.

## Batasan & Pitfalls

- Membutuhkan koneksi internet saat pertama kali dibuka untuk memuat modul ES Three.js dari CDN (`esm.sh`) dan aset glTF/tekstur PBR dari Poly Haven (`dl.polyhaven.org`).
- Mode **GPU Path Tracing** sangat intensif di GPU terintegrasi; disarankan menggunakan GPU diskrit atau menurunkan resolusi viewport saat mengaktifkannya.
- Audio ambien stasiun baru aktif setelah interaksi klik pertama mengikuti kebijakan *autoplay* browser.
