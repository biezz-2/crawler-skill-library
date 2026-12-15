---
name: magic-ui
description: Pustaka 150+ komponen animasi React+TypeScript+Tailwind+Motion (magicui.design, MIT) yang dipasang salin-tempel per komponen lewat shadcn CLI (@magicui/*) — Marquee, Border Beam, Animated Beam, Number Ticker, Magic Card, Shine Border, Animated Shiny Text, Bento Grid. Gunakan untuk aksen animasi landing page di atas fondasi shadcn/ui.
---

# Magic UI

## Kapan dipakai

Saat landing page React/Tailwind butuh satu aksen animasi yang sudah jadi —
marquee logo, beam di tepi kartu, angka menghitung naik, spotlight kartu —
tanpa menulis keyframes/spring sendiri. Komponen disalin ke proyekmu (bukan
dependensi paket), jadi bebas diubah. Bukti: https://magicui.design/ +
registry resmi `magicui.design/r/<komponen>.json`; dossier `research/magic-ui.md`.

## Bahan persis [VERIFIED]

- Stack: React + TypeScript + Tailwind CSS + Motion (`motion/react`);
  pendamping shadcn/ui, instalasi persis proses shadcn.
- Instalasi: `pnpm dlx shadcn@latest init` (sekali), lalu per komponen
  `pnpm dlx shadcn@latest add @magicui/marquee` (ganti nama komponen).
  Hasilnya file di `@/components/ui/<nama>.tsx` + keyframes di tema Tailwind.
- Lisensi komponen gratis: MIT (repo github.com/magicuidesign/magicui,
  penulis Dillion Verma). Magic UI Pro (template berbayar) terpisah, bukan MIT.

## Komponen khas + parameter default [VERIFIED registry/dokumentasi]

| Komponen | Gerak | Default penting | Dependensi |
|---|---|---|---|
| Marquee | Baris tak berujung | `--duration:40s`, `--gap:1rem`, `repeat:4`, `pauseOnHover/reverse/vertical` default `false` | CSS murni |
| Border Beam | Cahaya mengelilingi tepi | `size:50`, `duration:6`, `#ffaa40→#9c40ff`, `borderWidth:1`, linear infinite | motion |
| Animated Beam | Cahaya menyusuri jalur antar-node | `duration:5`, `pathColor:gray`, `pathWidth:2`, `pathOpacity:0.2`, gradien sama | motion |
| Number Ticker | Angka menghitung naik | spring `damping:60, stiffness:100`, mulai saat in-view sekali | motion |
| Magic Card | Spotlight + border menyala ikut kursor | `gradientSize:200`, `#262626` opacity .8, border `#9E7AFF→#FE8BBB`, transisi .3s | motion |
| Shine Border | Sorotan berputar di border | `duration:14`, `borderWidth:1`, `shineColor` string/array | CSS |
| Animated Shiny Text | Kilau menyapu teks (badge) | `shimmerWidth:100`, keyframes 8s infinite | CSS murni |
| Bento Grid | Layout showcase fitur | kartu + marquee isi | — |

## Workflow

1. Pastikan proyek sudah React + Tailwind + fondasi shadcn (`cn` di
   `@/lib/utils`, token warna). Tanpa itu, `add` akan gagal/tidak rapi.
2. Pilih **satu** komponen untuk **satu** seksi. Beam + shine + glow + marquee
   sekaligus = generik dan berat; kekhasan Magic UI justru di dosis kecil.
3. Pasang dari halaman dokumentasi komponennya (perintah resmi di atas),
   impor dari `@/components/ui/<nama>`.
4. Sesuaikan lewat props dulu (durasi, warna gradien, ukuran) sebelum
   mengedit file komponen; ganti `#ffaa40/#9c40ff` dengan warna merek bila
   tidak ingin terlihat "template Magic UI".
5. Periksa keadaan akhir & aksesibilitas: `prefers-reduced-motion` (Marquee
   sudah `motion-reduce:animate-none`), kontras teks di atas efek, hover
   pause untuk marquee yang harus dibaca.
6. Audit performa: beam/spotlight = animasi terus-menerus; batasi jumlahnya
   per halaman dan cek FPS/CLS di mobile.

## Output

- Seksi landing page beranimasi dengan komponen milik proyek sendiri.
- Catatan komponen + props yang dipakai (untuk reproduksi/upgrade manual).

## QA/verifikasi

- Buka halaman komponen resmi sebelum pakai komersial (props bisa berubah).
- Uji mobile + desktop, dark mode (beberapa komponen mengikuti varian `dark`),
  dan reduced-motion.
- Pastikan tidak ada layout shift saat ticker/marquee mulai.

## Jebakan umum

- Salin-tempel tidak ter-update otomatis — perbaikan upstream harus diambil
  manual dengan `add` ulang (timpa) atau diff.
- Komponen berdependensi `motion` menambah bundle; untuk Marquee/Shiny Text
  tidak perlu Motion sama sekali.
- Jangan menyalin template/seksi Magic UI Pro seolah MIT — hanya komponen
  gratis di repo yang MIT.
- Angka "150+ komponen" adalah klaim situs; verifikasi katalog terkini
  sebelum mengutip jumlah.

## Sumber + lisensi

- Situs/docs: https://magicui.design/ · Instalasi: /docs/installation
- Repo: https://github.com/magicuidesign/magicui (MIT)
- Dossier riset: `research/magic-ui.md` (parameter terukur + deviasi demo)
- Demo katalog ini HTML/CSS/JS mandiri dengan parameter registry persis —
  visual setara, tetapi bukan API React/Tailwind/Motion aslinya.
