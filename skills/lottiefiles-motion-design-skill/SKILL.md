---
name: lottiefiles-motion-design-skill
description: Keputusan timing/easing/koreografi sebelum kode animasi. Skill agen AI berisi prinsip motion design universal: timing, easing, koreografi, dan prinsip Disney yang diadaptasi untuk UI [VERIFIED].
---

# motion-design-skill (LottieFiles)

## Kapan dipakai

- Entrance dashboard: hero chart dulu, lalu kartu statistik, lalu sidebar, dengan stagger dan easing yang konsisten.
- Tag terkait: skill-agen, timing, easing, koreografi, lottie, ui-animation.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Komponen UI/adegan yang dianimasikan
- Personality brand dan konteks platform
- Stack animasi target
- Contoh konkret: `npx skills add LottieFiles/motion-design-skill`.

## Workflow

1. Pasang skill: npx skills add LottieFiles/motion-design-skill.
2. Tentukan personality archetype dan emosi yang ingin disampaikan sebelum menulis kode.
3. Pilih durasi/easing dari tabel timing-easing skill sesuai jenis interaksi.
4. Susun koreografi multi-elemen: urutan masuk, stagger, dan hierarki perhatian.
5. Terapkan di stack pilihan (CSS/GSAP/Motion/Lottie), lalu jalankan quality checklist skill.
6. Bila butuh file MP4/GIF/WebM/dotLottie, sambungkan Creator MCP sesuai README.

Artefak kunci yang harus ada sebelum lanjut: Tabel keputusan durasi/easing per interaksi.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh keputusan gerak

```text
interaksi: modal masuk
personality: tenang/profesional
durasi: singkat, easing keluar halus, tanpa bounce
koreografi: overlay dulu, panel menyusul, fokus terakhir
```

- Bila butuh ekspor file, sambungkan Creator MCP:
  `claude mcp add --transport http --scope user creator-mcp https://creator.mcp.lottiefiles.com/mcp`

## Output

- Keputusan timing/easing/koreografi
- Kode animasi di stack target
- Hasil review quality checklist

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Skill ini mengajarkan keputusan gerak, bukan renderer; jangan harap file video tanpa Creator MCP/tool lain
- Jangan campur banyak archetype dalam satu permukaan UI
- Perhatikan aksesibilitas gerak (prefers-reduced-motion) sesuai referensi context-adaptation

## Sumber + lisensi

- Sumber tugas: https://t.co/ZmHcs4xY2P
- URL ter-resolve: https://github.com/LottieFiles/motion-design-skill (HTTP 200) [VERIFIED]
- Lisensi: MIT
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
