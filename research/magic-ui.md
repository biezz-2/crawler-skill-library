# Dossier: magic-ui

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(parameter komponen persis dari registry resmi; demo HTML/CSS/JS mandiri,
bukan React+Tailwind+Motion; belum dibandingkan screenshot live karena
screenshot di luar cakupan tugas ini).

## Sumber yang benar-benar dibuka

- https://magicui.design/ — dibuka 2026-12-15: H1 "UI library for Design
  Engineers", klaim "150+ free and open-source animated components and effects
  built with React, Typescript, Tailwind CSS, and Motion", "Perfect companion
  for shadcn/ui", seksi Showcase + testimoni Twitter + YouTube [VERIFIED].
- Dokumentasi komponen (2026-12-15): /docs/components/marquee, /border-beam,
  /animated-beam, /number-ticker, /magic-card, /shine-border,
  /animated-shiny-text, /bento-grid, dan /docs/installation [VERIFIED].
- Registry resmi (sumber kode yang dipasang shadcn CLI):
  magicui.design/r/marquee.json, /border-beam.json, /animated-shiny-text.json,
  /number-ticker.json, /magic-card.json — isi file .tsx + cssVars/keyframes
  terbaca penuh [VERIFIED].
- Pencarian web lisensi/repo 2026-12-15: repo github.com/magicuidesign/magicui
  berlisensi MIT [VERIFIED dari hasil pencarian GitHub]; penulis Dillion Verma
  [LIKELY — atribusi 21st.dev @dillionverma + ulasan pihak ketiga; tidak
  dibuka langsung dari halaman resmi dalam riset ini].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + TypeScript | Komponen .tsx "use client" | Homepage + registry [VERIFIED] |
| Tailwind CSS (v4 syntax: `bg-linear-to-l`, `gap-(--gap)`, `mask-[…]`) | Styling + cssVars tema untuk keyframes | Registry marquee/border-beam [VERIFIED] |
| Motion (`motion/react`) | Dependensi border-beam, number-ticker, magic-card | Field `dependencies:["motion"]` di registry [VERIFIED] |
| shadcn CLI + registry `@magicui/*` | Instalasi salin-tempel: `pnpm dlx shadcn@latest add @magicui/<nama>`; proses sama persis shadcn/ui (`shadcn@latest init` dulu) | /docs/installation + tiap halaman komponen [VERIFIED] |
| Util `cn` dari `@/lib/utils` | Penggabung class (clsx+tailwind-merge pola shadcn) | Import di semua file registry [VERIFIED] |
| 150+ komponen | Klaim jumlah katalog | Homepage [VERIFIED sebagai klaim] |
| Magic UI Pro | Template/seksi berbayar terpisah dari repo MIT | [LIKELY dari ulasan pihak ketiga; harga tidak diverifikasi dari sumber resmi, tidak dikutip sebagai fakta] |

Komponen khas yang didokumentasikan dalam riset ini [VERIFIED]:
Marquee, Border Beam, Animated Beam, Number Ticker, Magic Card, Shine Border,
Animated Shiny Text, Bento Grid. Nama lain yang disebut katalog lama/demo lama
(Dock, Globe, Particles, Text Reveal, Confetti, Orbiting Circles) tidak dibuka
halamannya dalam riset ini — jangan kutip parameternya dari dossier ini.

## Parameter terukur per komponen (default registry/dokumentasi)

### Marquee
`--duration:40s`, `--gap:1rem`, `repeat:4`, props `reverse/pauseOnHover/
vertical` (semua default false); keyframes `marquee: translateX(0) →
translateX(calc(-100% - var(--gap)))`, `animate-marquee: marquee var(--duration)
infinite linear`; varian vertikal sama di sumbu Y; `motion-reduce:animate-none`
[VERIFIED registry]. Murni CSS, tanpa Motion.

### Border Beam
`size:50`, `duration:6` detik, `delay:0`, `colorFrom:#ffaa40`,
`colorTo:#9c40ff`, `borderWidth:1`, `reverse:false`, `initialOffset:0`;
teknik: div `offset-path: rect(0 auto auto 0 round {size}px)`, gradien
`bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent`,
dianimasikan Motion `offsetDistance 0%→100%`, `ease:"linear"`,
`repeat:Infinity`; terlihat hanya di tepi lewat mask padding-box/border-box
[VERIFIED registry]. Contoh docs: 2 beam sekaligus, reverse, spring transition.

### Animated Beam
`duration:5`, `curvature:0`, `pathColor:gray`, `pathWidth:2`,
`pathOpacity:0.2`, `gradientStartColor:#ffaa40`, `gradientStopColor:#9c40ff`,
`repeat:Infinity`, `repeatDelay:0`, offset awal/akhir X/Y 0; butuh
`containerRef/fromRef/toRef`; untuk menonjolkan fitur integrasi; kredit
fondasi @itsarghyadas [VERIFIED dokumentasi].

### Number Ticker
Motion `useSpring` dengan `damping:60, stiffness:100`; mulai saat in-view
(`useInView once:true`), `delay` detik, `decimalPlaces:0`, `startValue:0`,
`direction:"up"`; format `Intl.NumberFormat("en-US")`, class
`tabular-nums tracking-wider` [VERIFIED registry].

### Magic Card
Mode `gradient` (default): `gradientSize:200`, `gradientColor:#262626`,
`gradientOpacity:0.8`, `gradientFrom:#9E7AFF`, `gradientTo:#FE8BBB`;
spotlight radial 200px mengikuti pointer, border gradien lewat
`linear-gradient(background) padding-box, radial-gradient(…) border-box`,
overlay `transition-opacity duration-300 group-hover:opacity-100`, reset ke
`-gradientSize` saat pointer leave/blur/tab hidden. Mode `orb`:
`glowFrom:#ee4f27`, `glowTo:#6b21ef`, `glowAngle:90`, `glowSize:420`,
`glowBlur:60`, `glowOpacity:0.9`, spring orb `stiffness:250 damping:30
mass:0.6`, visibilitas spring `300/35`, blend multiply/screen mengikuti tema
[VERIFIED registry + dokumentasi].

### Shine Border
`duration:14`, `shineColor:"#000000"` (string atau array), `borderWidth:1`;
"animated background border effect", contoh kartu Login [VERIFIED dokumentasi].
Detail keyframes tidak dibuka dari registry dalam riset ini; demo memakai
conic-gradient berputar 14s linear sebagai padanan visual [deviasi tercatat].

### Animated Shiny Text
`shimmerWidth:100` → `--shiny-width:100px`; `animate-shiny-text: shiny-text 8s
infinite`; keyframes: 0%/90%/100% `background-position: calc(-100% -
var(--shiny-width)) 0`, 30%/60% `calc(100% + var(--shiny-width)) 0`; gradien
`from-transparent via-black/80 via-50% to-transparent` (dark: via-white/80),
teks dasar neutral-600/70 (dark neutral-400/70), `bg-clip-text`
[VERIFIED registry]. Contoh docs: badge "✨ Introducing Magic UI".

### Bento Grid
Layout showcase fitur; contoh docs: Save your files / Notifications /
Integrations ("Supports 100+ integrations") / Calendar, dengan kartu berisi
marquee berkas (bitcoin.pdf, finances.xlsx, logo.svg, keys.gpg, seed.txt)
[VERIFIED dokumentasi]. Parameter grid persis tidak dibuka dari registry;
demo tidak mengklaimnya (diganti Magic Card grid).

### Showcase homepage
Marquee logo perusahaan: anara.com (YC S24), aomni.com, cognosys.ai,
infisical.com (YC W23, $2.8M), langfuse.com (YC W23, $4M), llm.report,
million.dev (YC W24), overlayui, cognosys, dsb. — diulang 4× di DOM sesuai
`repeat:4` [VERIFIED fetch homepage]. Demo memakai 8 nama pertama sebagai chip
teks (bukan logo SVG asli).

## Prompt yang dibagikan

Tidak ada prompt AI yang dibagikan penulis untuk komponen ini [VERIFIED:
dokumentasi berisi instalasi/props, bukan prompt]. Yang bisa dipakai ulang
adalah perintah instalasi resmi per komponen, mis.
`pnpm dlx shadcn@latest add @magicui/marquee` [VERIFIED].

## Lisensi

Komponen gratis: **MIT** (repo magicuidesign/magicui, "Licensed under the MIT
license") [VERIFIED via pencarian GitHub]. Boleh dipakai komersial; sertakan
pemberitahuan lisensi bila mendistribusikan ulang kodenya. Magic UI Pro adalah
produk berbayar terpisah dan **tidak** tercakup MIT [LIKELY]; demo dan dossier
ini hanya memakai komponen gratis. Atribusi: Magic UI / Dillion Verma,
https://magicui.design/.

## Deviasi demo dari 1:1 + alasan

1. **Bukan React/Tailwind/Motion**: demo satu berkas HTML/CSS/JS agar bisa
   dibuka offline di katalog ini. Gerak direplikasi setara terukur: Marquee &
   Shiny Text memakai keyframes/durasi persis registry; Border Beam memakai
   CSS `offset-path` + mask yang sama (6s linear, 50px, #ffaa40→#9c40ff)
   menggantikan animasi Motion; Number Ticker mengintegrasikan spring yang
   sama (damping 60, stiffness 100) di JS; Magic Card meniru radial-gradient
   200px + border #9E7AFF→#FE8BBB + transisi opacity .3s; Animated Beam
   memakai stroke-dashoffset SVG 5s linear dengan warna/opacity persis.
2. **Shine Border** padanan conic-gradient 14s (keyframes registry-nya tidak
   dibuka) — durasi/warna dari dokumentasi, teknik [GUESS setara visual].
3. Logo showcase diganti chip teks nama domain (logo SVG asli tidak disalin);
   tipografi Inter/system, bukan font situs aslinya [tidak terverifikasi].
4. Hanya 7 komponen khas yang didemokan dari 150+; Bento Grid didokumentasikan
   tapi tidak dibangun ulang.
5. Teks antarmuka Bahasa Indonesia + baris atribusi/deviasi di kaki halaman
   (situs asli berbahasa Inggris tanpa baris itu).

## Yang tidak terverifikasi

- Jumlah persis komponen hari ini (klaim "150+") dan daftar lengkap katalog.
- Harga/syarat Magic UI Pro dari sumber resmi.
- Versi persis paket `motion` yang dipasang registry saat ini (field
  dependencies hanya menyebut nama).
- Font dan token warna global situs magicui.design (demo memakai netral
  shadcn: putih/#0a0a0a/#e5e5e5 sebagai padanan [LIKELY]).

## Audit 1:1 2026-12-15 (tambahan)
- Homepage dibuka ulang live: badge kini “🎉 Introducing Dither” (bukan
  “✨ Introducing Magic UI”, itu contoh docs Animated Shiny Text), H1 dan
  klaim 150+ sama, showcase berisi 21 entri diulang 4× (demo lama hanya
  8 nama dengan detail sebagian basi) — demo diperbarui ke 21 entri.
- Halaman docs Marquee dibuka ulang: props reverse/pauseOnHover/vertical
  default false, repeat 4, instalasi `@magicui/marquee` [VERIFIED].
- Registry shine-border/border-beam tidak berhasil dibuka ulang pada audit
  ini (429 dari layanan fetch); parameter dossier sebelumnya tetap dipakai
  dan ditandai belum terverifikasi ulang. Detail: `docs/audit-1-1/magic-ui.md`.

## Bangun ulang web-ui 1:1 2026-12-16

Sumber dibuka ulang hari ini [VERIFIED fetch resmi]: homepage
https://magicui.design/ (badge “🎉 Introducing Dither”, H1, lead 150+,
Showcase 21 entri ×4, Twitter, YouTube — sama seperti audit 2026-12-15) dan
delapan registry penuh: marquee, border-beam, animated-shiny-text,
number-ticker, magic-card, shine-border, animated-beam, bento-grid.
Screenshot live 1440×900 dari VM gagal lagi (`ERR_TUNNEL_CONNECTION_FAILED`,
dicoba `--no-proxy-server` + proxy eksplisit): 
`docs/screenshots/webui-1-1/magic-ui-source.png` adalah **kartu bukti
berlabel jujur**, bukan screenshot live; hasil demo
`docs/screenshots/webui-1-1/magic-ui-result.png` 1440×900 asli, dan
`demos/magic-ui/screenshot.png` diperbarui 1200×800.

Vonis demo lama: bukan AI slop parah (bersih, token shadcn), tetapi generik
(glow hero karangan, chip huruf berwarna karangan, stage dot-grid, kartu
Magic gelap) dan tiga kesalahan teknis terhadap registry:
1. Shine Border memakai conic-gradient berputar [GUESS lama] — registry
   sebenarnya `radial-gradient(transparent,transparent,<shineColor>,
   transparent,transparent)`, `background-size:300% 300%`, mask xor
   padding=borderWidth, `animate-shine: shine var(--duration) infinite
   linear`, keyframes `0%:0% 0% → 50%:100% 100% → 0% 0%` [VERIFIED
   2026-12-16]. Demo kini persis itu; deviasi Shine Border lama **gugur**.
2. Animated Beam memakai stroke-dashoffset linear — registry sebenarnya
   jalur kuadratik `M start Q (midX, startY-curvature) end` dari pusat node
   (ResizeObserver), gradien `userSpaceOnUse` x1 10%→110% / x2 0%→100%
   (reverse 90%→-10% / 100%→0%), ease `[0.16,1,0.3,1]`, stop
   start transparan → start → stop 32,5% → stop 100% transparan
   [VERIFIED]. Demo kini meniru persis (rAF + easing kubik yang sama).
3. Magic Card kartu gelap + spotlight hanya saat hover — registry kartu
   `var(--color-background)`, border radial `#9E7AFF→#FE8BBB→border`,
   overlay inset-px opacity 0,8 selalu (reset -200px saat leave/blur/
   hidden), plus mode orb. Demo kini terang/gelap mengikuti tema dan
   kedua mode (gradient + orb spring 250/30/0,6, visibilitas 300/35,
   blur 60, 420px, #ee4f27→#6b21ef 90°, blend multiply/screen) [VERIFIED].

Bento Grid kini dibangun (sebelumnya hanya didokumentasikan):
`grid auto-rows-[22rem] grid-cols-3 gap-4`, kartu rounded-xl shadow
`0 0 0 1px rgba(0,0,0,.03),0 2px 4px rgba(0,0,0,.05),0 12px 24px
rgba(0,0,0,.05)`, hover lg konten -translate-y-10 / ikon scale-75 / CTA
muncul / overlay bg-black/3, dependensi `@radix-ui/react-icons` + button
[VERIFIED registry]. Isi kartu contoh docs (Save your files, Notifications,
Integrations “Supports 100+ integrations”, Calendar); latarnya komponen
Magic UI lain, bukan aset docs asli.

Interaksi nyata yang ditambahkan: kontrol prop Marquee
(pauseOnHover/reverse/--duration), Border Beam (duration, beam kedua
reverse), Number Ticker putar ulang, Magic Card mode gradient/orb,
Shine Border shineColor string/array + duration, Animated Beam
curvature/reverse/duration, salin perintah instalasi per komponen, tema
terang/gelap. Default semua kontrol = default registry.

Deviasi tersisa (jujur): bukan React/Tailwind/Motion (fisika/CSS setara
terukur); logo showcase kartu teks nama+keterangan, bukan SVG asli; 8 dari
150+ komponen; Twitter/YouTube homepage tidak dibangun; teks penjelas
Bahasa Indonesia; delay negatif kecil pada beam/shine/shiny agar terlihat
di frame pertama screenshot (setara initialOffset pada Border Beam);
screenshot sumber live masih terhalang proxy VM. Lisensi/deskripsi
katalog diperbaiki saat integrasi gelombang 1 menjadi MIT + deskripsi
dari dossier ini (verification partial menjadi verified). Verifikasi: screenshot 1440×900 +
1200×800 + mobile 390×844 + halaman penuh diperiksa visual, DOM headless
84 kartu showcase (21×4), ticker final 150/40/6 pada mode static,
`scripts/validate.py` 0 error.
