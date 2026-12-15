# Audit 1:1 — gpt-astra-motion-studio-course

Tanggal audit: 2026-12-15. Vonis usulan: **deviasi-tercatat**.

## Bukti sumber dibuka

- Sumber kursus `https://x.com/slash1sol/status/2132187700958572639`:
  fetch teks hari ini **ditolak kebijakan domain x.com**; tidak diulang
  lewat jalur lain. Bukti isi kursus yang sah di repo adalah temuan live
  browser hanya-baca 2026-12-15 02:32–02:36 WIB yang diringkas dossier
  (prompt panjang tidak disalin).
- Dibaca: `research/gpt-astra-motion-studio-course.md`,
  `demos/gpt-astra-motion-studio-course/index.html` + `screenshot.png`
  yang sudah ada, `skills/gpt-astra-motion-studio-course/SKILL.md`.
  Entri `data/catalog.json` slug ini tidak terbaca langsung (exec
  terhalang, lihat blocker).

## Perbandingan nyata (parameter dossier vs kode demo)

| Aspek | Sumber (temuan live) | Demo | Nilai |
|---|---|---|---|
| Komposisi | HTML 1920×1080, 10 dtk, clip `data-start/duration/track-index` | Persis, diskalakan responsif | Cocok |
| Bulan | y 330→0, 2,6 dtk, `power3.out`, mulai 0,2 | Persis di GSAP | Cocok |
| Judul | y 420→0 + opacity, 2,4 dtk, `power4.out`, mulai 1,1, track bawah bulan | Persis; z-index judul 2 < horizon 4 < bulan 3* | Cocok gerak (*bulan z3 di atas judul, horizon z4 teratas — judul terbit dari balik horizon sesuai maksud) |
| Fade judul / end-card | 0,5 mulai 6,8 / masuk 0,7 mulai 7,5, easing tidak tercatat | `power1.inOut` / `power2.out` karangan demo | Deviasi kecil, belum dilabeli di demo |
| Teks/gambar contoh | Teks persis tidak ada di temuan | "Bulan Terbit", bulan/horizon/bintang/meta overlay buatan demo | Rekonstruksi, sudah dilabeli |
| Perintah setup | Persis dari kursus | Sama persis | Cocok |
| GSAP | — | Vendor lokal 3.14.2 (klaim dossier), fallback CDN **3.12.5** di kode | Inkonsistensi versi fallback |
| Screenshot demo | — | Frame awal: bulan rendah, judul belum muncul — konsisten timeline paused seek 0 | Cocok frame awal |

Klaim penulis yang tetap belum terverifikasi independen: model
"GPT-6.3 Astra", lisensi Apache 2.0 HyperFrames, ±450 blok registry.
Demo dan skill sudah melabelinya klaim penulis. Render MP4 HyperFrames
tidak dijalankan; demo komposisi HTML interaktifnya.

## Perbedaan ditemukan + perbaikan

1. Easing fade/end-card karangan tidak dilabeli. Usulan: catat di baris
   spec demo "easing fade/end-card pilihan demo".
2. Fallback CDN GSAP 3.12.5 vs vendor 3.14.2. Usulan: samakan versi
   fallback atau hapus fallback dan nyatakan vendor wajib.
Keduanya **belum diterapkan** (blocker di bawah).

## Blocker screenshot + perbaikan file

Hasil listing repo via exec memicu peringatan keamanan eksekusi sistem:
isi repo tidak boleh dijalankan/diedit tanpa persetujuan eksplisit.
Audit ini read-only: tidak ada screenshot sumber/hasil baru di
`docs/screenshots/audit-1-1/`, tidak ada frame berurutan baru, demo
tidak diubah. X juga tidak bisa di-fetch teks (kebijakan domain), jadi
perbandingan visual sumber-vs-demo viewport sama memang belum ada —
sesuai pengakuan dossier. Pembuka: persetujuan eksplisit menjalankan
headless screenshot demo + membuka kursus X di live browser hanya-baca
untuk frame sumber.

## Vonis

**deviasi-tercatat** — parameter gerak/timing/easing inti dan perintah
persis temuan live; teks/gambar contoh rekonstruksi, easing penutup
karangan, tanpa bukti screenshot sumber. Bukan terverifikasi-1-1.

## Standar visual tambahan Maringai (2026-12-15)

Contoh visual harus sangat keren dan layak pajang landing/katalog,
memakai skill UI/motion terpasang (motion-design-studio/d3motion-pro/
video-code-studio), tetap setia identitas sumber. Untuk slug ini
identitasnya komposisi bulan-terbit 1920×1080 kursus slash1s:
peningkatan wajib saat perbaikan diizinkan — screenshot/frame akhir
diambil pada momen judul sudah terbit dari balik horizon (bukan frame
awal kosong), kedalaman langit/bulan/horizon dipertajam tanpa mengubah
timing/easing/track terukur, kontrol scrub tetap terbaca. Frame
berurutan 0,2/1,1/3,5/7,5 dtk membuktikan gerak, bukan still saja.

## Status diterapkan — 2026-12-15 (persetujuan eksplisit Maringai)

Kedua usulan + standar visual diterapkan ke
`demos/gpt-astra-motion-studio-course/index.html` +
`research/gpt-astra-motion-studio-course.md`:

- Easing fade judul `power1.inOut` dan end-card `power2.out`
  dilabeli "pilihan demo" di baris spec dan catatan deviasi.
- Fallback CDN GSAP 3.12.5 dihapus; vendor lokal 3.14.2 dinyatakan
  wajib (header vendor terverifikasi `GSAP 3.14.2`).
- Frame awal = poster 3,5 dtk (judul sudah terbit dari balik
  horizon, bulan penuh); Ulang memutar dari 0; `?t=<detik>` untuk
  frame tertentu. Timing/easing/track terukur tidak diubah.
- Kedalaman visual: vignette langit + garis rim-light horizon emas;
  panggung dipadatkan agar kontrol scrub terbaca di 1200×800.
- Screenshot baru `demos/gpt-astra-motion-studio-course/screenshot.png`
  = `docs/screenshots/audit-1-1/gpt-astra-motion-studio-course-hasil.png`
  (poster 3,5 dtk) + frame berurutan
  `gpt-astra-motion-studio-course-f0.2/f1.1/f3.5/f7.5.png`
  (hash berbeda semua — bukti gerak, bukan still). Screenshot sumber
  X tetap belum ada (domain ditolak fetch teks; tidak dibypass).
  Fidelitas katalog tetap "1:1 dengan deviasi tercatat".
