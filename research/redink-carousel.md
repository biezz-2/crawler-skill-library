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
- Rasio kartu carousel: README yang terbaca tidak menyebut angka rasio
  eksplisit; demo memakai 3:4 potret (format umum Xiaohongshu) dan menandainya
  sebagai pilihan demo, bukan parameter repo terverifikasi.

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
- Tampilan UI asli (warna, layout halaman generate): gambar showcase README
  tidak dianalisis piksel; palet merah demo adalah rekonstruksi identitas RED,
  bukan sampling UI repo.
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
