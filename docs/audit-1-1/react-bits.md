# Audit 1:1 — react-bits

Tanggal: 2026-12-15 WIB. Tidak mengubah `catalog.json`, tidak commit.
Clean-room: tidak menyalin source komponen React Bits (MIT + Commons
Clause melarang redistribusi komponennya), tidak membuka/menyalin
React Bits Pro, tidak beli/daftar/gated.

## Batasan eksekusi (penting)

Exec pertama di repo ini kena execution-risk check sistem: dilarang
menjalankan/mengedit/menyalin isi repo sampai ada persetujuan eksplisit
pengguna setelah risikonya dijelaskan. Audit ini **baca teks + sumber
web sah + screenshot hasil yang sudah ada**. Screenshot sumber/hasil
baru di `docs/screenshots/audit-1-1/`, menjalankan demo, dan upgrade
visual **belum dilakukan** menunggu persetujuan itu. Rencana upgrade
di bawah persis dan siap diterapkan, bukan klaim sudah diterapkan.
Browser fetch juga kena HTTP 429 saat membuka halaman Aurora resmi;
tidak diulang.

## Bukti yang benar-benar dibuka

- Dossier `research/react-bits.md`, skill `skills/react-bits/SKILL.md`,
  demo `demos/react-bits/index.html` (teks penuh), screenshot hasil
  lama `demos/react-bits/screenshot.png` (44.766 byte, sha256
  `e46e99192d5d25f2ff24cc4ab09b57224eb151c55d43fc02ea547d3a79ca3be8`).
- Sumber sah 2026-12-15: https://reactbits.dev/ ("React components
  for creative developers", kategori Text Animations / Animations /
  Components / Backgrounds / Micro Interactions, install as source,
  JS/TS x CSS/Tailwind), https://www.reactbits.dev/text-animations/blur-text
  ("Text starts blurred then crisply resolves...", perintah
  `npx shadcn@latest add @react-bits/BlurText-TS-TW`, preview/source
  butuh JavaScript), https://github.com/DavidHDev/react-bits
  (215+ komponen; Text 33, Animations 38, Components 48, Micro 34,
  Backgrounds 63; empat varian; shadcn/jsrepo; registry
  `https://reactbits.dev/r/{name}.json`; MIT + Commons Clause;
  David Haz; Pro berbayar terpisah). Hitungan kategori = 216,
  konsisten dengan "215+".
- Pencarian web resmi reactbits.dev (snippet): Aurora kini
  dideskripsikan "A soft, calm aurora that flows across the top of
  the page and drifts toward the cursor" dan perintah
  `npx shadcn@latest add @react-bits/Aurora-TS-TW` [VERIFIED snippet
  resmi]. Snippet registry pihak ketiga menunjukkan props Aurora
  versi kini lebih banyak (antara lain height/glow/layers/direction/
  mouseInteraction/intro/opacity/lightMode/paused, sampai 5 color
  stops) [LIKELY — bukan halaman resmi, source-nya tidak disalin dan
  tidak dipakai sebagai bahan implementasi].

## Cocok [VERIFIED]

- Identitas: Aurora (Backgrounds, tirai cahaya di atas/di belakang
  konten) + BlurText (Text Animations, blur menuju tajam), parameter
  inti demo `colorStops=['#5227FF','#7cff67','#5227FF']`,
  amplitude 1.0, blend 0.5, speed 1.0; BlurText words/letters,
  direction top/bottom, delay 200ms, stepDuration 0.35s, keyframes
  blur 10px/0/-50px -> blur 5px/.5/+5px -> blur 0/1/0 [LIKELY untuk
  default persis, sudah ditandai begitu di dossier/skill].
- Instalasi shadcn/jsrepo + akhiran varian + registry benar.
- Lisensi dan konsekuensi clean-room benar; React/ReactDOM 18.3.1
  divendor lokal (MIT) agar offline; shader demo orisinal.
- Reduced-motion: demo membekukan Aurora dan melewati animasi
  BlurText — lebih baik dari dugaan skill soal komponen aslinya.

## Perbedaan / cacat visual (screenshot hasil lama)

1. **Hero nyaris kosong — tidak layak pajang.** Di screenshot, judul
   BlurText masih blur total/tidak terbaca dan Aurora hanya ungu
   sangat redup; yang terlihat hanya subjudul dan panel kontrol.
   Poster statis fallback (gradien ungu-hijau-ungu kuat) justru lebih
   hidup, tapi dihapus begitu React termuat. Ini visual lemah yang
   wajib ditingkatkan menurut arahan Maringai 2026-12-15.
2. **Aurora demo tertinggal dari identitas kini.** Tidak ada drift
   mengikuti kursor (deskripsi resmi kini), tidak ada kontrol
   height/glow/layers/direction/intro/paused/lightMode [LIKELY daftar
   props kini]. Dossier/skill menyebut mouseInteraction/paused
   sebagai "versi lebih baru" tapi demo tidak mewujudkannya.
3. **Threshold BlurText diklaim tapi tidak diimplementasikan.**
   Tabel demo menyebut `threshold 0.1 (IntersectionObserver di
   komponen resmi)`, tetapi demo menganimasikan saat mount/replay,
   tanpa IntersectionObserver. Juga tidak ada `animationFrom/To`
   kustom.
4. **Dependensi mungkin usang.** Skill: Aurora -> OGL, BlurText ->
   Motion, keduanya [LIKELY]. Snippet versi kini mengindikasikan
   Aurora WebGL mentah; jangan pertahankan klaim OGL/Motion tanpa
   cek tab Code resmi. Tandai ulang sebagai belum terverifikasi.
5. Default delay/stepDuration BlurText masih pilihan versi lama
   (200ms/0.35s vs 50ms/0.06s terindeks) — sudah jujur di dossier,
   tetap belum terverifikasi ke versi registry hari ini.

## Rencana upgrade visual (clean-room, identitas 1:1, anti-slop)

Belum diterapkan (batasan eksekusi). Saat disetujui:

- Aurora: naikkan intensitas tirai di sepertiga atas hero (band +
  halo + rays orisinal demo, bukan shader mereka), tambah drift
  halus mengikuti kursor (mouseInteraction) dan kontrol
  height/glow/paused/direction top-bottom sebagai slider demo;
  colorStops tetap default ungu-hijau-ungu; hormati reduced-motion
  (frame statis tetap indah, bukan gelap).
- BlurText: picu via IntersectionObserver threshold 0.1 sungguhan;
  pastikan frame akhir/screenshot menampilkan judul tajam penuh —
  ambil screenshot setelah animasi selesai (>= delay x kata +
  2 x stepDuration), plus satu frame tengah animasi untuk bukti
  blur->tajam. Jangan screenshot frame pertama lagi.
- Komposisi: hero penuh-lebar gelap khas React Bits, judul besar
  tengah, subjudul kontras, panel props di bawah tetap; tanpa
  dekorasi generik di luar identitas Aurora+BlurText.
- Screenshot layak pajang ke `docs/screenshots/audit-1-1/react-bits-*.png`
  (hasil akhir + frame tengah), dibandingkan berdampingan dengan
  deskripsi resmi Aurora/BlurText; screenshot sumber hanya bila
  bisa diambil sah dari halaman publik tanpa menyalin aset Pro.
- Perbarui skill/dossier: props Aurora kini [LIKELY sampai tab Code
  resmi terbaca], status dependensi OGL/Motion, threshold yang kini
  benar-benar diimplementasikan.

## Deviasi yang sah (tetap)

- Shader dan animasi ditulis ulang (Commons Clause); yang
  dipertahankan perilaku + parameter terdokumentasi + atribusi.
- Kontrol slider adalah alat ukur demo, bukan komponen asli.
- Pro tidak dipakai/ditiru.

## Vonis

**1:1 dengan deviasi tercatat untuk perilaku inti, tetapi visual
saat ini GAGAL layak pajang** (hero kosong di screenshot) dan props
Aurora tertinggal dari versi kini. Bukan 1:1 terverifikasi penuh.
Naik kelas hanya setelah upgrade clean-room di atas diterapkan dan
screenshot akhir + frame tengah dibandingkan dengan sumber resmi.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai, clean-room)

- Aurora (shader orisinal demo, bukan source mereka): tirai sepertiga
  atas jauh lebih hidup (core/halo/rays dinaikkan, fade bawah),
  drift halus mengikuti kursor (`mouseInteraction`), kontrol
  `height`/`glow`/`direction` top-bottom/`paused` sebagai slider &
  tombol ukur; colorStops tetap `['#5227FF','#7cff67','#5227FF']`.
  Fallback tanpa WebGL/reduced-motion: poster gradien ungu-hijau-ungu
  terang, bukan gelap.
- BlurText: `threshold 0.1` kini IntersectionObserver sungguhan di
  demo (animasi jalan saat 10% judul terlihat).
- Klaim dependensi OGL/Motion ditandai ulang belum terverifikasi ke
  versi kini di demo, `skills/react-bits/SKILL.md`, dan
  `research/react-bits.md`; daftar props Aurora kini [LIKELY].
- Screenshot sesudah animasi selesai (judul tajam penuh, Aurora hidup):
  `demos/react-bits/screenshot.png` +
  `docs/screenshots/audit-1-1/react-bits-hasil.png`; frame tengah
  blur→tajam: `docs/screenshots/audit-1-1/react-bits-hasil-tengah.png`.
  Catatan: screenshot butuh WebGL (SwiftShader); tanpa GPU demo jatuh
  ke poster fallback terang.
- Vonis: **1:1 dengan deviasi tercatat** — visual kini layak pajang;
  bukan terverifikasi penuh (props/default versi kini [LIKELY], tab
  Code resmi belum terbaca). `catalog.json` tidak diubah.
