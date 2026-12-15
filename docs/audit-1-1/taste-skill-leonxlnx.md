# Audit 1:1 — taste-skill-leonxlnx

Tanggal audit: 2026-12-15. Vonis usulan: **deviasi-tercatat**.

## Bukti sumber dibuka

- `https://github.com/Leonxlnx/taste-skill` dibuka ulang via fetch teks
  2026-12-15 08:56 UTC [VERIFIED]: commit saat ini
  `952435f63acece7d2fcb4b4d3c1786c1c43603e0` — **sama** dengan commit
  clone dossier (`952435f`); lisensi MIT; README: tasteskill 2.5.1,
  instalasi `npx skills add ... --skill "design-taste-frontend"`,
  Node 22+ + Chrome/Edge/Chromium, ffmpeg opsional, checker
  1440/1024/820/768/390, gate maks 3 ronde, kind
  software/gaming/tech/product/service/place, foto pustaka terkurasi
  dengan kredit satu baris footer expandable, shader hanya
  software/gaming/tech. Star kini 129.441 (dossier 129.247 — angka
  bergerak, bukan deviasi isi).
- Dibaca: `research/taste-skill-leonxlnx.md`,
  `demos/taste-skill-leonxlnx/index.html` + `screenshot.png` yang sudah
  ada, `skills/taste-skill-leonxlnx/SKILL.md`. Entri `data/catalog.json`
  slug ini tidak terbaca langsung (exec terhalang, lihat blocker).
  `tasteskill.dev` tidak dibuka ulang (fetch sumber kena rate-limit
  429 pada permintaan lain; tidak diulang).

## Perbandingan nyata (token/aturan repo vs kode demo)

Cocok [VERIFIED dari kode demo vs dossier hasil clone]: palet
flour-terracotta `#f6f1e7/#ebe3d4/#2b241e/#6a5f54/#a3472b`, Nunito,
skala place h2 clamp maks 48px lh 1.104, foto persegi, tombol 44px
radius 2px, hover tombol -1px/150ms, press +1px scale .985/90ms,
ease `cubic-bezier(.2,.8,.2,1)` + entrance `(.22,1,.36,1)`, entrance
baris naik + foto menetap dari scale 1.05 dalam ±1,1 dtk, copy
kategori+tempat + fakta keras, tanpa caption, kredit CC0 expandable
di footer, nol WebGL untuk place, violet hanya di versi "sebelum"
sebagai contoh pelanggaran.

Perbedaan ditemukan:

1. **Equal edges/container**: dossier place container 1200px gut 120px;
   demo `.after .wrap{max-width:1200px;padding-inline:clamp(24px,8vw,120px)}`
   di dalam halaman katalog max 1180px + stage — tepi konten tidak
   pernah berada di x=120 pada viewport 1440 seperti sistem aslinya.
   Demo adalah panggung perbandingan, bukan halaman utuh; checker
   aslinya tidak dijalankan (dossier mengakuinya).
2. **Hover foto keluar**: aturan 600ms masuk / 400ms keluar; kode demo
   `transition:transform .6s` dua arah (hover juga .6s). Deviasi gerak
   kecil yang belum tercatat.
3. Semantik: judul hero demo `h2` (di bawah h1 katalog), bukan h1
   halaman seperti hasil skill; hero padding 40/56px vs ritme sistem
   (mulai 48px di bawah header, berakhir 64px di atas fold) tidak
   dibuktikan pada 1440×900.
4. Tidak ada dealt moment terpisah yang di-deal script, section penuh
   per layar, atau `GATE:` — cakupan satu layar, sudah dilabeli demo.

Usulan perbaikan: transisi keluar foto 400ms; catat deviasi container
di tabel aturan demo. **Belum diterapkan** (blocker di bawah).

## Blocker screenshot + perbaikan file

Hasil listing repo via exec memicu peringatan keamanan eksekusi sistem:
isi repo tidak boleh dijalankan/diedit tanpa persetujuan eksplisit.
Audit read-only: tidak ada screenshot sumber/hasil baru viewport sama
di `docs/screenshots/audit-1-1/`; perbandingan memakai README sumber
yang dibuka hari ini, token dossier dari clone commit yang sama, kode
demo, dan `screenshot.png` demo yang sudah ada. Checker/gate asli juga
tidak dijalankan (butuh clone + Chrome headless = menjalankan kode
sumber). Pembuka: persetujuan eksplisit untuk headless screenshot +
menjalankan checker/gate repo MIT ini pada demo.

## Vonis

**deviasi-tercatat** — token, palet, font, dan aturan yang diterapkan
persis repo pada commit yang sama; tetapi demo panggung sebelum/sesudah
satu layar, bukan situs hasil skill yang lolos checker/gate.
Bukan terverifikasi-1-1.

## Standar visual tambahan Maringai (2026-12-15)

Contoh visual harus sangat keren dan layak pajang landing/katalog,
tetap setia identitas sumber — untuk slug ini justru aturannya
sendiri yang jadi standar: tanpa gradien violet/glow/bento generik di
versi sesudah. Peningkatan wajib saat perbaikan diizinkan — foto hero
lebih dominan dan tajam, ritme satu section per layar pada 1440×900,
equal edges terbukti, entrance ±1,1 dtk dan hover terukur (termasuk
transisi keluar foto 400ms), screenshot akhir mode sesudah penuh
layak pajang; mode bandingkan tetap alat bukti, bukan tampilan utama.
