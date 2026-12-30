# Kōenji Station 3D — Three.js 1:1 Physical Path Tracing

Rekreasi 3D interaktif peron layang **Stasiun Kōenji (高円寺駅 · JC 07)** Tokyo pukul 17:25 Golden Hour dengan Three.js r170, Blender `AgXToneMapping` + `GTAOPass`, mode **GPU Path Tracing**, Shinkansen N700S, 14 model glTF/GLB Poly Haven, vending machine 3D berbotol asli, dan kanopi baja PBR 2K.

![Preview Kōenji Station 3D](../../demos/koenji-station-3d-threejs/screenshot.png)

## Akses Cepat

- **Live Demo Interaktif**: [https://csl.biezz.my.id/demos/koenji-station-3d-threejs/index.html](https://csl.biezz.my.id/demos/koenji-station-3d-threejs/index.html)
- **Halaman Entri CSL**: [https://csl.biezz.my.id/#/entry/koenji-station-3d-threejs](https://csl.biezz.my.id/#/entry/koenji-station-3d-threejs)
- **Dokumentasi Skill**: [SKILL.md](./SKILL.md)
- **Catatan Riset & Spesifikasi 1:1**: [research/koenji-station-3d-threejs.md](../../research/koenji-station-3d-threejs.md)

## Sorotan Utama

- **Render Sinematik**: `AgXToneMapping` + `GTAOPass` dan toggle **GPU Path Tracing** (`three-gpu-pathtracer@0.0.23`).
- **Shinkansen N700S**: 2 gerbong dengan celah peron 48 cm dan pintu otomatis sejajar 1:1 dengan *Platform Screen Doors*.
- **14 Aset Poly Haven glTF + Animasi Angin**: Pepohonan dengan *GPU vertex shader* goyangan daun, CCTV, lampu jalan, unit AC, pipa, dan talang.
- **Detail Mikro Realistis**: 36 botol PET & kaleng 3D dengan label merek Jepang 512×256 di balik kaca Fresnel, blok taktil `InstancedMesh`, serta kanopi baja H-beam 210 rusuk bergelombang PBR 2K.
- **Navigasi Penuh**: Tur video 20.15 detik (`CatmullRomCurve3`) dan *Free Walk* WASD dengan *sliding collision* (circle-vs-AABB).
