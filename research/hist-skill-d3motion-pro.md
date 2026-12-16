# Dossier: Skill D3 Motion Pro (`hist-skill-d3motion-pro`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/d3motion_pro/`
(SKILL.md utuh, 5 referensi, scripts/d3motion-core.js), katalog, wrapper + demo lama.
URL yang disebut skill: https://d3motion.pro/web (tidak dibuka; bukan sumber verifikasi di sini).

## Bahan persis (terverifikasi di disk)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 2.574 | Router dua mode + bahasa gerak |
| references/source-SKILL.md | 5.686 | Metode sumber (frontmatter `d3motion-pro`) |
| references/design-tokens.md | 3.209 | Token warna/radius/tipografi dark+light+tactile |
| references/interactions.md | 5.727 | 27 resep micro-interaction |
| references/motion-engine.md | 4.602 | Preset spring, draw(t), protokol ekspor |
| references/ui-patterns.md | 12.598 | Bento grid, kursor demo, kamera follow-zoom, checklist anti-slop |
| scripts/d3motion-core.js | 5.973 | Helper JS zero-dependency, 156 baris |
| skill.yaml | 271 | name `d3motion_pro`, include_in_prompt false |

Total 8 file / 40.640 byte (cocok katalog). SHA256 SKILL.md:
`3c1c9baa73d782ae7691272b436f51ed2f43ce3b6b55f4c931d954a4cc16da68`.

## Aturan kunci

- Dua mode: UI interaktif (token + interactions, spring stiffness/damping) vs motion
  deterministik (motion-engine + ui-patterns, properti visual = fungsi waktu murni).
- Jangan kurva linear/generik untuk UI fisik; pilih preset bernama per elemen.
- Spring from-rest untuk travel berbasis waktu; kurva soft critically-damped untuk
  opacity/warna; swap teks/ikon lapisi dua state, jangan hard threshold.
- Permukaan netral tanpa tint biru, satu aksen hero, radius konsentris, tabular numerals.
- Inline d3motion-core.js di script tag biasa untuk HTML mandiri (file lokal tidak
  memblokir module import). Catatan jujur: core memakai sintaks `export`, jadi inline
  apa adanya di script klasik tidak jalan; perlu strip export / type=module.
- Verifikasi frame pertama, intro, tengah siklus, hold akhir; panggilan waktu acak urutan
  harus render identik.

## Parameter terukur

Preset spring persis (motion-engine.md = SPRING_PRESETS di core, cocok):
follow 900/50 (pointer), settle 280/22 (pendaratan), soft 260/24 (panel besar),
lead 620/36, trail 190/19 (tepi pill melar), pop 520/16 (badge), fade 420/32.
Integrator semi-implicit Euler, sub-step dt maks 1/120 dtk.
Easing deterministik: spring(p) zeta~0,55 overshoot ~12% ternormalisasi spring(1)=1
(rumus exp(-6.5p)(cos 9.86p + ...)); soft(p) critically damped exp(-7q)(1+7q);
expo(p) ease-out expo; io(p) quintic in-out. Helper: clamp/mix/seg/md, createSpring,
st/st2/tw/kf, rollDigits (dur 0,65 stagger 0,04), registerD3Motion
(default duration 6, fps 60, 1920x1080, window.d3Motion + __D3_EXPORTING__).
Token dark: bg #09090B/#0F0F12/#141417/#1C1C20, teks #F4F4F5/#9095A2/#5A6070,
aksen Royal Signal Blue #2563EB/#1D4ED8/#3B82F6, sukses #22C55E, warning #F59E0B,
error #EF4444. Light: bg #F7F7F5, tray #EEEEEA, teks #141416/#5C5C58, aksen #2F5BFF.
Font: Plus Jakarta Sans/Inter, mono JetBrains Mono.

## Lisensi / aset

Tidak ada LICENSE di folder; katalog "Milik Maringai / lihat sumber". source-SKILL.md
mengacu sistem d3motion.pro; lisensi hulu tidak tercatat, jangan klaim token/preset
sebagai karya orisinal library. Demo memakai angka preset persis untuk peragaan.

## Tidak terverifikasi

- Ekspor 60/120 fps di d3motion.pro/web tidak diuji di deep dive ini.
- 27 resep interactions.md dan pola ui-patterns.md dibaca judul/strukturnya, tidak
  dieksekusi satu per satu.

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Demo lama (sebelum deep dive): preset SALAH angka (follow 120/20, settle 170/26,
  soft 70/18, pop 320/14), slider stiffness maks 400, warna hijau generik.
  Deep dive 2026-12-15 memperbaikinya jadi 7 preset persis + slider 20-1000 +
  aksen #2563EB, tetapi demo itu tetap templat generik histori CSL (krem/serif/
  hijau): 1 spring sekali jalan, slider bebas bukan preset per elemen, simulasi
  tulis-ulang sub-step 1/240, nol resep interactions.md, tanpa draw(t).
- Rebuild histori gelombang 1 (2026-12-16) menggantinya total; rincian di
  bagian akhir dossier ini dan bukti di
  `docs/screenshots/histori-gelombang1/hist-skill-d3motion-pro/perbandingan.md`.

Status fidelitas: `1:1 dengan deviasi tercatat`.

## Perkayaan dari zip asli unggahan Maringai (2026-12-15)

Sumber: `~/workspace/user/files/d3motion-pro-skill.zip` (19 KB), dibuka ke `/tmp`.
Isi persis 6 file, total tak-terkompresi 37.795 byte, tanggal file 2026-11-25 s.d.
2026-11-26: `d3motion-pro/SKILL.md` 5.686, `references/design-tokens.md` 3.209,
`references/interactions.md` 5.727, `references/motion-engine.md` 4.602,
`references/ui-patterns.md` 12.598, `scripts/d3motion-core.js` 5.973.
Verifikasi: SHA256 keenamnya identik byte-per-byte dengan salinan di
`~/workspace/custom-skills/d3motion_pro/` (SKILL zip = `references/source-SKILL.md`,
hash awalan `1f9ec712`; core awalan `2b3c5d83`). Jadi bahan yang diaudit deep dive
sebelumnya terbukti sama dengan paket asli unggahan; selisih 8 file/40.640 byte di
katalog berasal dari wrapper lokal (SKILL.md 2.574 + skill.yaml 271) di luar zip.

### Struktur skill (ringkas kata sendiri)

SKILL.md adalah router 3 mode + workflow 4 langkah: (1) UI interaktif —
token + katalog interaksi, spring stiffness/damping; (2) motion deterministik —
semua properti fungsi murni waktu `draw(t)`, tanpa random/jam dinding/keyframe
CSS yang melayang, diekspos lewat hook ekspor; (3) runtime kit — salin/inline
`d3motion-core.js`. Langkah kerja: fondasi visual (permukaan netral, satu aksen
hero, radius konsentris, angka tabular) → pilih bahasa gerak per elemen → pasang
hook ekspor bila animasi/video → verifikasi (hover/press/drag/focus-visible/
reduced-motion untuk UI; frame awal-intro-tengah-hold + render acak-urutan
identik untuk scene). Aturan file lokal: HTML mandiri jangan impor modul dari
path relatif (CORS `file://`); inline helper di script biasa — dengan catatan
core memakai `export`, jadi strip dulu atau pakai `type=module`.

### Token kunci berparameter (design-tokens.md)

- Dark: bg app/window/card/elevated/input `#09090B/#0F0F12/#141417/#1C1C20/#101014`,
  hover putih 6%; border putih 8%/14%, kuat `#27272A`, fokus biru 60%;
  teks `#F4F4F5/#9095A2/#5A6070`; aksen Royal Signal Blue
  `#2563EB` hover `#1D4ED8` terang `#3B82F6`, glow 45%, subtle 15%;
  semantik sukses `#22C55E`, warning `#F59E0B`, error `#EF4444`.
- Light: bg `#F7F7F5`, tray `#EEEEEA`, kartu putih, hover hitam 4%;
  border hitam 6%/12%; teks `#141416/#5C5C58/#8B8B87`; aksen `#2F5BFF`,
  subtle `#EEF2FF`; shadow kartu dua lapis halus (1px/2px 4% + 8px/24px 6%).
- Tactile tanpa shadow (panggung `#000/#171717`, surface `#262626`, objek
  `#2C2C2C`): kedalaman dari fill putih bertingkat 5%/9%/14%.
- Radius konsentris `inner = max(4, outer - padding)`; skala: kartu 28, sheet 24,
  panel 18, tile 14, row 12, sm 8, xs 6, pill 9999 (px). Contoh: kartu 28 +
  padding 10 → tile dalam 18.
- Tipografi: Plus Jakarta Sans/Inter, mono JetBrains Mono; display tracking
  -0,025 s.d. -0,035em bobot 700-800; tag seksi 10px uppercase tracking 0,08em
  pill border putih 10%; angka animasi wajib tabular-nums (+ `tnum`/`cv11`).

### Spring & easing (motion-engine.md + core)

Preset persis sudah di atas (follow 900/50 … fade 420/32). Integrator
semi-implicit Euler sub-step dt maks 1/120 dtk; dokumen menyebut opsi RK4 tapi
core hanya mengimplementasikan Euler. Deterministik: `spring(p)` from-rest
zeta ±0,55 overshoot ±12% dinormalisasi `spring(1)=1` untuk travel fisik;
`soft(p)` critically-damped untuk opacity/warna/swap; `expo(p)` hanya reveal
opacity kecil (dilarang di bidang warna besar, terasa flash); `io(p)` quintic
in-out untuk pan/zoom kamera panjang. Swap teks/ikon wajib crossfade dua lapis
(`xswap`), bukan threshold keras p>0,5. Helper core: `clamp/mix/seg/md`,
`createSpring` (get value/velocity, setTarget, snap, step, isSettled eps 0,001),
siklus `st/st2`, tween nilai `tw`, keyframe `kf` (default ease soft),
`rollDigits` odometer per digit (dur 0,65 dtk, stagger 0,04, tinggi kolom 1,2em),
`registerD3Motion` (default 6 dtk, 60 fps, 1920x1080; autoplay rAF berhenti saat
`window.__D3_EXPORTING__`; renderAt return true hanya bila melukis canvas sendiri).
Catatan audit core: `createSpring` mengambil referensi objek preset bersama,
sehingga `setTarget(..., override)` memutasi `SPRING_PRESETS` global — spring
lain berpreset sama ikut berubah; salin konfigurasi sebelum override bila dipakai
banyak instans.

### 27 resep interaksi (interactions.md, dikelompokkan)

Vanilla HTML/CSS/JS, spring, keyboard/pointer aksesibel. Parameter khas:
(1) Tombol/trigger 6: magnetic (aura pointer, tombol 0,35x offset, label 0,15x,
follow→settle), hold-to-confirm 800-1200ms + pop + check draw, copy reset
1600ms, command badge turun 1px, like burst skala 1→0,8→1,25→1 + 6-8 partikel
radial, loading→success lebar spring soft. (2) Navigasi/morph 5: morph island
(w/h/radius spring 260/24 terpisah, crossfade + blur 4→0px), rubber dock
dual-edge, goo menu filter SVG blur 8 + matriks alpha 19/-9, morph tooltip
glide soft tanpa unmount, pagination dot 8→24px kapsul. (3) Slider/fisika 4:
jelly slider squash-stretch jaga volume dari kecepatan + skew, pull cord
Bézier kuadratik + osilasi teredam, stepper odometer + nudge ±3px, cookie bite
mask + remah + goyang ±4deg. (4) Input/form 7: command palette blur + skala
0,96→1, mention picker stagger 45ms total <200ms, OTP 6 kotak pop + gelombang
hijau stagger 35ms / shake error, password strength check draw, letter limit
ring muted→amber→merah di 90%/100%, invite chip skala 0,8→1 + collapse lebar,
file drop tilt stack -6/0/+6deg. (5) Feedback/data 5: plan switch pill +
odometer harga + badge pop, checkbox check draw + strikethrough opacity
1→0,55, focus mode redup 0,25 + blur 2px + skala aktif 1,02, storage meter
segmen proporsional + pill rincian, live activity shimmer diagonal 110deg
putih 8% → xswap ke hasil.
Inkonsistensi sumber: resep rubber dock menulis lead 640/38 + trail 150/16,
berbeda dari preset resmi lead 620/36 + trail 190/19 di motion-engine/core —
pakai angka preset, catat deviasi resep.

### Pola UI/motion (ui-patterns.md)

- Bento grid 4:3/16:9: tabel layout kolom yang tinggi kartunya menjumlah persis
  tinggi panggung (contoh 5 kolom = 720px, gap 10px; kartu tinggi 180-240,
  sedang 120-160, tipis 54-80). Intro stagger 0-1,6 dtk, delay
  `0,12 + (x/W)*0,55 + (y/H)*0,38`, skala 0,86→1 spring, opacity expo, isi
  naik 6px. Tiap kartu jam sendiri periode 2,2-7,5 dtk offset 1,2-4,5 dtk;
  akhir siklus harus sama dengan awal berikutnya (wrap mulus).
- Cursor refine before→after: kursor gaya Figma `#0D99FF` masuk 0-5%, refine
  berurutan 5-90% (glide io, kotak seleksi 1,5px snap saat tiba, jeda
  0,1-0,2 dtk sebelum elemen berubah agar ilusi sebab-akibat utuh), keluar
  90-95% + pill selesai, hold hasil 1,5-2,5 dtk.
- Demo cursor 3 state (panah/tangan/grab) + ripple di dalam rig kamera agar satu
  ruang koordinat; headroom panggung padding ±96-110px, kontrol fixed di luar
  stage; follow-zoom faktor 0,78, clamp translasi x ±72 y ±96, zoom manual
  hover 1,38 reset 1,0 saat pointer pergi; pemetaan koordinat dibagi
  `stageScale * camZoom`. Skala klik panah 0,84, grab 0,92.
- Widget AI/live: kartu hitam pekat `#050506`/netral `#141417`, radius 28 atau
  h/2 pill, highlight hairline putih 8%, satu aksen per kartu (metrik hero,
  tile ikon aksen 15%, progress aktif), restack kolom mulus tanpa overlap saat
  kartu morph tinggi.
- Checklist anti-slop: tanpa gradien neon generik/avatar wireframe (foto asli
  object-fit cover + scrim, atau vektor berlapis), disiplin warna editorial
  (kontrol primer ink, aksen per domain: emerald `#059669` finansial, indigo
  `#4F46E5` AI/audio, teal `#0D9488` telemetri, rose `#E11D48` kesehatan),
  tiap kartu terasa hidup (pill meluncur, pulse ring, Ken Burns, teks streaming,
  sparkline), tanpa jitter layout, tanpa pop biner, animasi hanya
  transform/opacity (+clip-path/stroke), hormati prefers-reduced-motion.

## Rebuild demo histori gelombang 1 (2026-12-16)

Demo dibangun ulang menjalankan core asli: `scripts/d3motion-core.js`
(SHA256 `2b3c5d83…c6b4a`) di-inline persis, hanya awalan `export ` di-strip
sesuai aturan HTML mandiri skill. Isi: (1) 7 preset SPRING_PRESETS dilepas
bersamaan, kurva step-response + overshoot/settle terukur dari core
(follow 0,01%/0,16 dtk, settle 5,00%/0,37, soft 1,86%/0,38, lead 1,84%/0,23,
trail 3,90%/0,45, pop 29,47%/0,47, fade 0,76%/0,19; cocok pengukuran Node
mengimpor core asli dan selftest browser 13/13 PASS); (2) 8 resep nyata
interactions.md berparameter persis: 01 magnetic 0,35x/0,15x follow->settle,
02 hold-to-confirm 1000 ms + pop + check draw, 07 morph island 3 spring soft
+ blur 4->0, 08 rubber dock lead/trail, 12 jelly slider squash-stretch dari
velocity, 16 command palette soft skala 0,96->1, 18 OTP pop + gelombang
35 ms, 23 plan switch + rollDigits $29<->$24 + badge pop; (3) scene bento
deterministik draw(t) 6 dtk via registerD3Motion core (stagger intro
0,12+(x/W)*0,55+(y/H)*0,38, spring/expo/io/soft/xswap), uji render
acak-urutan hash piksel identik; (4) token dark + radius konsentris 28-10=18
+ plot easing dari fungsi core (puncak spring(p) 1,1241 @ p=0,319).
Screenshot katalog diperbarui; bukti sebelum/sesudah/frame/selftest di
`docs/screenshots/histori-gelombang1/hist-skill-d3motion-pro/`.

Deviasi tersisa (jujur): 19 dari 27 resep tidak dieksekusi; ekspor MP4
d3motion.pro/web tidak diuji (hanya hook renderAt lokal terverifikasi);
font Plus Jakarta Sans/JetBrains Mono tidak di-embed; resep rubber dock
sumber 640/38+150/16 diganti preset resmi core 620/36+190/19; bug core
override memutasi preset bersama dihindari dengan menyalin konfigurasi;
scene bento adalah komposisi baru mengikuti rumus ui-patterns.md, bukan
reproduksi scene contoh (skill tidak menyertakannya). catalog.json tidak
diubah pada rebuild ini; status fidelitas tetap `1:1 dengan deviasi tercatat`
menunggu vonis Maringai.
