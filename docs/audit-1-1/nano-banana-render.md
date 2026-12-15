# Audit 1:1 — nano-banana-render

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (parameter
model/resolusi/kredit/workflow persis README; visual + antrean simulasi
prosedural lokal, bukan render cloud/Blender asli).

## Bukti
- Sumber sah dibuka ulang: https://github.com/Kovname/nano-banana-render
  (fetch teks resmi), commit `6dc21df17299c7407ba9d871b0ca34bff0996c27`,
  Nanode v2.9.5, GPL-3.0, Blender 4.5–5.2. Tidak daftar/beli; klaim
  cloud tidak diuji akun.
- Dossier/demo/skill dibaca: `research/nano-banana-render.md`,
  `demos/nano-banana-render/index.html`,
  `skills/nano-banana-render/SKILL.md`, entri katalog.
- Screenshot: [sumber](../screenshots/audit-1-1/nano-banana-render-sumber.png) ·
  [hasil](../screenshots/audit-1-1/nano-banana-render-hasil.png)
  (1280×900, `?final=1` keadaan selesai) ·
  [hasil Eevee](../screenshots/audit-1-1/nano-banana-render-hasil-eevee.png) ·
  [sebelum](../screenshots/audit-1-1/nano-banana-render-hasil-sebelum.png) ·
  [mobile](../screenshots/audit-1-1/nano-banana-render-hasil-mobile.png).
  Screenshot situs live gagal (`ERR_TUNNEL_CONNECTION_FAILED`); berkas
  sumber kartu bukti berlabel jujur.
  `demos/nano-banana-render/screenshot.png` diperbarui 1200×800.
- Persis sumber [VERIFIED]: Nano Banana 3 1K/2K/4K/8K = 10/15/60/120
  kredit, 2.1 & 2 = 10/15/60, 2 Lite 1K = 5, Pro = 30/45/60, legacy
  1K = 10; Omni 1.2 Flash 720p 4/6/8/10 dtk; 100 kredit starter/BYOK;
  reveal atas-ke-bawah 60 FPS; OCIO AgX/Filmic.

## Perbedaan ditemukan
1. Tabel model demo **kehilangan Nano Banana 2 dan Nano Banana
   (legacy)** dari tabel README.
2. Bug Background: memilih Auto/Opaque sama-sama menyalakan dua tombol
   (state `auto` dilipat ke `opaque`, highlight ganda); HUD tidak bisa
   membedakan Auto vs Opaque.
3. Ganti pass setelah job selesai: hasil final tetap menutupi pass
   panduan — pass Depth/Blockout tidak bisa dilihat lagi.
4. Antrean job berjalan paralel dan berebut animasi reveal (job kedua
   menimpa reveal job pertama); status "mengantre" tidak ada.
5. Visual adegan datar/slop: gunung segitiga, matahari lingkaran polos,
   botol persegi; kapsul hanya muncul di hasil final (geometri
   "muncul", melanggar prinsip kamera/geometri terkunci showcase Eevee);
   prompt terpotong "label kosc…"; label stat "100 kredit starter akun
   baru" wrap dua baris; klaim 0 GB di H1 tanpa penanda klaim.

## Perbaikan (slug ini saja)
- Demo: tabel model lengkap 6 baris persis README; state Auto/Opaque/
  RGBA terpisah + HUD jujur; ganti pass menampilkan pass panduan lagi;
  antrean **serial** (job berikutnya "mengantre", reveal per job,
  reduced-motion melewati gelombang); adegan prosedural ditulis ulang —
  botol kaca amber berbahu melengkung + tutup logam + label, podium
  silinder, lengkung studio, bukit bezier, glow matahari, kapsul
  terkunci di **semua** pass (Eevee/Depth/Blockout/final), tanda sudut
  kamera terkunci, grid blockout; prompt dipendekkan agar utuh; H1
  `0 GB VRAM lokal*`; escape prompt antrean dilengkapi; param QA
  `?final=1`.
- Dossier: catatan audit. `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Tidak ada Blender/cloud/model AI sungguhan: adegan + reveal prosedural,
  kredit/antrean simulasi; workflow video Omni, AI Editor, Texturing
  dijelaskan, tidak direkreasi interaktif.
- Klaim penulis (0 GB VRAM, 8K 8192px, alpha end-to-end, refund,
  ".blend tidak diunggah") belum terverifikasi akun/Blender nyata.
- Screenshot sumber live belum ada (tunnel headless gagal).

## Vonis
**1:1 dengan deviasi tercatat.** Verifikasi: JS `node --check` OK,
validator 0 error, 22 unit test lolos, screenshot desktop (final+Eevee)
+ mobile dilihat manual. Blocker naik kelas: screenshot sumber live dan
uji satu job kecil berbayar/BYOK atas persetujuan Maringai.
