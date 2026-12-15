# Audit 1:1 — hist-kulkas-video

Tanggal audit: 2026-12-15. Vonis usulan: **deviasi-tercatat**.

## Bukti sumber dibuka

- Sumber asli histori dibaca langsung:
  `~/workspace/blender-3d-engineering-video/jobs/kulkas/PRODUCTION_RECORD.md`
  [VERIFIED]: final `kulkas_final.mp4` 36.612.530 byte, SHA-256
  `34ff6898…0255f`, 1080×1920@30, 2.108 frame, 70,267 dtk, AAC 160kbps,
  -15,58 LUFS; master bersih 33.502.154 byte; Kenney Furniture/Food Kit
  CC0; komponen siklus diagram berlabel buatan kode; narasi Gemini Kore
  175/175 kata; caption cards 1–2 kata, kata kunci kuning `#FFD23F`,
  NotoSans-ExtraBold, pusat 68% tinggi; render biezz-pc Blender 5.3.0
  Eevee 37m31d, QA diff 0 anomali.
- Frame sumber dilihat: `final/verify_frames/contact.png` (6 frame
  t=1/33,7/35/47,1/61/69) — dinding teal, kulkas putih Kenney, label
  teal, caption pill hitam 1–2 kata di ±68% tinggi, kata kunci kuning.
- Dibaca: `research/hist-kulkas-video.md`,
  `demos/hist-kulkas-video/index.html` (sebagian; berkas memuat still
  base64 besar) + `screenshot.png` yang sudah ada,
  `skills/hist-kulkas-video/SKILL.md`. Entri `data/catalog.json` slug
  ini tidak terbaca langsung (exec terhalang, lihat blocker). MP4 tidak
  diputar/diekstrak ulang; frame berurutan baru tidak dibuat.

## Perbandingan nyata (frame sumber vs demo)

| Aspek | Video sumber | Demo katalog | Nilai |
|---|---|---|---|
| Still/frame | Frame render asli | Still asli tertanam base64 di demo | Cocok bahan |
| Caption | Cards 1–2 kata, pill hitam, kuning `#FFD23F`, pusat 68% | Kotak hitam satu kalimat penuh, kuning `#facc15` | **Berbeda bentuk + hex** |
| Diagram siklus | Label di dalam scene teal (PIPA KAPILER, MENYERAP PANAS, KURIR PANAS) | Diagram SVG kertas/krim, warna komponen karangan demo | Rekonstruksi penjelas, bukan frame video |
| Judul | "Kulkasmu Tidak Membuat Dingin — Ia Cuma Memindahkan Panas" | H1 dipendekkan "Video Kulkas: Memindahkan Panas" | Berbeda teks |
| Angka produksi | 70,267 dtk, 2.108 frame, 37m31d, 175/175 kata | Sama di teks demo/skill/dossier | Cocok |
| Audio/gerak | Narasi Kore, tanpa musik/SFX, pelafalan belum didengar Maringai | Tidak ada audio/gerak video; tombol caption contoh | Di luar demo, batas jujur tercatat |

## Perbedaan ditemukan + perbaikan

1. Caption demo menyimpang dari gaya final (kalimat penuh, `#facc15`).
   Usulan: cards 1–2 kata, kata aktif `#FFD23F`, posisi meniru 68%.
2. Judul demo dipendekkan. Usulan: pakai judul penuh sumber.
Keduanya **belum diterapkan** (blocker di bawah).

## Blocker screenshot + perbaikan file

Hasil listing repo via exec memicu peringatan keamanan eksekusi sistem:
isi repo tidak boleh dijalankan/diedit/diekstrak tanpa persetujuan
eksplisit. Audit read-only: tidak ada
`docs/screenshots/audit-1-1/hist-kulkas-video-sumber.png` / `-hasil.png`
baru dan tidak ada ekstraksi frame MP4 baru; perbandingan memakai
contact sheet sumber yang sudah ada + screenshot demo yang sudah ada
(viewport tidak sama: frame vertikal 1080×1920 vs halaman demo).
Pembuka: persetujuan eksplisit menjalankan ekstraksi frame + headless
screenshot + mengedit demo slug ini.

## Deviasi tersisa + sebab

Video besar memang tidak disalin ke repo (keputusan tercatat); demo
halaman penjelas, bukan pemutar 1:1. Pelafalan "refrigeran"/"karet"
tetap menunggu telinga Maringai sebelum publikasi.

## Vonis

**deviasi-tercatat** — bahan frame dan angka persis sumber histori
milik Maringai, tetapi presentasi demo (caption, diagram, judul) bukan
1:1 dengan video. Bukan terverifikasi-1-1.

## Standar visual tambahan Maringai (2026-12-15)

Contoh visual harus sangat keren dan layak pajang landing/katalog,
tetap setia identitas sumber: frame vertikal teal/Kenney CC0 video
asli adalah pahlawannya, bukan diagram kertas generik. Peningkatan
wajib saat perbaikan diizinkan — frame asli besar format vertikal di
viewport pertama, caption cards 1–2 kata kuning `#FFD23F` meniru
final, diagram siklus jadi pendukung berlabel rapi, screenshot akhir
menangkap frame + caption pada momen kata kunci. Tanpa musik/SFX dan
batas pelafalan tetap dinyatakan jujur.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- Judul demo = judul penuh sumber "Kulkasmu Tidak Membuat Dingin — Ia
  Cuma Memindahkan Panas".
- Hero viewport pertama: frame asli vertikal S05 format 9:16 besar
  (dinding teal, label KONDENSOR, caption terbakar asli "ke
  kondensor" kata kunci kuning) — bukan diagram kertas generik.
- Caption demo diganti cards 1–2 kata, kata kunci `#FFD23F` (hex
  `#facc15` dibuang), posisi/gaya meniru pusat 68%; tahap caption
  awal "memindahkan PANAS", tombol memutar urutan kartu.
- Diagram siklus turun jadi pendukung berlabel "rekonstruksi
  penjelas, bukan frame video"; chip angka produksi persis sumber;
  batas tanpa musik/SFX + pelafalan tetap dinyatakan.
- Screenshot baru 1200x800: `demos/hist-kulkas-video/screenshot.png`
  = `docs/screenshots/audit-1-1/hist-kulkas-video-hasil.png` (dilihat:
  frame + caption kata kunci tertangkap). Fidelitas tetap **deviasi
  tercatat** (video tidak disalin, demo bukan pemutar 1:1);
  catalog.json tidak diubah.
