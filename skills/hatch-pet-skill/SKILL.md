---
name: hatch-pet-skill
description: Spritesheet pet animasi atlas 8x9. Skill untuk membuat, memperbaiki, memvalidasi, dan mengemas pet animasi kompatibel Codex berupa atlas spritesheet 8x9 dengan sel tak terpakai transparan [VERIFIED].
---

# $hatch-pet skill (openai/skills)

## Kapan dipakai

- Maskot perusahaan diubah menjadi pet animasi Codex dengan baris idle, running, dan state lain dalam satu atlas.
- Tag terkait: spritesheet, karakter, pet, atlas-8x9, codex-skill.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Konsep/brand/referensi karakter
- Nama dan deskripsi pet (opsional, bisa diinfer)
- Skill $imagegen terpasang
- Contoh konkret: Base pet kanonis + strip per state.

## Workflow

1. Tentukan nama, deskripsi, dan referensi karakter; bila brand saja, jalankan discovery dari sumber resmi dulu.
2. Muat skill $imagegen dari ${CODEX_HOME:-$HOME/.codex}/skills/.system/imagegen/SKILL.md.
3. Generate base pet sebagai referensi kanonis untuk semua baris animasi.
4. Generate strip per state animasi dengan prompt ringkas spesifik-state, satu worker per job visual.
5. Ekstrak frame, validasi baris, susun atlas 8x9 dengan skrip deterministik skill.
6. Buat contact sheet + motion preview untuk QA visual, lalu kemas pet.json.

Artefak kunci yang harus ada sebelum lanjut: Atlas 8x9 + pet.json + contact sheet.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh struktur hasil

```text
pet/
  atlas-8x9.png      # sel tak terpakai transparan
  pet.json           # manifest paket
  qa/contact-sheet.png
  qa/motion-preview.gif
```

- Strip `running-left` boleh dimirror dari `running-right` yang sudah disetujui, sesuai skrip skill.
- Validasi baris gagal berarti perbaiki baris itu, bukan generate ulang semua.

## Output

- Atlas spritesheet 8x9 transparan
- pet.json
- Contact sheet dan preview gerak QA

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Jangan panggil Image API/CLI langsung; semua generasi lewat $imagegen
- Hindari menyalin logo/teks terbaca dari brand ke sprite
- Jangan buka semua PNG hasil generate di konteks induk; cukup contact sheet final untuk QA

## Sumber + lisensi

- Sumber tugas: https://t.co/cDdBUV5L40
- URL ter-resolve: https://github.com/openai/skills/tree/main/skills/.curated/hatch-pet (HTTP 200) [VERIFIED]
- Lisensi: Apache-2.0
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
