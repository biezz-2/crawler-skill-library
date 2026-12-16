---
name: oneshot-threejs-browser-game
description: Pola game browser one-shot Three.js — satu paragraf prompt (genre + stack + elemen visual konkret + tuntutan mutu) menjadi game playable satu file, dunia prosedural dari primitif tanpa aset, object pool, loop kumpul/hindari, verifikasi dimainkan. Klaster galeri Astra @theo/@mindblown_ai/@TokenGremlin/@norio + prompt @skirano; dossier research/oneshot-threejs-browser-game.md.
---

# One-Shot Three.js Browser Game

Satu entri pola, bukan satu game penulis. Galeri Astra dipenuhi klaim
"one-shotted": yang bisa dipelajari dan diulang adalah **bentuk
prompt + arsitektur game satu file**-nya, bukan videonya.

## Kapan dipakai

Prototipe game browser cepat, demo interaktif, game jam, halaman
kampanye yang harus playable dalam hitungan jam. Bukan untuk game
dengan aset berlisensi/IP pihak ketiga atau backend persisten.

## Prompt yang dibagikan (pendek, berkredit)

- @TokenGremlin (dari thread, dipotong): "Build a beautiful
  third-person 3D cycling game in Three.js, featuring endless
  sunflower fields, lush rolling green hills, winding dirt paths,
  towering power lines, and a majestic floating castle island in
  the sky." Lanjutannya (estetika, awan volumetrik, fisika sepeda,
  jubah merah) diringkas di dossier.
- @skirano (Pietro Schirano, dari thread): "Build me a granturismo
  like game, incredible graphics, use blender for all the assets.
  Your task is not just to reproduce the current state of the art,
  but to surpass it."

Pola: genre + stack (Three.js/Blender) + daftar elemen visual
konkret + satu tuntutan mutu. Median prompt galeri 161 karakter.

## Alur kerja

1. **Tulis prompt satu paragraf** mengikuti pola di atas; sebut
   stack, kamera (third-person), dan 4–6 elemen visual konkret.
2. **Satu file.** Three.js via CDN import map versi dipin (samakan
   versi addons), atau canvas bila harus offline. Hindari API usang
   (THREE.Geometry, outputEncoding) — sebut larangannya di prompt.
3. **Dunia dari primitif.** Bukit, tiang, bunga, kastel = geometri
   berkode dalam Group. Nol file aset = nol lisensi, nol loading.
4. **Dunia bergerak, pemain diam.** Objek didaur ulang (object
   pool; demo entri ini: pool 18 item bunga/batu + 170 bunga matahari
   dan 240 rumput `InstancedMesh`, bukan push/filter array),
   kecepatan naik dengan jarak, fog menyamarkan ujung dunia.
5. **Loop 10 detik.** Kumpulkan X (+skor), hindari Y (−nyawa),
   HUD skor/jarak/nyawa, keadaan kalah + restart. Kontrol keyboard
   + sentuh sejak awal.
6. **Render settings eksplisit.** Tone mapping ACES, bayangan,
   latar + fog warna sama; "3D abu-abu" biasanya empat baris ini.
7. **Verifikasi dimainkan.** Buka file, main ≥60 detik, uji
   tabrakan, skor, jeda, game-over, resize. Video bukan bukti.

## Parameter acuan demo entri ini

- Three.js r160 di-vendor lokal (import map, MIT): jalan tanah
  berkelok 42 segmen, 170 bunga matahari instanced, tiang listrik +
  kabel catenary, pulau kastel melayang, pesepeda berjubah merah
  mengayuh; ±185 draw call, ±105k segitiga, bayangan + ACES.
- Item spawn 650–1.150 ms dari pool 18 objek di 85 m depan, lajur
  −0,72/0/0,72, bunga +25, batu −1 hati (3 hati), kecepatan
  9 m/dtk + 1,35 tiap 250 m (maks 21).

## Output

- Satu index.html playable (klik langsung jalan).
- Prompt final + catatan iterasi (apa yang diperbaiki manual).

## QA / verifikasi

- Dimainkan manusia/agent ≥60 detik tanpa error konsol.
- Kalah mungkin, menang/skor bertambah, restart bersih.
- Tidak ada aset/IP pihak ketiga; merek game lain tidak dipakai.
- Klaim waktu bangun ("50 menit", "1j11m") dilabeli klaim penulis.

## Jebakan umum

- Percaya video one-shot tanpa memainkan hasilnya.
- Prompt spesifikasi panjang; pola yang bekerja justru padat visual.
- Mesh baru tiap spawn tanpa pool → memori naik, frame patah.
- Versi Three.js/addons tidak sama → layar hitam.
- Meniru game ber-IP (balap bermerek, karakter terkenal).

## Lisensi & atribusi

Metadata klaster dari galeri Astra (data.json 2026-12-13): @theo
Slopwater, @mindblown_ai balap formula Three.js, @TokenGremlin RPG
gotik + dunia sepeda, @norio scene Three.js. Game/video penulis
tidak disalin; demo orisinal. Fidelitas: partial terhalang.
