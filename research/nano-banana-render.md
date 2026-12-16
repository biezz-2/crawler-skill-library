# Dossier: nano-banana-render

Penulis sumber: Kovname (Nanode, Vladyslav Kutsyi menurut situs nanode.tech).
Sumber: https://github.com/Kovname/nano-banana-render
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/Kovname/nano-banana-render | 2026-12-15 | README terbaca penuh: Nanode AI Render Engine v2.9.5, commit `6dc21df17299c7407ba9d871b0ca34bff0996c27`, 46 commit, dibuat 2025-10-03, lisensi GPL-3.0, Blender 4.5–5.2. Root: `docs/ nano_banana_render/ LICENSE README.md`. |
| Clone `git clone --depth 1` ke `/tmp/wave2` dan `/tmp/wave2b` | 2026-12-15 | Tidak selesai dalam 90 detik per percobaan (unduhan lambat); kode add-on tidak dibaca baris demi baris. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #8 dari 16: render Blender s.d. 8K tanpa VRAM lokal (klaim penulis pos). |

## Bahan persis penulis

Add-on Blender yang berjalan sebagai render engine + panel editor native: mengubah blockout,
pass Mist/depth, render Eevee, masker cahaya lukis tangan, dan guide animasi menjadi gambar/
video AI; hasil tinggal di scene, Render History, Image Editor, dan Video Sequencer.

Inti v2.9.x:
- Nano Banana 3 (`gemini-nano-banana-3`) default di Render Engine, AI Editor, AI Texturing.
- Alpha transparan native RGBA PNG (Background Transparent atau `Film > Transparent`),
  alpha terjaga di viewport capture, F12 Render Result, packed image, Render History.
- Resolusi 1K/2K/4K/8K (8192px) mengikuti aspek kamera Blender; Direct Upscale 2K/4K/8K
  sekali klik (task UPSCALE NB3); Remove Background sekali klik.
- Video Gemini Omni 1.2 Flash (`gemini-omni-1.2-flash`): 720p, 4/6/8/10 detik, 16:9 & 9:16,
  audio tersinkron; Omni Engine, AI Video Director, AI Video Editor.
- v2.9.5: efek reveal GPU real-time 60 FPS (shader aurora, gelombang atas-ke-bawah, bisa
  dimatikan), Render Result OCIO 1:1 AgX/Filmic, jendela render auto-maximized zero-jump,
  dukungan Extension Blender 5.2 (`blender_manifest.toml`).

Workflow: Nano Banana Render Engine (Depth/Mist atau Eevee, style reference tanpa menyalin
subjek/komposisi, Render History); Nanode AI Editor (inpaint masker, Smart Points, cutout,
upscale, background Auto/Opaque/Transparent); Omni Engine (capture animasi Eevee/Workbench →
video kamera terkunci → Sequencer); Nanode Video & AI Video Editor (teks/gambar/s.d. 3 ref,
edit strip, lanjut dari playhead, antrean job + refund); AI Texturing (tekstur PBR/stylized
dari kamera ortografik multi-sudut).

## Parameter terukur

Model gambar + kredit Nanode persis tabel README:
Nano Banana 3 1K/2K/4K/8K = 10/15/60/120 kredit; 2.1 = 10/15/60; 2 Lite 1K = 5;
Nano Banana 2 = 10/15/60; Pro = 30/45/60; Nano Banana (legacy) 1K = 10.
Akun baru 100 kredit starter setelah login Google; BYOK kunci Gemini pribadi melewati kredit
Nanode; biaya persis ditampilkan sebelum job; kredit direservasi atomik dan refund otomatis
bila API/safety gagal (semua klaim README). Blender 4.5–5.2, Windows/macOS/Linux.

## Lisensi

Add-on open-source GPL-3.0 (berkas LICENSE + badge README). Layanan Nanode dan model Google
adalah layanan terpisah berbayar/berkuota; GPL atas add-on tidak membuat render cloud gratis.
Demo tidak menyalin kode add-on; panel dan adegan ditulis prosedural sendiri.

## Tidak terverifikasi (klaim penulis)

- "0 GB VRAM lokal", 8K 8192px, alpha terjaga end-to-end, reveal <0,12 ms/frame, OCIO 1:1,
  reservasi/refund kredit, ".blend tidak diunggah": klaim README/situs, tidak diuji dengan
  akun atau Blender sungguhan dalam riset ini (tanpa daftar/bayar sesuai protokol).
- Harga paket kredit berubah; README mengarahkan ke nanode.tech/pricing.
- Ketersediaan model preview dikendalikan Google dan bisa berubah wilayah/waktu.

## Deviasi dari 1:1 + alasan

- Demo simulasi lokal: adegan botol prosedural canvas, pass Eevee/Depth/Blockout, pilihan
  resolusi+biaya kredit persis tabel, background RGBA checker, BYOK, antrean job, reveal
  gelombang atas-ke-bawah. Tidak ada Blender, cloud, atau model AI sungguhan.
- Workflow video Omni, AI Editor, dan Texturing dijelaskan, tidak direkreasi interaktif.
- Alasan: protokol melarang daftar/bayar; satu berkas offline; jujur bahwa hasil demo bukan
  render AI.

## Status fidelitas

**1:1 dengan deviasi tercatat** — parameter model/resolusi/kredit/workflow mengikuti README
yang dibuka; visual dan antrean adalah simulasi prosedural, bukan keluaran Nanode/Blender.

## Audit 1:1 2026-12-15

Repo dibuka ulang (fetch teks resmi): commit `6dc21df…`, v2.9.5, GPL-3.0, tabel kredit/model, Omni 720p, 100 kredit starter/BYOK [VERIFIED]; tidak daftar/beli. Demo diperbaiki: tabel model dilengkapi Nano Banana 2 + legacy, bug Background Auto/Opaque (highlight ganda) diperbaiki, ganti pass menampilkan pass panduan lagi, antrean job serial (sebelumnya paralel berebut reveal), adegan prosedural ditulis ulang (botol kaca amber, podium silinder, kapsul terkunci di semua pass, tanda kamera), prompt tidak lagi terpotong, reduced-motion untuk reveal. Detail: `docs/audit-1-1/nano-banana-render.md`.

## Bangun ulang demo 2026-12-16 (gelombang motion-3d)

Sumber dibuka ulang via pencarian web 2026-12-16: repo Kovname/nano-banana-render
dan nanode.tech mengonfirmasi v2.9.5, Blender 4.5–5.2, tabel kredit 6 model
(NB3 10/15/60/120, 2.1 & 2 10/15/60, 2 Lite 5, Pro 30/45/60, legacy 10),
100 kredit starter/BYOK, RGBA native, Omni 1.2 Flash 720p [VERIFIED via
cuplikan pencarian; fetch halaman GitHub langsung gagal di sesi ini, tidak
diulang]. Tidak daftar/beli; klaim cloud tetap belum diuji akun.

Nilai demo lama (jujur): ilustrasi canvas 2D datar — matahari lingkaran polos,
kapsul melayang tanpa alasan komposisi, gradien sunset generik, botol datar.
Bukan UI Blender sama sekali; tidak ada pemilih model, AI Editor, Omni/
Sequencer, Render History, atau Outliner. Parameter kreditnya benar, tapi
visualnya AI slop dan alur sumbernya tidak terasa.

Demo dibangun ulang (`demos/nano-banana-render/index.html` + `vendor/`
three.js 0.160.0 MIT dari vendor repo, `example.mp4`):
- Jendela Blender tiruan: menubar + workspace tabs, toolbar, viewport dengan
  shading spheres, Outliner (mata = render visibility), panel properti
  Nanode, Video Sequencer dengan strip guide/Omni/audio + playhead.
- Scene 3D prosedural sungguhan (botol lathe kaca amber + label melengkung,
  podium travertine bertekstur prosedural, lengkung studio, cyclorama):
  SATU geometri + kamera terkunci untuk pass Blockout (abu-abu + grid +
  wireframe), Depth/Mist (shader kedalaman), Eevee Draft (material datar),
  dan hasil final (material/cahaya kaya) — prinsip inti sumber.
- Panel persis parameter README: 6 model, tier resolusi yang tidak tersedia
  dinonaktifkan, Background Auto/Opaque/Transparent + saklar Film >
  Transparent yang dibaca mode Auto, BYOK, biaya persis sebelum job, antrean
  serial, reveal gelombang aurora atas-ke-bawah, Render History thumbnail
  yang bisa dipulihkan, Direct Upscale, Remove Background (cutout RGBA di
  atas checker), Smart Points, inpaint masker, Omni durasi/aspek ke strip
  Sequencer, AI Texturing podium. Kata prompt malam/teal/merah muda mengubah
  palet hasil simulasi secara deterministik.
- Verifikasi: screenshot headless keadaan Eevee/Depth/Blockout/reveal/final/
  RGBA/Omni + mobile 390px (overflow nol) dilihat manual; `example.mp4`
  direkam dari timeline deterministik `__seek` (Eevee → job → reveal →
  final → RGBA → strip Omni).

Deviasi tersisa (tetap): tidak ada Blender/cloud/model AI sungguhan — "hasil
final" adalah material/cahaya kaya pada geometri yang sama, bukan keluaran
Nano Banana; kredit/antrean simulasi; biaya video Omni tidak dicatat README
sehingga simulasi 0 kredit dan dilabeli begitu; tekstur/inpaint/smart point
adalah interaksi panel, bukan pipeline asli. Klaim penulis (0 GB VRAM, 8K,
alpha end-to-end, refund, ".blend tidak diunggah") belum terverifikasi.

Status usulan: **1:1 dengan deviasi tercatat** (tidak naik ke terverifikasi
penuh — tidak ada perbandingan dengan Blender + akun Nanode sungguhan).
`data/catalog.json` tidak diedit; field `example_video` diserahkan ke
penggabung untuk diisi `demos/nano-banana-render/example.mp4`.
