# Dossier: redink-carousel

Penulis sumber: HisMax / Mozi (Histone). Sumber: https://github.com/HisMax/RedInk
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(bukan terverifikasi penuh — aplikasi tidak dijalankan, tidak ada panggilan API,
tidak ada perbandingan screenshot UI asli vs demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/HisMax/RedInk (README penuh via browser.open, crawl 2026-12-14 23:38 UTC) | 2026-12-15 | Terbuka: commit 9e2c62f, 43 commit, 5.797 bintang, 1.066 fork (angka saat crawl), lisensi GitHub "Other (NOASSERTION)", dibuat 2025-11-25. Clone `--depth 1` dimulai tetapi dihentikan atas peringatan keamanan sistem; kode tidak dijalankan/dipasang. |
| Pos X Lunar via `research/antigravity-nano-banana-3.md` | 2026-12-15 | Repo #10 dari 16: "kalimat → carousel". |

Situs resmi Redink.top disebut README (daftar butuh kode undangan) — tidak
dibuka, tidak daftar, sesuai aturan gelombang ini.

## Bahan persis penulis (dari README repo)

- RedInk (红墨): generator图文 Xiaohongshu (RED/RedNote) satu atap berbasis
  Nano Banana Pro; janji "satu kalimat, satu gambar: hasilkan teks + gambar
  Xiaohongshu". Didukung komunitas Watcha (观猹).
- Alur 3 langkah: (1) Outline cerdas dari satu kalimat/topik — tiap halaman
  bisa diedit, urutan bisa diubah (tidak dianjurkan), deskripsi kustom per
  halaman sangat dianjurkan; (2) Generate sampul — meniru gaya pribadi,
  render teks akurat, konsisten visual; (3) Generate halaman isi massal —
  konkuren s.d. 15 sekaligus (mode konkurensi tinggi), halaman yang kurang
  bagus bisa di-generate ulang sendiri dengan konteks sampul+outline+input
  agar gaya konsisten.
- Copywriting otomatis (v1.4.1): judul, isi teks, dan tag pos.
- Riwayat/history persisten, simpan otomatis saat edit (debounce 300 ms),
  pemulihan gambar per record agar refresh/retry tidak membakar kuota ulang.
- Stack: backend Python 3.11+ Flask, uv; teks Gemini 3, gambar Nano Banana
  Pro (`gemini-3-pro-image-preview`); frontend Vue 3 + TypeScript, Vite,
  Pinia, CSS modern. Provider bisa diganti: teks Google Gemini atau API
  kompatibel OpenAI; gambar Google GenAI atau API gambar kompatibel OpenAI
  (`text_providers.yaml` / `image_providers.yaml`, atau halaman Settings UI).
- Deploy: Docker `histonemax/redink:latest`, port 12398, volume
  `./history` + `./output`; lokal: backend 12398, frontend Vite 5173,
  skrip start satu klik (start.sh/start.bat).
- Versi terakhir di changelog README: v1.4.3 (2026-06-30) — outline default
  5 halaman bila jumlah tidak disebut; v1.4.2 (2026-03-15); v1.4.1
  (2025-12-29); v1.4.0 (2025-11-30); v1.3.0/v1.2.0 (2025-11-26).

## Parameter terukur (README)

- Outline biasanya 15–30 detik; teks loading v1.4.3 menyebut angka yang sama.
- Konkurensi: mati (default, satu per satu; untuk akun trial GCP $300 /
  API terbatas) vs nyala (paralel s.d. 15).
- `max_output_tokens` default 8000 (v1.2.0).
- Struktur repo: `backend/`, `frontend/`, `docker/`, `history/`, `images/`,
  `scripts/`, `tests/`, Dockerfile, docker-compose.yml, contoh yaml provider.
- Rasio kartu carousel: README tidak menyebut angka rasio, tetapi kode
  frontend sumber memakai `aspect-ratio: 3/4` di tampilan generate/hasil/
  riwayat (terverifikasi gelombang 4, 2026-12-16). Demo memakai 3:4.

## Lisensi

CC BY-NC-SA 4.0 untuk pemakaian personal/nonkomersial (badge + bagian License
README); komersial/SaaS/layanan berbayar butuh lisensi komersial terpisah dari
penulis. GitHub menandai lisensi "Other (NOASSERTION)" karena teks LICENSE
tidak terdeteksi SPDX. Karena NC-SA: entri ini **clean-room** — ringkasan kata
sendiri, demo orisinal tanpa menyalin kode/teks/gambar repo, atribusi penulis +
tautan sumber. Jangan pakai demo/skill ini untuk layanan komersial tanpa
memeriksa kewajiban ShareAlike dan lisensi komersial penulis.

## Tidak terverifikasi

- Akurasi render teks, konsistensi gaya antar-halaman, dan kecepatan generate:
  klaim README/showcase, tidak diuji (butuh kunci API).
- Tampilan UI asli: dianalisis gelombang 4 dari screenshot repo
  (images/index.png, example-2/3/4.png) + token warna frontend; aplikasi
  tetap tidak dijalankan, jadi keadaan interaktif asli (hover, modal,
  pengaturan rinci) belum terverifikasi.
- Harga/kuota Gemini dan provider kompatibel: tidak diverifikasi.
- Situs Redink.top dan mekanisme kode undangan: tidak dibuka.

## Deviasi demo dari 1:1

- Demo satu file offline: outline dibuat templat deterministik dari kalimat
  topik yang diketik (bukan Gemini), kartu digambar CSS/SVG prosedural
  (bukan Nano Banana Pro), langkah outline dipercepat (asli 15–30 dtk).
- Jumlah halaman default 5 mengikuti v1.4.3; toggle konkurensi s.d. 15 dan
  generate-ulang per halaman meniru perilaku README, bukan panggilan API.
- Topik contoh Bahasa Indonesia (tanaman hias apartemen), bukan contoh
  Xiaohongshu repo; panel copywriting judul/isi/tag meniru fitur v1.4.1.

## Status fidelitas

**1:1 dengan deviasi tercatat** — alur 3 langkah, parameter outline/konkurensi,
dan fitur copywriting/regenerasi mengikuti README repo yang dibuka; medium
visual prosedural clean-room, belum terverifikasi penuh.

## Audit 1:1 2026-12-15

Audit slug ini: `docs/audit-1-1/redink-carousel.md` (bukti/perbedaan/perbaikan/
deviasi/vonis), screenshot hasil di `docs/screenshots/audit-1-1/
redink-carousel-hasil.png` + `-hasil-mobile.png`. Status tetap **1:1 dengan
deviasi tercatat**, bukan terverifikasi penuh; lihat dokumen audit untuk
gap screenshot sumber dan perbaikan yang diterapkan.

## Gelombang 4 web-ui (2026-12-16)

Sumber di-clone `--depth 1` ke /tmp (commit `9e2c62f`, sama dengan riset
2026-12-15), README penuh dibaca, screenshot repo dilihat
(`images/index.png` home, `example-2.png` outline, `example-3.png`
generate berjalan, `example-4.png` hasil), parameter UI dibaca dari teks
frontend. Kode tidak dijalankan/dipasang, tidak ada aset/kode/teks yang
disalin (clean-room CC BY-NC-SA). Clone /tmp dihapus sesudahnya.

Parameter UI terverifikasi dari sumber:

- Shell aplikasi: sidebar putih 260 px (logo, Pusat Kreasi, Riwayat,
  pengguna di bawah), latar `#F4F5F7`, primer `#FF2442` (hover `#FF4D6A`,
  aktif `#D91C36`, muda `#FFF0F2`), teks `#333/#666/#999`, radius
  24/16/12/8 px.
- Home: wallpaper grid sampul showcase buram di belakang kartu putih
  radius 24; badge pil merah muda, judul besar, composer kartu dengan
  ikon cari, tombol gambar referensi kiri bawah, pil merah "Buat outline"
  kanan bawah (pucat saat kosong); di bawahnya kartu Kreasi Terakhir +
  Topik Populer berperingkat.
- Outline: judul + subjudul, pil putih "Langkah sebelumnya" + pil merah
  "Mulai generate gambar" kanan atas; grid 4 kolom kartu halaman
  P1..Pn dengan tag Sampul (merah muda)/Isi (abu)/Penutup (hijau),
  pegangan seret + ×, textarea isi penuh, hitungan karakter kanan bawah,
  kartu dashed "+ Tambah halaman".
- Generate: judul Hasil Generate, subjudul "Sedang membuat halaman
  X / N", pil "Kembali ke outline"; kartu progres (label + persen merah
  + bar merah); grid 4 kolom kartu 3:4 dengan spinner lengkung merah +
  teks membuat, label "Page N" di bawah.
- Hasil: judul Kreasi Selesai, subjudul total gambar, pil "Buat lagi" +
  pil merah "Unduh semua"; tiap halaman ↻ generate ulang + Unduh merah.

Demo dibangun ulang mengikuti struktur itu (sebelumnya landing editorial
satu halaman, jauh dari aplikasi asli): lima tampilan nyata (home,
outline, generate/hasil, riwayat, pengaturan) dalam Bahasa Indonesia,
interaksi bekerja — composer + pilihan jumlah halaman (otomatis = 5),
overlay outline (15–30 dtk dinyatakan, demo dipercepat), edit outline
per kartu dengan baris Visual:, seret-urut, tambah/hapus halaman
(maks 15), simpan otomatis debounce 300 ms ke riwayat localStorage,
generate berurutan vs konkurensi tinggi s.d. 15 (toggle di Pengaturan,
default mati), progres persen, generate ulang per halaman, unduh per
halaman SVG 900×1200 (3:4) + unduh set Markdown, panel copywriting
judul/isi/tag bisa disunting+disalin, riwayat buka/hapus, pengaturan
provider teks/gambar. Kartu carousel prosedural orisinal gaya
Xiaohongshu (sampul merah judul besar + strip, halaman isi krem/pastel
dengan stiker, bintang, daftar centang, adegan SVG orisinal, penutup
gelap). Topik populer dan wallpaper adalah contoh orisinal berlabel
demo, bukan data/daftar sumber.

Screenshot hasil (Chromium headless lokal, dilihat dan cacat diperbaiki:
overflow mobile, teks/adegan kartu terpotong, bar progres, wallpaper
tembus kartu): `docs/screenshots/web-ui-gelombang4/redink-desktop-1440x1000.png`,
`redink-outline-1440x1000.png`, `redink-result-1440x1200.png`,
`redink-mobile-390x844.png`, `redink-result-mobile-390x844.png`.

Deviasi tetap: outline templat deterministik bukan Gemini; kartu
CSS/SVG prosedural bukan Nano Banana Pro (foto/teks hasil model tidak
ditiru); unduhan SVG/Markdown bukan gambar model; riwayat localStorage
bukan volume history server; provider di Pengaturan hanya pilihan
tampilan (tanpa API key); teks UI terjemahan bebas Bahasa Indonesia,
bukan teks sumber. Status tetap **1:1 dengan deviasi tercatat**.
