---
name: game-studio-plugin
description: Routing stack game browser 2D/3D + playtest. Plugin payung untuk merancang, memprototipe, dan merilis game browser 2D/3D dengan skill spesialis dan referensi starter [VERIFIED].
---

# Game Studio (plugin openai/plugins)

## Kapan dipakai

- Adegan interaktif 3D React: React Three Fiber untuk scene, Rapier untuk fisika, HUD DOM untuk skor dan menu.
- Tag terkait: game-browser, threejs, react-three-fiber, rapier, phaser, gltf.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Konsep game dan platform target
- Pilihan stack 2D/3D dan framework
- Aset sprite/model GLB
- Contoh konkret: Klasifikasi Phaser vs Three.js vs React Three Fiber.

## Workflow

1. Klasifikasi dulu: 2D Phaser, 3D Three.js polos, 3D React Three Fiber, atau pipeline aset.
2. Kunci fantasi game, verb pemain, core loop, dan durasi sesi target.
3. Route ke skill spesialis: three-webgl-game, react-three-fiber-game, phaser-2d-game, sprite-pipeline, atau web-3d-asset-pipeline.
4. Bangun HUD DOM di atas canvas; untuk 3D pakai HUD low-chrome agar playfield dominan.
5. Aset 3D dikirim sebagai GLB/glTF 2.0; fisika mengikuti referensi rapier-integration-starter.
6. Tutup dengan playtest browser (game-playtest) sebelum menyebut siap produksi.

Artefak kunci yang harus ada sebelum lanjut: Prototipe + hasil playtest browser.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh routing

```text
"game platformer 2D"        -> phaser-2d-game
"scene 3D di app React"     -> react-three-fiber-game
"scene 3D Vite polos"       -> three-webgl-game
"model GLB terlalu besar"   -> web-3d-asset-pipeline
"cek performa di browser"   -> game-playtest
```

- Referensi starter tersedia: rapier-integration-starter, gltf-loading-starter, threejs-vanilla-starter.

## Output

- Prototipe game browser
- Rencana stack + pipeline aset
- Hasil playtest QA

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Jangan mulai dari 3D bila kebutuhan sebenarnya 2D; plugin ini default Phaser untuk 2D
- Babylon/PlayCanvas hanya jalur perbandingan, bukan default kode plugin
- Lisensi MIT hanya terverifikasi di plugin.json; repo openai/plugins tanpa lisensi repo-level

## Sumber + lisensi

- Sumber tugas: https://t.co/H0lY8fzBlJ
- URL ter-resolve: https://github.com/openai/plugins/tree/main/plugins/game-studio (HTTP 200) [VERIFIED]
- Lisensi: MIT (plugin.json)
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
