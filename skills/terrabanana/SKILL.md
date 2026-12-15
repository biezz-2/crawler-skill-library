---
name: terrabanana
description: Ubah lukisan layout warna datar (legenda tetap batu/salju/hutan/air) menjadi terrain 3D di browser dengan Terrabanana xikhar - 4 panggilan fal Nano Banana 3 (satelit top-down, depth, normal, masker air), rekonstruksi ketinggian + erosi di worker, 6 material PBR three.js, ekspor height 16-bit s.d. 8K/GLB. Ringkasan kata sendiri dari repo xikhar/terrabanana; dossier research/terrabanana.md.
---

# Terrabanana

Lukis peta seperti papan permainan: warna datar legenda menyatakan tanah apa di mana.
Nano Banana 3 menerjemahkannya jadi citra satelit + peta kedalaman, browser membangun
terrain 3D-nya. Cocok untuk blockout level, latar game, dan eksplorasi bentuk lahan cepat.

Sumber: https://github.com/xikhar/terrabanana · Live: https://xikhar.github.io/terrabanana/
**Lisensi: repo tanpa berkas LICENSE saat dibaca** — pakai aplikasinya, jangan salin kodenya
ke proyekmu tanpa izin penulis.

## Kapan dipakai

Butuh terrain dari sketsa kasar (satu gunung, satu danau, sepetak hutan sudah cukup untuk
percobaan pertama), heightmap untuk engine, atau mesh GLB latar. Bukan untuk data ketinggian
nyata/survei: hasil rekonstruksi model, skala perkiraan.

## Input yang dibutuhkan

- Browser modern; 4 sampel bawaan terbuka **tanpa kunci**.
- Untuk generate sendiri: kunci fal milikmu (berbayar per panggilan; kunci disimpan di
  local storage browser dan menurut README hanya dikirim ke fal).
- Atau jalan lokal: Node, `npm install`, `npm run dev`, buka `http://localhost:5183`.

## Alur kerja

1. **Coba sampel dulu.** Buka salah satu dari 4 Samples di sidebar untuk melihat hasil jadi
   dan kontrol inspector (garis salju, sudut batu di lereng curam, campuran warna satelit,
   arah/tinggi matahari, exaggeration vertikal, mode inspect peta erosi) sebelum belanja.
2. **Paint layout.** Isi kanvas dengan warna legenda tetap — batu, salju, hutan, padang,
   pasir, air, sungai. Ini peta semantik, bukan lukisan bebas: warna di luar legenda tidak
   punya arti. Komposisi besar dan sederhana bekerja lebih baik daripada detail kecil.
3. **Generate terrain.** Empat panggilan fal: layout → satelit top-down tanpa bayangan
   (`google/nano-banana-3/edit`), lalu satelit → depth + normal + masker air
   (`google/nano-banana-3/dense-perception`). Sadari biayanya sebelum menekan tombol.
4. **Rekonstruksi + erosi (otomatis, di worker).** Depth memberi bentuk besar, normal relief
   halus; skala dikalibrasi dari kemiringan normal lalu difusi. Erosi droplet + termal
   menghasilkan peta wear/deposit/flow/occlusion.
5. **Tune material & cahaya.** 6 material PBR tileable ditempatkan menurut slope/altitude/
   peta erosi, ditinting warna satelit. Atur garis salju, ambang batu, matahari
   (tengah hari → golden hour), exaggeration sampai >2×.
6. **Ekspor.** Height 16-bit PNG/`.r16` (s.d. 8K dengan relief normal), normal map, masker,
   warna, mesh GLB, atau screenshot. Terrain tersimpan di IndexedDB browser ini saja —
   ekspor sebelum membersihkan data browser.

## Output

Terrain 3D yang bisa diorbit di browser + berkas ekspor di atas untuk engine/DCC lain.

## Jebakan umum

- Melukis seperti ilustrasi (gradasi, bayangan sendiri): model membaca legenda, bukan gaya.
- Mengira gratis karena jalan di browser: generate = 4 panggilan fal berbayar dari kuncimu.
- Ketinggian hasil fusi depth+normal adalah perkiraan artistik, bukan DEM.
- Tanpa LICENSE berarti kode/sampel/material repo tidak bebas disalin meski publik di GitHub.
- Hasil tersimpan lokal (IndexedDB); pindah browser/mesin = ekspor dulu.

Fidelitas entri ini: 1:1 dengan deviasi tercatat (demo prosedural lokal tanpa fal/three.js).
