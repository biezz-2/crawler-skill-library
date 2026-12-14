---
name: three-js
description: Pustaka JavaScript untuk grafis 3D di browser, terverifikasi dari repo mrdoob/three.
---

# three.js

## Kapan dipakai

Saat halaman butuh 3D real-time yang bisa diinteraksikan, bukan video atau gambar statis.

## Input

- Model 3D/tekstur
- Parameter kamera dan cahaya
- Ukuran canvas

## Workflow

Instalasi/akses: `npm install three`

1. Pasang three di proyek web dan buat canvas/renderer WebGL.
2. Bangun Scene, PerspectiveCamera, dan lampu sesuai komposisi.
3. Tambahkan mesh/model (mis. GLTF) serta material dan tekstur.
4. Atur kontrol orbit/scroll dan loop requestAnimationFrame.
5. Tangani resize, devicePixelRatio, dan fallback bila WebGL gagal.
6. Ukur FPS dan ukuran aset, lalu optimalkan geometri/tekstur.

Catatan pelaksanaan:

- Kerjakan pada proyek uji dulu sebelum produksi.
- Catat versi, commit, atau tanggal pengambilan sumber.
- Sesuaikan hasil dengan design token dan identitas merek.
- Simpan screenshot sebelum dan sesudah.

## Output

- Adegan 3D interaktif di browser
- Screenshot/frame render

Contoh penggunaan: Hero produk 3D yang bisa diputar pengguna sebelum membeli.

## QA/verifikasi

- Cek FPS dan waktu muat di perangkat kelas menengah.
- Periksa resize, rotasi kamera, dan fallback WebGL.
- Pastikan tidak ada objek hilang karena clipping kamera.
- Periksa tampilan mobile dan desktop.
- Pastikan tidak ada regresi fungsi.

## Jebakan umum

- Model besar membuat loading lambat dan FPS turun di GPU lemah.
- Lupa dispose geometri/material saat komponen unmount menimbulkan kebocoran memori.
- Aset model pihak ketiga tetap butuh lisensi sendiri, MIT hanya untuk pustakanya.

## Sumber + lisensi

- Sumber awal: https://t.co/qh760nmO4I
- URL ter-resolve: https://github.com/mrdoob/three.js
- Status HTTP saat dicek: 200
- Lisensi: MIT (terverifikasi via GitHub API publik).
- Tingkat verifikasi: verified.
- Ringkasan ditulis ulang; fitur hanya dari meta/API yang terbaca.
- Periksa ulang sumber sebelum pemakaian komersial.

## Checklist rilis

- [ ] Sumber dan lisensi dicatat.
- [ ] Diuji mobile dan desktop.
- [ ] Aksesibilitas dasar lolos.
- [ ] Performa tidak menurun berarti.
- [ ] Screenshot final disimpan.
