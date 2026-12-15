# Audit 1:1 — game-studio-plugin (2026-12-15)

## Bukti
- Sumber sah dibuka ulang: clone sparse `openai/plugins`
  `plugins/game-studio`, HEAD `b81fd9e` (2026-12-14). `plugin.json`
  v0.1.2, OpenAI, MIT, brandColor `#0F766E` [VERIFIED].
  `references/threejs-vanilla-starter.md` +
  `rapier-integration-starter.md` dibaca ulang: bg `#101418`, FOV 60,
  ambient 0,7, directional 1,2 di (4,6,3), mesh `#3dd9b8`,
  `setPixelRatio(min(dpr,2))`, Rapier `World y=-9,81`, step lalu
  salin `translation()` — semua persis di demo.
- Screenshot GitHub GAGAL: `ERR_TUNNEL_CONNECTION_FAILED`.
  `game-studio-plugin-sumber.png` = kartu bukti berlabel dari clone.
- Hasil: `game-studio-plugin-hasil.png` (WebGL asli via HTTP +
  `--enable-unsafe-swiftshader`), `-frame-peti.png` (peti jatuh,
  timer 1,0 dtk), `-hasil-mobile.png` (390×844).
- Timing fisika: fixed-timestep 1/60, gravitasi −9,81, lompat
  vy 6,4 (≈2,09 m), 8 inti, HUD DOM low-chrome (chip objektif +
  strip status + hint transien).

## Perbedaan ditemukan
- **Cacat berat**: `.stage` tanpa tinggi eksplisit; poster/HUD
  absolute, canvas hanya ada bila modul Three termuat. Di `file://`
  (CORS modul) atau WebGL headless gagal, stage kolaps tinggi 0 —
  screenshot katalog lama hanya menampilkan tombol, arena hilang.
- Hint tidak pernah memudar sendiri (anggaran HUD: prompt transien).
- Rapier WASM + GLB + TypeScript/Vite diganti padanan satu-file
  (deviasi lama, dinyatakan di demo + dossier).

## Perbaikan (slug ini saja)
- `.stage{height:540px}` (440px mobile), poster `height:100%`:
  fallback poster+HUD+banner kini selalu terlihat bila Three gagal.
- Hint memudar otomatis 6 dtk; cahaya titik mengikuti pemain +
  pilar latar untuk kedalaman arena.
- Deep-link playtest `?jatuh=1` / `?drawer=1`.
- `screenshot.png` diregenerasi dari WebGL asli; validator 0 error.

## Deviasi tersisa
Fisika integrator AABB setara pola bridge Rapier, bukan Rapier asli;
geometri prosedural, bukan GLB; jalur Phaser/R3F hanya keputusan
routing di drawer. Screenshot sumber terhalang proxy.

## Vonis
**Parameter starter + routing + anggaran HUD 1:1 terverifikasi**;
mesin fisika/aset padanan tercatat. Label katalog sah dengan
pengertian itu.
