# Deep Dive — Game Browser One-Shot Three.js (klaster galeri Astra)

Status fidelitas: **partial terhalang** — game/video sumber tidak
dimainkan/ditonton; yang direkreasi pola prompt + arsitektur satu
file, dibuktikan dengan game Three.js orisinal yang playable
(dibangun ulang 2026-12-16, menggantikan demo canvas 2D lama).

## Sumber yang benar-benar dibuka (2026-12-15; dicek ulang 2026-12-16)

- [VERIFIED 2026-12-16] Cek ulang https://gpt6-3-library.vercel.app/data.json
  kini menjawab **HTTP 402 Payment Required** — metadata klaster tidak
  bisa lagi diverifikasi dari sumber hidup; catatan 2026-12-15 di bawah
  adalah bukti terakhir yang dibuka langsung.

- [VERIFIED] https://gpt6-3-library.vercel.app/data.json (updated
  2026-12-13, 528 item). Klaster terbaca:
  - @theo (Theo - t3.gg) 2026-12-11 21:35, games, "Slopwater:
    browser game built with Astra", 30,0 dtk, tanpa prompt,
    views 804.182.
  - @mindblown_ai 2026-12-12 21:22, games/threejs_racing_game,
    balap formula Three.js "one-shotted", playable di browser
    (tautan di postingan — tidak dibuka), 66,7 dtk, tanpa prompt,
    views 501.827.
  - @TokenGremlin 2026-12-12 01:58 RPG gotik Three.js 55,5 dtk
    tanpa prompt (views 643.138); 2026-12-12 02:54 dunia sepeda
    third-person Three.js 50,9 dtk **berprompt dari thread**
    (views 1.758.395); 2026-12-12 02:27 kota perang 42,7 dtk,
    klaim "50 minutes, 2% of $200 Pro plan quota" tanpa prompt.
  - @norio 2026-12-12 13:05, games/threejs_scene, "under 40
    minutes, one shot", penulis mencatat sign terbalik &
    Z-fighting, 20,1 dtk, tanpa prompt, views 1.379.118.
  - @skirano (Pietro Schirano) 2026-12-11 21:16, showcase
    berprompt dari thread, 75,0 dtk, views 663.823.
- [VERIFIED] research/astra-gallery.md — kandidat #5 + dua prompt
  berkredit + pola prompt (median 161 karakter, 35/528 berprompt).
- [VERIFIED via hasil pencarian] teknik game prosedural:
  Envato Tuts+ endless runner Three.js (semua visual berkode, fog,
  primitif) https://code.tutsplus.com/creating-a-simple-3d-endless-runner-game-using-three-js--cms-29157t ;
  object pool segmen jalan https://paprika3d.com/docs/guides/make-an-endless-runner ;
  import map versi dipin + API usang https://agentgames.dev/blog/how-to-make-a-3d-game-with-ai
  — diringkas kata sendiri.
- [GUESS — tidak terverifikasi] Model Astra, klaim waktu/quota
  ("50 menit", "1j11m", "under 40 minutes"), kualitas game asli.

## Prompt penulis yang dibagikan (pendek, berkredit)

- @TokenGremlin (thread, dipotong): "Build a beautiful third-person
  3D cycling game in Three.js, featuring endless sunflower fields,
  lush rolling green hills, winding dirt paths, towering power
  lines, and a majestic floating castle island in the sky."
  Lanjutan asli soal estetika Ghibli, awan volumetrik, vegetasi
  dinamis, fisika sepeda, jubah merah — diringkas, tidak disalin penuh.
- @skirano (thread): "Build me a granturismo like game, incredible
  graphics, use blender for all the assets. Your task is not just
  to reproduce the current state of the art, but to surpass it."

## Bahan persis

Metadata klaster di atas; tidak ada kode/game/video penulis yang
diambil. Demo memakai elemen visual dari prompt @TokenGremlin
(ladang bunga matahari, bukit, jalan tanah berkelok, tiang listrik,
pulau kastel melayang, jubah merah) sebagai daftar elemen — bukan
aset atau level penulis.

## Parameter demo (terukur dari demo sendiri, bangun ulang 2026-12-16)

- Three.js r160 nyata, di-vendor lokal (`demos/oneshot-threejs-browser-game/vendor/three.module.min.js`,
  MIT, import map) — jalan offline lewat http(s); modul ES tidak bisa
  dimuat dari `file://` (CORS), sama seperti demo vendor lain.
- Dunia primitif prosedural nol aset: jalan tanah berkelok 42 segmen
  daur ulang (tekstur tanah canvas prosedural), 170 bunga matahari
  `InstancedMesh` (batang/kelopak/inti), 240 rumpun rumput instanced,
  16 bukit, 18 pohon, 10 tiang listrik + kabel catenary 2 jalur,
  awan gumpalan, pulau kastel melayang (bendera berkibar, air terjun),
  pesepeda primitif (roda berputar, kaki mengayuh, jubah merah
  berombak vertex), debu roda, bayangan PCFSoft, ACES tone mapping,
  fog = warna horizon. Terukur headless: ±185 draw call, ±105k segitiga.
- Gameplay: lajur −0,72/0/0,72, pool 18 item spawn 650–1.150 ms di
  85 m depan, bunga +25 skor, batu −1 dari 3 hati (invuln 1,1 dtk),
  kecepatan 9 m/dtk +1,35/250 m (maks 21), kontrol ←/→/A/D + tombol
  sentuh, jeda, game-over + restart, mode atraksi sebelum mulai,
  `?play`, `?seed=` reproduksibel, hook QA `window.__game`.
- Verifikasi dimainkan (CDP headless SwiftShader, langkah deterministik
  `__game.stepSim`): bunga lajur pemain +25 skor; 3 batu → hati 3→0 →
  pesan game-over; steer kanan px→1, kiri px→−1; konsol bersih.
  Screenshot 1200×800 + `example.mp4` dari frame canvas asli.

## Lisensi

Game/video/prompt milik penulis masing-masing; prompt dikutip
pendek berkredit. Demo orisinal tanpa IP pihak ketiga (kastel
generik, tanpa merek balap). Three.js MIT bila dipakai versi CDN.

## Yang tidak terverifikasi

- Apakah game klaster benar playable sebaik videonya.
- Waktu bangun, jumlah iterasi "one-shot", model yang dipakai.

## Deviasi dari 1:1 + alasan

1. ~~Canvas 2D, bukan Three.js~~ — deviasi ini **dihapus** 2026-12-16:
   demo kini Three.js r160 sungguhan (vendor lokal, bukan CDN).
2. Satu game pola, bukan rekreasi Slopwater/balap/RPG/scene penulis.
3. Fisika sepeda disederhanakan jadi lajur + kemiringan badan.
4. Sumber hidup kini HTTP 402 (2026-12-16): metadata hanya dari
   pembukaan 2026-12-15, tidak terverifikasi ulang.

## Status fidelitas

**partial terhalang** — sebab persis: sumber hanya metadata +
dua prompt; game penulis tidak terjangkau untuk dimainkan/dibandingkan.
