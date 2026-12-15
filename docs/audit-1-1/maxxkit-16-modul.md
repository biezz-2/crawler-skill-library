# Audit 1:1 — maxxkit-16-modul

Tanggal audit: 2026-12-15. Vonis usulan: **partial-terhalang**.

## Bukti sumber dibuka

- `https://maxxkit.maxxkit.workers.dev/` dibuka ulang via fetch teks
  2026-12-15 08:56 UTC (15:56 WIB) [VERIFIED]: judul "MAXXMALIST Free
  Files", satu kalimat tawaran file gratis, instruksi Share → Copy link.
  Tidak ada daftar 16 modul, harga, FAQ, atau form kontak di teks publik.
- Dibaca: `research/maxxkit-16-modul.md`, `demos/maxxkit-16-modul/index.html`
  + `screenshot.png` yang sudah ada, `skills/maxxkit-16-modul/SKILL.md`.
  Entri `data/catalog.json` slug ini tidak terbaca langsung (berkas 4.540
  baris; pencarian di dalamnya butuh exec yang terhalang, lihat blocker).
- Gerbang tidak dimasuki, tidak follow, tidak daftar/beli. Isi 16 modul
  tetap tidak diketahui; dossier mencatat cek live 2026-12-15 02:32–02:38
  WIB: tautan postingan terpin ditolak gerbang.

## Perbandingan nyata (teks sumber vs demo)

| Aspek | Sumber | Demo | Nilai |
|---|---|---|---|
| Judul/tawaran | "MAXXMALIST Free Files" + tawaran 1 kalimat | Sama, diterjemahkan + label rekreasi | Cocok isi |
| Instruksi gerbang | Share → Copy link, tempel tautan pos asal | Sama, validasi lokal, hasil ditolak/belum terbuka | Cocok perilaku tercatat |
| Daftar modul | Tidak tampil sebelum gerbang | 16 sel terkunci tanpa judul | Jujur, tapi tambahan visual bukan dari sumber |
| Layout viewport pertama | Satu halaman gerbang sederhana (judul, tawaran, instruksi, kolom) | Screenshot demo: judul + 16 sel memenuhi viewport; kolom gerbang di bawah fold | **Berbeda struktur** |
| Warna/font/spacing/easing | Tidak terukur (fetch teks saja, CSS tidak terbaca) | Hitam `#0b0b0d`, aksen `#d8ff3e`, Arial Narrow, grid 44px, hover -3px/0,2s | Rekonstruksi, bukan pengukuran |
| Stack NB3/HappyWan/Grok Bot | Tidak ada di halaman gerbang | Panel [LIKELY] dari artikel cermin pihak ketiga | Di luar sumber gerbang, sudah dilabeli |

## Perbedaan ditemukan + perbaikan

1. Gerbang (inti halaman sumber) kalah prioritas dari grid 16 sel buatan
   demo; di viewport pertama demo tidak ada kolom tempel tautan.
   Perbaikan yang diusulkan: naikkan panel gerbang tepat di bawah lede,
   grid 16 sel di bawahnya. **Belum diterapkan** (blocker di bawah).
2. Palet/tipografi demo tidak punya dasar ukur dari sumber; dossier sudah
   mengakuinya. Tidak ada perbaikan sah tanpa screenshot/CSS sumber.

## Blocker screenshot + perbaikan file

Hasil listing repo via exec memicu peringatan keamanan eksekusi sistem:
isi repo tidak boleh dijalankan/diedit/dibuka di editor tanpa persetujuan
eksplisit pengguna. Karena itu audit ini read-only: tidak ada
`docs/screenshots/audit-1-1/maxxkit-16-modul-sumber.png` /
`-hasil.png` baru, dan demo/skill/dossier tidak diubah. Perbandingan di
atas memakai teks sumber yang dibuka hari ini + `screenshot.png` demo
yang sudah ada. Pembuka: persetujuan eksplisit Maringai untuk menjalankan
headless screenshot + mengedit demo slug ini, plus tautan postingan
spesifik @maxxmalist untuk isi modul.

## Deviasi tersisa + sebab

- Judul/isi 16 modul, format file, langkah follow, lisensi: di balik
  gerbang tautan pos; tautan terpin ditolak. Mengarangnya = slop.
- Visual sumber tidak terukur: akses sah hanya fetch teks.
- Stack publik [LIKELY] belum terbukti sama dengan isi modul.

## Vonis

**partial-terhalang** — struktur gerbang dan kejujuran status cocok,
tetapi isi 16 modul dan visual sumber tidak terjangkau. Bukan 1:1.

## Standar visual tambahan Maringai (2026-12-15)

Contoh visual harus sangat keren dan layak pajang landing/katalog,
memakai skill UI/motion terpasang, tetap setia identitas sumber.
Untuk slug ini identitasnya gerbang file gratis MAXXMALIST, bukan
landing generik: peningkatan yang wajib saat perbaikan diizinkan —
gerbang tempel-tautan jadi pahlawan viewport pertama (tipografi
kondensasi besar, kolom + tombol kontras tinggi, status ditolak
teranimasi halus), 16 sel terkunci jadi latar ritmis di bawahnya
dengan kedalaman grid halus dan hover terukur, tanpa mengarang judul
modul dan tanpa mengaku palet hasil ukur sumber. Screenshot akhir
harus menangkap gerbang + judul dalam satu frame.
