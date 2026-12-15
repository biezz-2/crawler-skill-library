# Audit 1:1 — redink-carousel

Tanggal audit: 2026-12-15. Slug saja; `data/catalog.json` tidak disentuh,
tidak commit. **Clean-room CC BY-NC-SA 4.0:** tidak ada kode/teks/gambar
repo yang disalin; situs Redink.top berkode undangan tidak dibuka,
tidak daftar, tidak ada API key/kuota dipakai.

## Batasan screenshot sumber

`browser.open` ke sumber sah slug ini gagal 2026-12-15 dengan 429
*upstream browser service* (bukan bukti situs sumber mati/menolak), dan
instruksi sistem melarang mengulang permintaan yang sama lewat tool lain.
Subagent ini juga tidak punya live browser. Jadi screenshot **hasil**
ditangkap lokal hari ini (Chromium headless, file demo sendiri), sedangkan
screenshot **sumber** eksternal masih harus ditangkap parent/live-browser
agent pada URL + keadaan persis di bagian vonis. Tidak ada screenshot
sumber yang dipalsukan dari render dossier. Tidak ada beli/daftar/gated/
salin berbayar dalam audit ini.

## Bukti yang benar-benar dibuka

- `research/redink-carousel.md` (README repo HisMax/RedInk dibuka penuh
  2026-12-15, commit `9e2c62f`, v1.4.3), `skills/redink-carousel/
  SKILL.md`, `demos/redink-carousel/index.html` teks penuh, screenshot
  lama dan baru.
- Pencarian web 2026-12-15 mengoroborasi dari snippet repo primer:
  3 langkah outline (edit/reorder/deskripsi kustom sangat dianjurkan)
  → sampul → isi massal konkuren s.d. 15, konkurensi mati default untuk
  API terbatas, outline 15–30 detik, Docker port 12398, lisensi
  personal CC BY-NC-SA 4.0 (GitHub NOASSERTION), komersial terpisah.
- Hasil: `docs/screenshots/audit-1-1/redink-carousel-hasil.png`
  (1440×1000) + `-hasil-mobile.png` (390×844); katalog diperbarui.

## Perbedaan sumber vs hasil + perbaikan

1. **Outline tidak bisa diedit — cacat fidelitas terbesar.** Langkah 1
   sumber adalah outline per halaman yang diedit + deskripsi visual
   kustom; demo lama menampilkannya statis. Kini tiap halaman punya
   input judul/isi/deskripsi visual yang langsung menyinkronkan kartu
   carousel.
2. **Jumlah halaman terkunci 5.** Sumber: default 5 bila tidak disebut
   (v1.4.3), pengguna bisa menyebut jumlah. Ditambah pemilih 3/5/7/10/
   15 halaman; templat + palet kartu berputar, penutup tetap terakhir.
3. **Keadaan awal tidak konsisten.** Outline+kartu contoh sudah tampil
   tetapi “Generate sampul” disabled dan status menyuruh buat outline
   dulu. Kini contoh bawaan dinyatakan termuat siap edit dan sampul
   bisa langsung di-generate.
4. **XSS dari topik.** Judul/isi/deskripsi dimasukkan via `innerHTML`
   tanpa escape. Ditambah `esc()` untuk semua teks pengguna di kartu
   dan outline.
5. **Tidak ada unduhan set.** Sumber: unduh sampul+isi berurutan dari
   history/output. Demo kini bisa unduh set outline+copywriting
   sebagai Markdown lokal (gambar tetap prosedural, dinyatakan terang).
6. **Visual kartu monoton + teks tertutup ilustrasi.** Semua halaman
   memakai SVG tanaman sama dan pot menutupi teks sampul di screenshot.
   Ditambah 5 adegan SVG orisinal bergilir (tanaman/jendela/kesalahan/
   kalender/sebelum–sesudah), tekstur titik halus, dan z-index teks di
   atas ilustrasi. Identitas merah RED `#ff2442` + kartu 3:4
   dipertahankan; `example.svg` sudah spesifik, tidak diubah.
7. Parameter yang sudah cocok dipertahankan: 3 langkah, outline
   15–30 dtk (klaim README, demo dipercepat dinyatakan), konkurensi
   mati default/nyala s.d. 15, generate ulang per halaman dengan
   konteks sampul+outline, copywriting v1.4.1, stack Flask/Vue/Gemini 3
   + Nano Banana Pro, port 12398, peringatan lisensi NC-SA.

## Deviasi yang tetap

Outline templat deterministik bukan Gemini; kartu CSS/SVG prosedural
bukan Nano Banana Pro (render teks/konsistensi gaya asli tidak diuji,
butuh kunci API); rasio 3:4 pilihan demo (README tanpa angka rasio);
palet merah rekonstruksi identitas RED, bukan sampling UI repo;
riwayat persisten/pemulihan record hanya dijelaskan, tidak
diimplementasikan; reorder halaman tidak diimplementasikan (repo pun
tidak menganjurkannya); contoh topik Indonesia, bukan contoh repo.

## Vonis

**1:1 dengan deviasi tercatat** untuk alur 3 langkah + parameter README
dalam medium clean-room; bukan terverifikasi penuh (aplikasi asli tidak
dijalankan, UI asli tidak dibandingkan piksel). Parent: bila menangkap
screenshot sumber https://github.com/HisMax/RedInk untuk perbandingan,
pertimbangkan lisensi NC-SA sebelum menerbitkannya di repo publik —
tangkapan audit internal lebih aman daripada pajangan publik.
Validator 0 error, 22 tes lulus.
