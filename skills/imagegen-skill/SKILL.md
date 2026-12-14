---
name: imagegen-skill
description: Pembuatan/edit gambar raster aset visual. Skill sistem Codex untuk membuat/mengedit gambar raster: foto, ilustrasi, tekstur, sprite, mockup, dan cutout transparan [VERIFIED].
---

# $imagegen skill (openai/skills)

## Kapan dipakai

- Membuat tekstur kertas dan sprite ikon untuk adegan motion, lalu menyimpannya sebagai aset proyek.
- Tag terkait: image-generation, sprite, tekstur, aset-visual, codex-skill.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Prompt visual atau gambar referensi
- Tujuan aset dan ukuran/rasio
- Lokasi simpan di proyek
- Contoh konkret: Prompt spesifik + lokasi simpan proyek.

## Workflow

1. Tentukan intent: generate baru atau edit gambar yang ada.
2. Tentukan strategi: satu aset, banyak varian (satu panggilan per aset), atau batch CLI eksplisit.
3. Susun prompt spesifik: subjek, gaya, komposisi, latar, batasan yang tidak boleh berubah.
4. Generate dengan tool bawaan; edit gambar lokal muat dulu agar terlihat di konteks.
5. Pindahkan hasil terpilih dari $CODEX_HOME/generated_images ke workspace proyek.
6. Simpan versi sibling (hero-v2.png) alih-alih menimpa aset lama tanpa izin.

Artefak kunci yang harus ada sebelum lanjut: PNG terpilih di workspace, bukan hanya generated_images.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh prompt aset

```text
Tekstur kertas krem, serat halus, cahaya rata, tanpa teks,
tileable, cocok sebagai latar adegan motion 1920x1080.
```

- Untuk edit: sebutkan invarian yang tidak boleh berubah (wajah, logo, komposisi).
- CLI `scripts/image_gen.py` (generate/edit/generate-batch) hanya atas permintaan eksplisit.

## Output

- File gambar raster (PNG dsb.)
- Varian aset visual

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Jangan beralih ke CLI fallback otomatis; CLI butuh OPENAI_API_KEY dan permintaan eksplisit
- Jangan pakai untuk memperluas sistem ikon/logo vektor yang sudah ada
- Aset proyek jangan tertinggal hanya di folder generated_images bawaan

## Sumber + lisensi

- Sumber tugas: https://t.co/ATvUjnleJ2
- URL ter-resolve: https://github.com/openai/skills/tree/main/skills/.system/imagegen (HTTP 200) [VERIFIED]
- Lisensi: Apache-2.0
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
