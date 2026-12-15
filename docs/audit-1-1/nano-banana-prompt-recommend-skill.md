# Audit 1:1 — nano-banana-prompt-recommend-skill

Tanggal audit: 2026-12-15. Status: **audit baca-saja selesai; screenshot baru,
perbaikan kode, dan peningkatan visual TERHALANG** (lihat Vonis). Fidelitas
tetap **1:1 dengan deviasi tercatat**, bukan terverifikasi penuh.

## Bukti yang benar-benar diperiksa

- `research/nano-banana-prompt-recommend-skill.md`,
  `skills/nano-banana-prompt-recommend-skill/SKILL.md`, `example.svg`,
  `demos/nano-banana-prompt-recommend-skill/index.html` dibaca teks penuh.
- Sumber dibuka text-fetch audit ini:
  `https://github.com/YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill`
  — commit saat ini `6ec1d8181755365d99cb759a4f93d597b9effd8e`, sama dengan
  HEAD `6ec1d81` di dossier. Daftar berkas root terkonfirmasi tanpa
  `LICENSE` (klaim MIT README tetap tanpa berkas lisensi). README terkonfirmasi:
  maks 3 rekomendasi + gambar sampel, dua mode, grep JSON tidak memuat utuh,
  sinkron 2×/hari 00:00 & 12:00 UTC, instalasi clawhub/`npx skills i`,
  model `gemini-3-pro-image-preview`, footer atribusi YouMind.
- `demos/nano-banana-prompt-recommend-skill/screenshot.png` yang sudah ada
  dilihat: hero + alur Step 0–5 + kotak cari + batang manifest; **hasil
  rekomendasi dan panel remix tidak terlihat** (terpotong di manifest).

## Yang cocok

- Alur Step 0–5, maks 3 rekomendasi, gambar sampel wajib, remix hanya
  setelah memilih, footer atribusi, dan jebakan lisensi sesuai dossier/skill.
- Manifest demo persis dossier: total 15.866, 11 kategori — social-media-post
  9.891, product-marketing 5.784, profile-avatar 2.166, poster-flyer 1.052,
  others 1.108, game-asset 733, comic-storyboard 705, infographic-edu-visual
  607, ecommerce-main-image 584, app-web-design 240, youtube-thumbnail 231;
  catatan multi-kategori ada.
- Indeks sampel 12 entri buatan sendiri dilabeli rekreasi; prompt/gambar
  komunitas tidak disalin.

## Perbedaan / cacat ditemukan

1. **Kartu hasil demo tidak memenuhi format Step 3 sumber**: tidak ada
   pratinjau prompt ≤100 karakter, tidak ada tautan galeri, tidak ada gambar
   sampel (hanya catatan "wajib ditampilkan di sini"), deskripsi sampel
   buatan kami. Inti skill justru gambar sampel wajib — demo melanggarnya
   secara visual, walau mengakuinya sebagai deviasi.
2. **Footer atribusi tidak muncul setelah hasil pencarian**; hanya di dalam
   output remix dan penjelasan footer halaman. Sumber mewajibkannya tiap
   respons.
3. **Step 1 klarifikasi dan Step 0.5 mode ilustrasi tidak berfungsi di
   demo**: permintaan kabur langsung dicari; tempel artikel/skrip tidak ada
   jalurnya. Step 4 prompt custom hanya dijelaskan di keadaan kosong,
   tidak dihasilkan/dilabeli buatan AI di UI.
4. **Remix demo menyempit**: hanya topik + suasana; pertanyaan personalisasi
   sumber (mis. gender tokoh, setting, mood) dan prompt Inggris untuk
   generate (README multi-language) tidak ada.
5. **Label kategori `Uncategorized`** di demo vs `others`/`others.json` di
   dossier/sumber; urutan batang mengikuti dossier, bukan tabel README
   yang angkanya dibulatkan (10.000+/3.600+/…) — pilihan manifest benar,
   tetapi perbedaan README vs manifest tidak dijelaskan di demo.
6. **Skor cocok karangan demo** (substring kata kunci, `kw.includes(w)`)
   rawan cocok palsu dan bukan penilaian agen/grep sumber; label skor ada,
   penjelasan bahwa ini pengganti penilaian agen hanya di dossier.
7. **SKILL.md melewatkan** instalasi manual `npx openskills install`,
   Windsurf, dan model ID; README Mode 1 menjanjikan prompt Inggris persis
   untuk disalin sedangkan SKILL.md sumber membatasi pratinjau ≤100
   karakter — ketegangan sumber ini tidak dicatat di skill/demo kami.
8. **Screenshot pajangan terpotong** sebelum hasil/remix; cover
   `example.svg` sudah seidentitas demo (gelap/kuning, 3 kartu) dan paling
   kuat di antara empat slug audit ini, tetapi kartu cover tanpa gambar
   sampel juga mengulang deviasi nomor 1.

## Visual: vonis + peningkatan wajib (syarat Maringai 2026-12-15)

Identitas visual demo (gelap `#101820`, kuning `#ffd94d`, Georgia) kuat dan
konsisten cover–demo, tetapi contoh visual **belum layak pajang penuh**
karena hasil top-3 + remix tidak terlihat di screenshot dan kartu tanpa
gambar sampel terasa kosong. Peningkatan wajib, tetap 1:1 alur sumber:

1. Screenshot pajangan menampilkan hasil top-3 terpilih + panel remix,
   bukan berhenti di manifest.
2. Kartu hasil dilengkapi pratinjau prompt ≤100 karakter, tautan galeri
   (sampel: nonaktif/berlabel), dan slot gambar sampel jujur berlabel
   "gambar sampel sumber tidak disalin" dengan visual placeholder
   terdesain, bukan ruang kosong.
3. Footer atribusi tampil di bawah hasil; keadaan kosong menghasilkan
   prompt custom berlabel buatan AI; klarifikasi Step 1 untuk kueri kabur.
4. Motion hanya pada transisi cari → top-3 → remix, reduced-motion aman;
   tanpa gambar/prompt komunitas yang disalin.

## Perbaikan

Belum diterapkan (terhalang, lihat Vonis). Siap diterapkan hanya pada slug
ini setelah izin: format kartu Step 3, footer per respons, Step 1/0.5/4
berfungsi, label `others`, catatan README-vs-manifest dan prompt-persis
vs pratinjau, screenshot baru di atas.

## Deviasi yang tetap sah

- Indeks sampel 12 entri + skor eksplisit menggantikan 15.866 prompt JSON
  dan penilaian agen; Step 0 tarik-ulang jaringan tidak dijalankan offline;
  isi references tidak diunduh/disalin; instalasi/generate tidak dijalankan.

## Vonis

**Tetap 1:1 dengan deviasi tercatat; jangan naikkan ke terverifikasi penuh.**
Sumber GitHub terverifikasi ulang pada commit yang sama, tetapi tidak ada
perbandingan screenshot sumber-vs-hasil dan tidak ada screenshot baru pada
audit ini. Alasan terhalang: hasil exec pertama atas repo ini ditandai
sistem gagal cek risiko eksekusi, dengan instruksi tidak menjalankan isi
repo dan tidak membukanya di editor tanpa persetujuan pengguna. Edit
visual/demo dan screenshot termasuk tindakan itu. Perlu izin eksplisit
Maringai. `data/catalog.json` tidak disentuh; tidak ada commit.

## Perbaikan diterapkan 2026-12-15 (persetujuan eksplisit Maringai)

Maringai menyetujui setelah peringatan keamanan: "Ya, lanjutkan
terapkan perbaikan audit yang terhalang gerbang keamanan". Diterapkan
persis daftar perbaikan di atas, tanpa commit/push, `catalog.json`
tidak diubah, prompt/gambar komunitas tidak disalin:

- Kartu hasil format Step 3: slot gambar sampel terdesain
  (visual prosedural per kategori) berlabel "gambar sampel sumber
  tidak disalin", pratinjau prompt ≤100 karakter susunan demo,
  tautan galeri sampel nonaktif berlabel, catatan gambar referensi,
  nama berkas kategori manifest. Keadaan awal = top-3 terpilih +
  panel remix terbuka (dilabeli contoh keadaan setelah memilih).
- Footer atribusi tampil di bawah hasil pada setiap respons
  (hasil, klarifikasi, keadaan kosong, remix).
- Step 1 berfungsi: kueri kabur ("gambar bagus") membuka panel
  klarifikasi jenis/topik/audiens dengan chip pilihan. Step 0.5
  berfungsi: tombol tempel artikel/skrip + deteksi mode ilustrasi.
  Step 4 berfungsi: tanpa kecocokan menghasilkan prompt custom
  berlabel "[BUATAN AI — bukan dari perpustakaan YouMind]".
- Remix diperluas: topik, tokoh (gender), setting, mood ->
  prompt Inggris siap generate + footer. Skor dilabeli pengganti
  penilaian agen; label kategori `others`/`others.json`; catatan
  README (angka dibulatkan) vs manifest (persis) dan ketegangan
  prompt-persis README vs pratinjau ≤100 SKILL.md tampil di demo.
- `skills/.../SKILL.md` dilengkapi instalasi manual
  `npx openskills install`, Windsurf, model
  `gemini-3-pro-image-preview`, dan ketegangan sumber di atas.
  Cover `example.svg` kini punya slot sampel berlabel di 3 kartu.
- Manifest dipindah ke `<details>` di bawah hasil agar screenshot
  tidak berhenti di manifest. Screenshot baru:
  `demos/nano-banana-prompt-recommend-skill/screenshot.png`
  1200x800 top-3 (sha256
  `5fd231fafd78888079fdaa86949ba891d7133e173c7dd785c8e8b982ad66f3f4`)
  dan `docs/screenshots/audit-1-1/nano-banana-prompt-recommend-skill-hasil.png`
  1200x1320 top-3 + footer + remix utuh. Dilihat sendiri.
  Transisi hanya hover/border, reduced-motion aman.
- Verifikasi: sintaks JS `node --check` OK; `scripts/validate.py`
  0 error.

Vonis sesudah perbaikan: cacat 1-8 tertutup sebatas indeks sampel;
**tetap 1:1 dengan deviasi tercatat** (12 entri sampel + skor kata
kunci menggantikan 15.866 prompt dan penilaian agen, gambar sampel
placeholder berlabel, Step 0 jaringan tidak dijalankan) — bukan
terverifikasi penuh.
