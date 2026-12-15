---
name: nano-banana-render
description: Render adegan Blender jadi gambar/video AI tanpa GPU lokal memakai Nanode AI Render Engine (Kovname/nano-banana-render) - blockout/Depth-Mist/Eevee dikunci kamera lalu di-render Nano Banana 3 s.d. 8K RGBA transparan atau video Gemini Omni 1.2 720p, dengan kredit Nanode atau BYOK kunci Gemini, antrean job dan Render History di dalam Blender 4.5-5.2. Ringkasan kata sendiri dari repo Kovname/nano-banana-render v2.9.5 (GPL-3.0); dossier research/nano-banana-render.md.
---

# Nano Banana Render (Nanode)

GPU lokal bukan lagi penentu resolusi render: adegan Blender memberi kamera, geometri, dan
pass panduan; model cloud yang mengecat material, cahaya, dan detailnya. Add-on GPL-3.0,
layanan rendernya berbayar kredit atau kunci Gemini sendiri (BYOK).

Sumber: https://github.com/Kovname/nano-banana-render · Situs/dokumen/harga: nanode.tech.
Angka kredit di bawah dari README v2.9.5 — cek ulang harga sebelum belanja.

## Kapan dipakai

Blockout produk/arsitektur/karakter yang butuh render jadi cepat, cutout RGBA untuk
komposit, tekstur mesh, atau video dari guide animasi — terutama di laptop/Mac tanpa VRAM
besar. Bukan pengganti Cycles untuk render fisik yang harus deterministik dan bisa diulang
pixel-perfect: hasil AI bisa menggeser detail halus meski kamera terkunci.

## Input yang dibutuhkan

- Blender 4.5–5.2 (Windows/macOS/Linux), add-on Nanode terpasang sebagai Extension.
- Akun Nanode (100 kredit starter setelah login Google, klaim penulis) **atau** kunci
  Gemini API pribadi mode BYOK (melewati kredit Nanode, biaya ke kuota Google-mu).
- Adegan dengan kamera final + pass panduan: blockout, Depth/Mist, atau render Eevee;
  opsional style reference, masker, dan prompt subjek/gaya.

## Alur kerja

1. **Kunci kamera & geometri.** Susun blockout/komposisi final di Blender. Pilih render
   engine Nano Banana, mode Depth Map (Mist) untuk bentuk kuat atau Regular/Eevee untuk
   warna dan material awal yang ingin dipertahankan.
2. **Iterasi murah di 1K.** Model default Nano Banana 3: 1K = 10 kredit, 2K = 15,
   4K = 60, 8K = 120. Draft berulang di 1K (atau Nano Banana 2 Lite 1K = 5 kredit),
   naikkan hanya setelah komposisi dan prompt beres. Biaya persis tampil sebelum job jalan.
3. **Atur background.** Auto mengikuti `Film > Transparent`, Opaque untuk gambar penuh,
   Transparent (RGBA) untuk cutout alpha native — prompt cukup menyebut subjeknya.
4. **Render F12 + antrean.** Job masuk antrean; kredit direservasi dan menurut README
   refund otomatis bila API/safety gagal. Hasil terungkap gelombang atas-ke-bawah
   (efek GPU 60 FPS, bisa dimatikan di Preferences) ke Render Result OCIO AgX/Filmic,
   tersimpan di Render History sebagai packed image RGBA.
5. **Perbaiki di AI Editor.** Inpaint masker, Smart Points untuk edit lokal, Remove
   Background, atau Direct Upscale 2K/4K/8K yang mempertahankan komposisi/cahaya/alpha.
6. **Video bila perlu.** Omni Engine: capture guide animasi Eevee/Workbench, render ulang
   Gemini Omni 1.2 Flash 720p 4/6/8/10 detik 16:9 atau 9:16 dengan audio, strip masuk
   Video Sequencer. AI Texturing: proyeksi tekstur PBR/stylized dari kamera ortografik
   multi-sudut ke mesh.

## Output

Render 1K–8K (PNG RGBA bila transparan), cutout, tekstur mesh, strip video 720p di
Sequencer, dan Render/Video History yang bisa dipulihkan ke scene.

## Jebakan umum

- Langsung 8K: 120 kredit sekali tembak untuk komposisi yang belum tentu benar.
  Iterasi 1K → upscale adalah alur yang dirancang penulisnya.
- Mengira add-on GPL-3.0 = render gratis: inferensi cloud tetap kredit/BYOK + internet.
- Prompt mengulang seluruh adegan: kamera/geometri sudah dari pass panduan; prompt
  untuk subjek, material, cahaya, gaya. Style reference jangan sampai menyalin subjeknya.
- Detail kecil (teks label, jari, pola) bisa berubah antar-render; periksa di 100% zoom,
  jangan janji ke klien sebelum melihat hasil final.
- Klaim 0 GB VRAM/8K/refund adalah klaim penulis; uji satu job kecil di mesin dan akunmu
  sebelum menjadikannya jalur produksi.

Fidelitas entri ini: 1:1 dengan deviasi tercatat (demo simulasi lokal, bukan render cloud).
