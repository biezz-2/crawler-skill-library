# Dossier: cult-ui

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(parameter komponen khas persis dari docs resmi; demo HTML/CSS/JS mandiri,
bukan React+Tailwind+Motion; belum dibandingkan screenshot live karena
screenshot di luar cakupan tugas ini).

## Sumber yang benar-benar dibuka (2026-12-15)

- https://www.cult-ui.com/ — "58 new components … MIT licensed", AI SDK Agents
  berbayar terpisah (150+ blok full-stack Vercel AI SDK, one-time purchase),
  Shift Card live di homepage ("reveals more detail on hover. Hover or focus
  it"), kredit Jordan Gilliam / Nolly Studio [VERIFIED].
- https://www.cult-ui.com/llms.txt — registry shadcn, namespace `@cult-ui`
  bawaan CLI, registry URL `https://www.cult-ui.com/r/{name}.json`, Tailwind
  CSS v4 + token shadcn + biasanya `motion`, daftar komponen lengkap
  (Halo kit, Dynamic Island, Dock, Texture Button/Card, Shift Card, Pixel
  Heading Geist, device mockups, ilustrasi SVG, shader hero) [VERIFIED].
- https://www.cult-ui.com/docs/components/dynamic-island — anatomi, preset,
  API, scheduled animations [VERIFIED].
- https://www.cult-ui.com/docs/components/shift-card.md — contoh + kode manual
  penuh (parameter di bawah) [VERIFIED].
- https://www.cult-ui.com/docs/components/texture-button.md — contoh + kode
  manual penuh (varian/ukuran/gradien) [VERIFIED].
- Pencarian web 2026-12-15: repo github.com/nolly-studio/cult-ui MIT,
  lisensi atas nama Jordan Gilliam; jumlah komponen disebut 154 oleh
  direktori pihak ketiga [LIKELY — angka berubah, jangan kutip sebagai tetap].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + TypeScript, `"use client"` | Komponen .tsx disalin ke proyek | Docs komponen [VERIFIED] |
| Tailwind CSS v4 + token shadcn (`bg-card`, `text-muted-foreground`, `ring-ring`) | Styling mengikuti tema/dark mode proyek pemakai | llms.txt [VERIFIED] |
| Motion (`motion/react`) | Animasi Shift Card, Dynamic Island, Dock | Kode docs [VERIFIED] |
| Radix Slot + CVA | Texture Button `asChild`, varian | Kode docs [VERIFIED] |
| Base UI | Fondasi kit Halo (input/switch/tabs/select) | llms.txt [VERIFIED] |
| shadcn CLI registry `@cult-ui` | `npx shadcn@latest add @cult-ui/<nama>`; prasyarat `shadcn init` (components.json, `cn`, token) | llms.txt [VERIFIED] |
| Lucide | Ikon contoh (ChevronLeft, Trash, X) | Contoh Texture Button [VERIFIED] |

Karakter khas: bukan primitif netral — komponen "niche" taktil/bertekstur:
neumorphic layered border+gradien, gradient rim + frosted fill (Halo),
morphing pill (Dynamic Island), hover-reveal card, pixel heading Geist,
mockup perangkat, ilustrasi SVG AI-gateway. Sidebar docs dikelompokkan per
tugas produk: AI, App & Workspace, Form Controls, Feedback & Status,
Navigation & Overlays, Onboarding, Buttons, Cards, Landing, Illustrations,
Media & Mockups, Backgrounds & Effects, Typography [VERIFIED dari changelog
di hasil pencarian].

## Parameter terukur

### Shift Card [VERIFIED kode docs]
`min-h-[300px] w-[280px] md:w-[300px]`, `rounded-xl p-3 text-sm`, `bg-card`,
shadow berlapis persis: `0 1px 1px rgba(0,0,0,.05), inset 0 1px 1px
rgba(255,252,240,.5), inset 0 0 0 1px hsla(0,0%,100%,.1), 0 0 1px
rgba(28,27,26,.5)`; masuk `y:20,opacity:0 → y:0,opacity:1`; hover
`scale:1.02`; konten bawah `height 38 → 194`, `duration:.3, delay:.1,
ease:"circIn"`; gambar contoh berpindah via `layoutId` 150×200 → 78×100
`duration:.3 circIn`, bingkai dashed muncul `delay:.35 duration:.15`
dari `scale:1.6 blur(4px)`. Props: `topContent/topAnimateContent/
middleContent/bottomContent`. Inspirasi contoh dikreditkan ke @mrncst.

### Texture Button [VERIFIED kode docs]
Dua lapis: outer `p-[1px]` gradien + border, inner gradien. Varian
`primary/accent/destructive/secondary/minimal/icon`; ukuran `sm`
(outer rounded 6px, inner 4px, `px-4 py-1 text-xs`), `default`
(12px/10px, `px-4 py-2 text-sm`), `lg` (12px/10px, `text-base`), `icon`
(rounded-full, inner `p-1`). Primary inner: `from-neutral-800 to-black`,
teks `white/90`; accent indigo-400→600; destructive red-400/60→500/60;
transisi `duration-300 ease-in-out`; dark membalik primary ke
neutral-200→50 teks black/80. `asChild` via Radix Slot.

### Dynamic Island [VERIFIED docs]
Primitif komposabel: Provider (state+antrean transisi), Island (shell
width/height/radius), Container, Title/Description/Div,
`useDynamicIslandSize()` → `state.size/previousSize/animationQueue/
isAnimating`, `setSize`, `scheduleAnimation`, `presets`. Preset: `default,
compact, compactLong, compactMedium, large, long, medium, tall, ultra,
massive, minimalLeading, minimalTrailing, reset, empty`. Contoh siklus
`compact→large→tall→long→medium`; scheduled contoh delay 800/1200/1400/
1000 ms. Dimensi px tiap preset tidak ditampilkan di halaman docs yang
dibuka [tidak terverifikasi — demo memakai ukuran pendekatan dan mencatatnya
sebagai deviasi]. Inspirasi dikreditkan: "Recreating the Dynamic Island"
oleh Sunghyun "Siwoo" Cho (cho.sh).

### Halo + lain-lain [VERIFIED deskripsi llms.txt, parameter rinci tidak dibuka]
Halo Button: gradient rim beranimasi, frosted fill, label staggered,
loading bawaan. Halo Switch: thumb spring + gradient rim + target sentuh
besar. Dock: ikon membesar di bawah kursor dengan spring Motion. Pixel
Heading: karakter berganti font pixel Geist, 4 mode animasi. Globe COBE,
3D Carousel drag momentum, Kanban drag-and-drop.

## Lisensi

Komponen registry gratis: **MIT**, bebas personal/komersial, tanpa atribusi
wajib [VERIFIED homepage + pencarian repo]. AI SDK Agents adalah produk
berbayar terpisah (one-time) — jangan salin bloknya ke repo publik
[VERIFIED homepage]. Cult UI Pro lama disebut pihak ketiga sudah berhenti
Sep 2026 [LIKELY]. Demo ini tidak menyalin kode sumber; parameter
diterapkan ulang dalam HTML/CSS/JS orisinal, atribusi tetap dicantumkan.

## Deviasi dari 1:1 + alasan

1. Demo HTML/CSS/JS mandiri offline, bukan React+Tailwind v4+Motion —
   format demo library ini satu file; timing/easing/ukuran mengikuti docs.
2. Dimensi px preset Dynamic Island pendekatan [GUESS terukur wajar: pill
   hitam radius penuh], karena docs tidak menampilkan angka preset.
3. Gambar contoh Shift Card diganti panel CSS orisinal (bukan
   `/basic-img.png` milik situs), teks Indonesia spesifik.
4. Font Geist tidak dimuat; stack sistem — deviasi visual kecil.
5. Belum perbandingan screenshot live (di luar cakupan) → status bukan
   "1:1 terverifikasi".

## Audit 1:1 2026-12-15

Audit slug ini: `docs/audit-1-1/cult-ui.md` (bukti/perbedaan/perbaikan/
deviasi/vonis), screenshot hasil di `docs/screenshots/audit-1-1/
cult-ui-hasil.png` + `-hasil-mobile.png`. Status tetap **1:1 dengan
deviasi tercatat**, bukan terverifikasi penuh; lihat dokumen audit untuk
gap screenshot sumber dan perbaikan yang diterapkan.

## Bangun ulang web-ui 1:1 2026-12-16

Sumber dibuka ulang 2026-12-16: homepage cult-ui.com (teks + screenshot
1440x900 `docs/screenshots/webui-1-1/cult-ui-source.png`, dirender lokal
dari aset asli situs karena proxy VM menolak Chromium langsung; isi =
halaman asli, bukan mock) dan docs `.md` Shift Card + Texture Button.
Token terukur computed-style: banner hitam 36px "140 new AI components
just dropped", header 64px, container 1152 pad 16, badge pill 36 r16,
h1 Geist 64/71,1 ls-3,84 fw450 dengan kata "expanded" Geist Pixel Square
ls-1,28, sub 24/36 ls-0,6 (kalimat pertama fg, sisanya muted), CTA pill
hitam h48, carousel kartu 320x244 r24, h2 48/48 ls-2,88, fg #171717,
muted #6e6e6e, border #e8e8e8; urutan seksi: Just added/58 new
components → AI SDK Agents → Try one/Shift card → Cult UI stays free.
Angka homepage kini **154 komponen, 58 baru** [VERIFIED screenshot].

Vonis demo lama: parameter Shift/Texture akurat, tetapi halaman generik
shadcn-docs dengan hero collage pastel — bukan rasa cult-ui.com, dinilai
AI slop/generik untuk standar 1:1 ini. Demo dibangun ulang mengikuti
struktur + token sumber dalam Bahasa Indonesia: banner, header logo
titik + nav + GitHub 8.0k + toggle tema + pill "New ai sdk patterns",
hero badge/h1/sub/CTA + perintah install, carousel marquee kartu
pratinjau hidup 320x244 (jeda saat hover), seksi 58 baru, Shift card
(panel contoh, hover/fokus/ketuk), Texture button, Dynamic island,
Halo, Dock, "Cult UI tetap gratis", footer mono 10px. Kata pixel
"diperluas" dirender dot-matrix canvas (Pixel Heading), klik berganti
gaya square/circle/grid/line/triangle ala varian Geist Pixel sumber.
Font Geist + Geist Mono via Fontsource CDN (OFL), bukan lagi stack sistem.
Screenshot hasil `docs/screenshots/webui-1-1/cult-ui-result.png`
1440x900 + `demos/cult-ui/screenshot.png` 1200x800 diperbarui.
Interaksi diverifikasi CDP: klik pixel/preset island/tema/switch/shift,
overflow horizontal nol, mobile 390px, dark mode. Validator 0 error,
22 tes lulus.

Deviasi tersisa: (1) HTML/CSS/JS satu file, bukan React+Tailwind
v4+Motion; (2) dimensi px preset Dynamic Island + gerak Dock/Halo
pendekatan (docs tanpa angka); (3) gambar Shift Card panel CSS orisinal,
bukan basic-img.png; (4) kata pixel canvas dot-matrix, bukan font Geist
Pixel asli; (5) kartu carousel pratinjau komponen hidup orisinal, bukan
screenshot komponen sumber (globe/kanban/fluted-glass dst. tidak
disalin); (6) teks Indonesia, sub hero 3 baris vs 2 di sumber.
Lisensi katalog diperbaiki saat integrasi gelombang 1: "Belum
terverifikasi" menjadi MIT sesuai bukti dossier di atas.
