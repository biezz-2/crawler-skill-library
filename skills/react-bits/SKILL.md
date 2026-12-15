---
name: react-bits
description: Pakai komponen React beranimasi React Bits (Aurora, BlurText, SplitText, dll.) sebagai source milik proyek via shadcn CLI/jsrepo — parameter persis, lisensi MIT + Commons Clause.
---

# React Bits

## Kapan dipakai

Saat landing page React butuh satu efek khas yang matang — latar shader
(Aurora), teks animasi (BlurText/SplitText), kartu/mikro-interaksi — tanpa
menulis animasinya dari nol. Dossier: `research/react-bits.md`;
demo clean-room: `demos/react-bits/index.html`.

## Bahan asli

- Katalog 215+ komponen gratis: Text Animations 33, Animations 38,
  Components 48, Micro 34, Backgrounds 63 [VERIFIED repo 2026-12-15].
- Setiap komponen empat varian: JS/TS × CSS/Tailwind (TW), terpasang sebagai
  source di proyekmu — bukan paket runtime.
- Dependensi per komponen belum terverifikasi ulang ke versi kini:
  BlurText → Motion, Aurora → OGL (WebGL), keluarga SplitText/scroll
  → GSAP + @gsap/react semuanya [LIKELY dari registry lama; snippet
  kini mengindikasikan Aurora mungkin WebGL mentah]; selalu cek tab
  Code halaman komponennya sebelum menyebut dependensi.

## Instalasi asli

```bash
npx shadcn@latest add @react-bits/BlurText-TS-TW
npx shadcn@latest add @react-bits/Aurora-TS-TW
# alternatif jsrepo:
npx jsrepo@latest add https://reactbits.dev/r/BlurText-TS-TW
# registry untuk shadcn MCP: "@react-bits": "https://reactbits.dev/r/{name}.json"
```

Akhiran memilih varian: `SplitText-TS-TW`, `Aurora-JS-CSS`, dst. Alternatif
salin manual dari tab Code + pasang dependensi yang tercantum di sana.

## Komponen khas + parameter

### Aurora (Backgrounds)
Props inti `colorStops`, `amplitude`, `blend`, `speed`; versi kini
juga disebut punya `height`, `glow`, `layers`, `direction`,
`mouseInteraction` (tirai hanyut mengikuti kursor), `intro`,
`opacity`, `lightMode`, `paused` [LIKELY — snippet registry, bukan
tab Code resmi]. Default inti [LIKELY]:
`colorStops=['#5227FF','#7cff67','#5227FF']`, `amplitude=1.0`, `blend=0.5`,
`speed=1.0`. Taruh sebagai latar absolut penuh-seksi di belakang konten;
pastikan kontras teks di atasnya dan sediakan `speed=0`/statis untuk
reduced-motion (komponennya sendiri tidak mengecek media query [LIKELY]).

### BlurText (Text Animations)
Props `text`, `animateBy='words'|'letters'`, `direction='top'|'bottom'`,
`delay` (ms antar segmen), `stepDuration` (detik/langkah), `threshold=0.1` (IntersectionObserver;
demo clean-room entri ini mengimplementasikannya sungguhan).
Keyframes bawaan [LIKELY]: blur(10px)/opacity 0/y −50px → blur(5px)/0.5/+5px
→ blur(0)/1/0 (direction top; bottom membalik tanda y). Default delay/
stepDuration berbeda antar versi terindeks (200ms/0.35s vs 50ms/0.06s) —
verifikasi di tab Code versi yang kamu pasang, jangan hafalkan.

## Workflow

1. Pilih maksimal 1 latar + 1 teks animasi per halaman; lebih dari itu ramai.
2. Pasang varian yang cocok stack proyek (TS/TW untuk proyek TS+Tailwind).
3. Sesuaikan props ke design token (colorStops merek, amplitude/blend halus).
4. Uji: reduced-motion, keterbacaan selama animasi, FPS latar WebGL di GPU
   lemah, bundle setelah dependensi (motion/ogl/gsap) masuk.

## Lisensi — baca sebelum menyalin ke mana pun

MIT + **Commons Clause** [VERIFIED]: boleh dipakai di produk pribadi/
komersial, **tidak boleh menjual/mensublisensikan/mendistribusikan ulang
komponennya sendiri**, termasuk port ke framework lain. Jadi: pasang ke
proyekmu boleh; menyalin source-nya ke repo/kit publik tidak boleh —
untuk demo publik buat implementasi clean-room dari parameter terdokumentasi
+ atribusi. React Bits Pro adalah produk berbayar terpisah.

## Sumber + atribusi

- https://reactbits.dev/ · https://github.com/DavidHDev/react-bits
- Penulis: David Haz. Kreditkan saat memakai; tautkan sumber aslinya.
