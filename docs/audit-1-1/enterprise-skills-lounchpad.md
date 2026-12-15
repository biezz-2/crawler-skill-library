# Audit 1:1 — enterprise-skills-lounchpad

Tanggal audit: 2026-12-15. Status: **audit baca-saja selesai; screenshot baru,
perbaikan kode, dan peningkatan visual TERHALANG** (lihat Vonis). Fidelitas
tetap **1:1 dengan deviasi tercatat**, bukan terverifikasi penuh.
Tidak ada pendaftaran/pembelian/login Lounchpad.

## Bukti yang benar-benar diperiksa

- `research/enterprise-skills-lounchpad.md`,
  `skills/enterprise-skills-lounchpad/SKILL.md`, `example.svg`,
  `demos/enterprise-skills-lounchpad/index.html` dibaca teks penuh.
- `demos/enterprise-skills-lounchpad/screenshot.png` yang sudah ada dilihat:
  hanya hero hitam + statistik + chip stack; **tidak ada kartu katalog yang
  terlihat**, jadi screenshot ini tidak membuktikan grid/reveal/modal.
- Sumber `https://skill.lounchpad.com/`: text-fetch audit ini gagal 429 dan
  tidak diulang. Bukti sumber = pengamatan live-browser hanya-baca
  2026-12-15 02:32–02:39 WIB di dossier (`skill.lounchpad.com` →
  `lounchpad.com`, 38 kartu, Connect Now berikon Claude, dinding Google,
  tanpa harga publik). Tidak ada frame sumber baru pada audit ini.

## Yang cocok

- 12 nama+versi kartu persis dossier: Skill Engineer V39, Motion Magic M12,
  Graphic Designer VD28, Animation Studio A15, UI Component UI7,
  Icon Generator I5, Motion Templates M11, Color Palette D7,
  Typography Master D6, 3D Design 3D4, DesignFlow HF21, ComputeMax HS18.
- Identitas visual teramati terimplementasi: hitam pekat, hero besar tengah,
  grid 3 kolom kartu gelap, aksen biru `#7db4ff` + oranye-coral `#ff7a59`,
  reveal blur via IntersectionObserver, modal dinding Google tanpa login.
- Klaim 300+/unduhan/revenue dilabeli klaim belum terverifikasi; angka
  unduhan tidak dikarang; ejaan domain lounchpad ditegaskan.

## Perbedaan / cacat ditemukan

1. **Jumlah kartu salah secara visual: demo menampilkan 18 kartu**
   (12 bernama + `GENERIC=6`), sumber menampilkan 38. Panjang scroll,
   kepadatan grid, dan reveal baris bawah jadi tidak 1:1. Dossier mencatat
   deviasi ini, tetapi jumlahnya bisa diperbaiki tanpa mengarang nama:
   26 kartu generik berlabel jujur = 38 total.
2. **Copy hero karangan kami** ("Skill AI kelas enterprise, siap connect ke
   Claude", kartu statistik 300+/38/—, chip stack, logo `lounchpad.`)
   tampil seperti copy situs; dossier tidak mencatat teks hero/logo persis
   sumber. Label rekreasi ada di paragraf kecil, bukan pada hero itu sendiri.
3. **Deskripsi kartu karangan dari nama** — diakui di catatan bawah grid,
   tetapi tidak dilabeli per kartu.
4. **Ikon Claude digambar ulang** sebagai goresan asterisk coral dan logo
   Google digambar ulang sebagai SVG di modal; keduanya aproksimasi merek
   tanpa label, bukan aset sumber.
5. **Pencarian kartu adalah tambahan demo** (dossier mengakuinya), bukan
   fitur teramati sumber.
6. **Screenshot pajangan lemah**: berhenti di hero, katalog/modal/reveal
   yang jadi identitas entri tidak terlihat. Cover `example.svg` biru
   generik berlabel WEB-UI, tidak menyerupai katalog hitam/coral sumber.
7. Isi skill, harga, lisensi, 26 nama kartu, angka unduhan/revenue tetap
   tidak terverifikasi (di balik dinding masuk).

## Visual: vonis + peningkatan wajib (syarat Maringai 2026-12-15)

Hero demo sudah kuat, tetapi contoh visual keseluruhan **belum layak
pajang** karena katalognya tidak terlihat di screenshot dan cover generik.
Peningkatan yang wajib, tetap 1:1 identitas sumber (hitam, coral/biru,
grid gelap, blur-reveal, dinding Google):

1. 38 kartu total (12 bernama + 26 generik berlabel), reveal blur berjenjang
   per baris persis perilaku teramati, reduced-motion tetap aman.
2. Screenshot pajangan dua frame: hero+katalog terlihat, dan modal dinding
   Google; bukan hero saja.
3. Cover diganti visual katalog hitam/coral (grid kartu + Connect Now),
   bukan template biru generik.
4. Tanpa mengarang copy/nama/angka sumber; label rekreasi tetap terbaca.

## Perbaikan

Belum diterapkan (terhalang, lihat Vonis). Siap diterapkan hanya pada slug
ini setelah izin: `GENERIC=26` + teks catatan disesuaikan, label deskripsi
karangan per kartu/catatan lebih menonjol, cover + screenshot baru di atas.

## Deviasi yang tetap sah

- 26 nama kartu tidak dikarang, angka unduhan tidak dikarang, modal meniru
  dinding tanpa login sungguhan, pencarian tambahan demo, hex/font token
  setara visual (tidak terukur dari sumber).

## Vonis

**Tetap 1:1 dengan deviasi tercatat; jangan naikkan ke terverifikasi penuh.**
Tidak ada perbandingan screenshot sumber-vs-hasil pada audit ini. Alasan
terhalang: hasil exec pertama atas repo ini ditandai sistem gagal cek
risiko eksekusi, dengan instruksi tidak menjalankan isi repo dan tidak
membukanya di editor tanpa persetujuan pengguna. Screenshot katalog/modal
dan edit visual termasuk tindakan itu. Perlu izin eksplisit Maringai.
`data/catalog.json` tidak disentuh; tidak ada commit; Lounchpad tidak
didaftari/dibeli/dilogini.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- `GENERIC=26`: demo kini 38 kartu total (12 bernama persis + 26 generik
  berlabel jujur), sama jumlah tampil sumber. Terverifikasi dump-DOM
  headless: 38 elemen kartu.
- Copy hero dilabeli di hero itu sendiri: "Rekreasi demo — copy
  hero/logo di halaman ini karangan kami, bukan teks situs."
- Deskripsi dilabeli per kartu: "DESKRIPSI RINGKASAN DEMO, BUKAN TEKS
  SITUS" (generik: "label jujur demo"). Catatan bawah grid kini juga
  menyebut ikon Claude/logo Google gambar ulang aproksimasi dan
  pencarian sebagai tambahan demo.
- Cover `skills/enterprise-skills-lounchpad/example.svg` diganti visual
  katalog hitam/coral (grid kartu + Connect Now + Request Access).
- Screenshot baru headless Chromium (Playwright shell), dua frame:
  `demos/enterprise-skills-lounchpad/screenshot.png` (hero + katalog
  terlihat, `?katalog`) =
  `docs/screenshots/audit-1-1/enterprise-skills-lounchpad-hasil.png`,
  dan modal dinding Google
  `docs/screenshots/audit-1-1/enterprise-skills-lounchpad-modal.png`
  (`?modal`). Keduanya dilihat visual.
- Tanpa login/daftar/beli Lounchpad; 26 nama, harga, isi skill tetap
  tidak terverifikasi. Fidelitas tetap **1:1 dengan deviasi tercatat**.
  Tanpa commit.
