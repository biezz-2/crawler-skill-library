# Vendor demo game-studio-plugin

Semua file di folder ini (dan `../assets/`) divendor lokal agar demo tampil
offline/headless tanpa jaringan. Plugin Game Studio tidak memin versi npm;
versi di bawah pilihan demo, dinyatakan terbuka di halaman demo.

| File | Asal | Lisensi |
|---|---|---|
| `three.module.min.js` | `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js` | MIT, Copyright 2010-2023 three.js authors — teks penuh di `LICENSE` |
| `loaders/GLTFLoader.js` | `https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js` | MIT (three.js authors) |
| `utils/BufferGeometryUtils.js` | `https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/BufferGeometryUtils.js` | MIT (three.js authors) |
| `rapier.es.js` | `@dimforge/rapier3d-compat@0.14.0` via `https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.14.0/rapier.es.js` (WASM ter-inline base64) | Apache-2.0 — teks penuh di `LICENSE-rapier.txt` |
| `../assets/RobotExpressive.glb` | `https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/RobotExpressive/RobotExpressive.glb` | CC0 1.0 — model Tomás Laulhé, modifikasi Don McCurdy (README folder aslinya di repo three.js r160) |

Satu-satunya perubahan dari file asal: baris komentar
`//# sourceMappingURL=rapier.es.js.map` dihapus dari `rapier.es.js`
(sourcemap tidak ikut divendor; tanpa penghapusan browser meminta file
yang tidak ada). Isi kode tidak diubah.

sha256 (2026-12-16):
- `three.module.min.js` `3e690ac7d180b0aadf0891bea39eec643e29e2d3e75c99b18689518665f69ba6`
- `loaders/GLTFLoader.js` `d073b438e6a07e1359741dd5d6c76c953420cc0d4fd84eb1bdde94315540e6a3`
- `utils/BufferGeometryUtils.js` `9be041e96308775d00e2695cc607645b9a9b64fd7c0e759dd8f7c00a8d92becb`
- `rapier.es.js` `5283e715dfa09351c0bf02fa3f7416e443999455022735c4cb80d2c679a3f399`
  (setelah penghapusan baris sourceMappingURL; file asal jsdelivr
  `b9f252644ebf751f84c598c6c146e62d61b35cca43cedb494de94e0368437ea2`)
- `../assets/RobotExpressive.glb` `047f5e5fb3bb6d378bd1df16ca6137f2a596c99b3a1b5690b4020c05aaf6f319`
