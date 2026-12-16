---
name: nano-banana-live2d-rig
description: Belah satu potret karakter jadi 25 bagian RGBA pixel-locked dengan Nano Banana 3 di Google Flow (master 2K green-screen, belah in-place + inpaint), ekstrak dengan skrip PIL/NumPy, lalu animasikan di viewer WebGL2 zero-dependency gaya Live2D (mesh deformable, stencil sklera, spring rambut/ekor, 7 ekspresi, 6 motion, layer split). Ringkasan kata sendiri dari repo fanhhh1103/nano-banana-3-live2d-rig (MIT); dossier research/nano-banana-live2d-rig.md.
---

# Nano Banana 3 Live2D Rig

Satu ilustrasi datar tidak perlu digambar ulang per lapis secara manual: model gambar
membelahnya in-place pada kanvas yang sama, meng-inpaint daerah yang tadinya tertutup,
dan skrip lokal memotongnya jadi bagian-bagian rig yang siap digerakkan fisika spring.

Sumber: https://github.com/fanhhh1103/nano-banana-3-live2d-rig (MIT). Karakter contoh repo
adalah maskot paus DeepSeek — pakai karaktermu sendiri; MIT repo bukan hak atas karakter itu.

## Kapan dipakai

Avatar VTuber ringan, maskot web interaktif, atau prototipe rig dari satu ilustrasi.
Bukan pengganti Live2D Cubism resmi: formatnya kustom (PNG + manifest + viewer WebGL2),
bukan `.moc3`, jadi jangan janjikan bisa langsung masuk VTube Studio.

## Input yang dibutuhkan

- Karakter hadap depan yang jelas siluetnya (buat sendiri / berhak pakai).
- Google Flow + Nano Banana 3 untuk master dan pembelahan (kuota/kredit tergantung akun;
  klaim penulis 2K 0 kredit jangan dijadikan janji).
- Python dengan PIL + NumPy untuk ekstraktor; browser WebGL2 + server statis untuk viewer.

## Alur kerja

1. **Master 2K green-screen.** Generate/tempatkan potret hadap depan di latar hijau murni
   `#00FF00` agar chroma key bersih. Pose netral, mata terbuka, mulut tertutup, rambut dan
   aksesori tidak terpotong tepi.
2. **Belah in-place di Flow.** Pada gambar 2K yang sama, pisahkan lapisan besar: `body`,
   `back_hair`, `whale_tail` (atau ekor/aksesori belakang karaktermu), `front_hair`,
   `headdress_ears`, `head_clean` (wajah dahi bersih tanpa poni). Dari `head_clean` turunkan
   `closed_eyes`, `open_mouth`, `blank_skin`. Kunci keberhasilannya: model meng-inpaint
   daerah tersembunyi (dahi di bawah poni, bahu di belakang rambut, pangkal ekor) sambil
   tetap pixel-locked ke posisi asal — jangan generate ulang dari nol per bagian.
3. **Ekstrak 25 bagian.** Simpan hasil mentah ke `raw_flow/*.png`, jalankan
   `scripts/build_rig_assets.py`: chroma-key + beda wajah menghasilkan 25 PNG transparan
   tight-crop, despilled, RGB-edge-bled, plus `assets/parts/rig_manifest.json`.
   Rincian 25: ekor, rambut belakang, badan/gaun, telinga sirip ×2, hiasan + pita, wajah
   dasar, per mata sklera/iris/kelopak/bulu mata/mata tertutup, alis ×2, mulut ×4
   (closed/open/pout/surprised), poni, ahoge.
4. **Rig + viewer.** Sajikan root repo (`python3 -m http.server 8000`), buka
   `viewer/index.html`. `engine.js` (~500 baris WebGL2 nol library) menggambar mesh
   deformable dengan stencil sklera; `rig.js` mengatur kinematika kepala 2.5D, alis
   3 parameter, dan spring-damper orde-2 untuk poni/side lock/rambut belakang/ahoge/
   telinga/ekor/bounce.
5. **Uji ekspresi, motion, layer.** 7 ekspresi (Normal, Pout, Blush, Wink, Surprised,
   Sleepy, Thinking) dan 6 motion (Nod, Head Tilt, Talk, Ocean Breeze, Bounce, Tail Wag).
   Drag kiri = gaze + putar kepala, klik = hop, drag kanan/scroll = pan/zoom,
   R reset, M wireframe mesh mengikuti siluet, E exploded layer split untuk memeriksa
   tiap bagian tidak bocor/hilang.

## Output

Folder `assets/parts/` berisi 25 PNG RGBA + `rig_manifest.json`, dan viewer statis yang
bisa di-host di mana saja. Opsional `scripts/compose_audio.py` untuk soundtrack/SFX prosedural.

## Jebakan umum

- Generate tiap bagian terpisah dari prompt baru: posisi dan gaya melayang, rig tidak
  pixel-locked. Belah harus in-place pada master yang sama.
- Green-screen bocor ke tepi rambut terang/transparan: periksa despill dan edge-bleed
  di layer split sebelum menyalahkan rig.
- Mata tanpa lapisan sklera/iris/kelopak terpisah tidak bisa gaze-tracking + kedip bersih.
- Membuka viewer via file://: aset gagal termuat; wajib server statis.
- Mengira ini Live2D resmi: ini rig gaya Live2D kustom; ekspor Cubism adalah pekerjaan lain.

Fidelitas entri ini: 1:1 dengan deviasi tercatat (demo WebGL2 rekonstruksi sendiri: UI/parameter/grid mengikuti viewer+manifest asli, karakter 25 bagian dilukis canvas sendiri, bukan aset repo/maskot DeepSeek).
