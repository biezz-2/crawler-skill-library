# Dossier: grainy-gradient

Tanggal riset: 2026-12-15; demo dibangun ulang 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (parameter visual, layout,
dan interaksi contoh sumber direplikasi dalam implementasi orisinal;
bukan klaim 1:1 pixel-penuh — lihat Bukti perbandingan + Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/grainy-gradient —
  clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- 2026-12-16 dibaca ulang sebagai teks lewat halaman GitHub:
  `skills/grainy-gradient/SKILL.md` (120 baris render) dan
  `skills/grainy-gradient/examples/index.html` (568 baris render, utuh
  termasuk CSS palet, generator pola SVG, grain, dan spring hover).
  Kode sumber tidak dijalankan dan tidak disalin; contoh sumber tidak
  punya halaman ter-host, jadi screenshot sumber tidak ditangkap —
  perbandingan dilakukan terhadap teks/parameter sumbernya langsung.
- Isi kunci SKILL.md: cover ala ElevenLabs/macOS; 4–5 blob hue bertetangga
  ter-blur penuh; atas terang+sejuk, bawah gelap+hangat; grain abu-abu
  1 piksel fisik (bagian terpenting); pola garis putih tipis opsional
  (sinar, kontur, gelombang suara, grid titik, lensa); enam palet dari
  post asal; tuning teruji (grain 128±70, lantai gelap 15–20%, blob
  90–100% kartu blur 15–20px, mask pola, spring hover k=70 ζ=0,86,
  drift 20–28 dtk, `prefers-reduced-motion` mematikan gerak).
- Berkas di folder sumber (2): `SKILL.md`, `examples/index.html`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| HTML/CSS/Canvas tanpa library | bahan/alat skill | inventaris clone + teks contoh [VERIFIED] |
| Enam palet dari post asal (hex + stop + posisi blob di contoh) | parameter visual | examples/index.html dibaca 2026-12-16 [VERIFIED] |
| Pola SVG garis putih 0,8px opasitas 0,3 + mask radial | parameter visual | examples/index.html [VERIFIED] |
| Grain tile 128×128, 128±70, overlay 0,4, skala DPR | parameter visual | SKILL.md + examples/index.html [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Latar/cover gradien lembut premium: blob warna ter-blur plus lapisan grain
halus, pola garis putih tipis opsional, murni HTML/CSS/Canvas tanpa gambar.
Palet dan tuning diuji terhadap referensi post asalnya.

Alur inti: Pilih palet dari daftar teruji → Gambar blob warna, blur besar →
Tambahkan grain halus di atasnya → Pola garis putih tipis bila perlu →
Cek hasil sebelum kirim: lembut, tidak banding.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone
b5f7deb] — entri ini ringkasan orisinal + atribusi; teks/kode sumber tidak
disalin. Parameter visual faktual (hex palet, ukuran, angka tuning) dan
judul kartu pendek contoh diikuti agar demo setia; implementasinya ditulis
sendiri.

Atribusi: skill `grainy-gradient` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills).

## Penilaian demo lama (sebelum 2026-12-16)

Generik/slop template CSL: satu canvas blob jenuh (ungu/pink/oranye/biru
sekaligus, melanggar aturan hue bertetangga) di panel gelap, hanya slider
kekuatan grain, tanpa enam palet, tanpa pola garis, tanpa kartu persegi
berjudul, tanpa arah terang-sejuk→gelap-hangat, plus CSS template tak
terpakai. Tidak mewakili contoh sumber.

## Demo yang dibangun ulang (`demos/grainy-gradient/index.html`)

Viewport pertama = dinding 3×2 kartu persegi contoh sumber, tanpa header
CSL di atasnya:

- Grid `repeat(3, min(330px, 28vw))`, gap 22px, padding 40px, latar
  `#f7f7f4`; kartu radius 20px, border dalam 0,5px, judul putih Inter 400
  8cqw maks 2 baris (judul pendek contoh dipertahankan).
- Enam palet persis parameter contoh: gradien dasar 5 stop + 4 blob
  radial-gradient (stop alpha 100/78/45/16/0 via `color-mix` oklab,
  ukuran 85–100%, posisi sudut/tepi setinggi pita warna, blur 18px),
  drift 20/22/26/28 dtk bergantian arah.
- Pola kartu 2–6 mengikuti examples/index.html: sinar (30 garis, asal
  jauh di bawah kartu), gelombang suara (26 garis), kontur konsentris
  (22 cincin), grid titik (jarak 5,5), lensa (14 bentuk di tepi);
  stroke putih 0,8px, opasitas 0,3, mask
  `radial-gradient(ellipse 50% 46%, transparent 30%, #000 100%)`.
- Grain: tile canvas 128×128 abu-abu 128±70, di-tile `overlay` opasitas
  0,4, canvas diskalakan `devicePixelRatio` (1 piksel noise = 1 piksel
  fisik), digambar ulang saat resize.
- Hover: spring stiffness 70, damping ratio 0,86 (4 sub-step); blob
  bergeser ke arah kursor (maks ±4,5% kartu), pola ±1,5% berlawanan,
  cahaya lembut `soft-light` di kursor; kembali ke diam saat kursor
  pergi. Semua gerak mati pada `prefers-reduced-motion`.
- Di bawah panggung: bagian CSL berbahasa Indonesia (resep, cek sebelum
  kirim, daftar palet, lisensi/deviasi) + kontrol pemeriksaan: slider
  opasitas grain (default 0,40), toggle pola, toggle drift, tombol reset
  ke parameter sumber.

## Bukti perbandingan (2026-12-16, Chromium headless lokal)

- Screenshot demo `demos/grainy-gradient/screenshot.png` 1200×800
  (`prefers-reduced-motion` dipaksa agar keadaan diam): enam kartu
  330×330 di (83,59), (435,59), (787,59), (83,411), (435,411), (787,411)
  — persis hitungan layout contoh (3×330 + 2×22 gap + 2×40 padding,
  terpusat). Grain halus rata terlihat di area terang, memudar di area
  gelap; pola terbaca di tepi, tengah bersih; tidak ada tepi blob keras.
- Mobile 390×844: 2 kolom (deviasi tercatat), judul terbaca, tanpa overflow.
- Interaksi diuji via CDP: hover sudut kanan-bawah kartu 1 →
  blob `translate(3.608%, 3.157%)`, glow opasitas 1; kursor pergi →
  kembali ≈0, glow 0. Slider grain 0,10 dan toggle pola bekerja; reset
  mengembalikan 0,40 + pola/drift menyala.
- Screenshot sumber tidak ada: contoh sumber tidak ter-host dan kodenya
  tidak dijalankan (tanpa lisensi eksplisit). Karena itu status tetap
  "1:1 dengan deviasi tercatat", bukan 1:1 pixel-penuh.

## Deviasi dari 1:1 + alasan

1. Implementasi orisinal; parameter visual dan judul kartu pendek
   mengikuti contoh, kode/teks sumber tidak disalin (lisensi tidak
   eksplisit).
2. Grain memakai PRNG ber-seed (mulberry32), bukan `Math.random`, agar
   screenshot reproduksibel; distribusi 128±70 sama.
3. Urutan pola mengikuti examples/index.html (kartu 3 gelombang,
   kartu 4 kontur); teks SKILL.md menyebut urutan sebaliknya
   (kontur kartu 3, gelombang kartu 4) — inkonsistensi sumber dicatat,
   contoh yang menang karena itu artefak visualnya.
4. Layout mobile ≤700px menjadi 2 kolom agar judul terbaca; contoh
   sumber tetap 3 kolom di semua lebar. Desktop tidak berubah.
5. Bagian penjelasan + kontrol CSL di bawah panggung adalah tambahan
   perpustakaan; default-nya persis parameter sumber.
6. Font Inter tidak terpasang di mesin screenshot; fallback system-ui
   dipakai (stack font sama dengan sumber, tanpa font eksternal).

## Yang tidak terverifikasi

- Perbandingan pixel terhadap render contoh sumber (tidak ter-host,
  kode tidak dijalankan).
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — layout, palet, pola, grain, dan
interaksi contoh sumber direplikasi dengan parameter persis dan bukti
screenshot/interaksi di atas; deviasi implementasi dinyatakan terbuka.
