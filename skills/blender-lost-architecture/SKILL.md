---
name: blender-lost-architecture
description: Rekonstruksi arsitektur hilang/bersejarah di Blender dari referensi publik — kunci skala dari satu modul terukur (mis. bay 24 kaki Crystal Palace Paxton), model satu modul, array/mirror/linked duplicate, material kaca-besi, verifikasi overlay vs referensi. Kandidat galeri Astra @Dimillian (Crystal Palace); dossier research/blender-lost-architecture.md.
---

# Blender Lost Architecture

Bangunan yang sudah tidak ada tidak direkonstruksi dari ingatan model.
Ia direkonstruksi dari **satu modul yang terukur** lalu diulang —
persis cara Crystal Palace (Joseph Paxton, Hyde Park, 1851) dibangun:
kit besi cor + kaca, bukan ukiran batu.

## Kapan dipakai

Bangunan hilang/berubah: aula pameran, stasiun lama, rumah kaca,
paviliun, fasad yang tinggal foto/denah. Cocok bila bangunannya
modular/simetris. Kurang cocok untuk bangunan organik tanpa denah —
di sana hasilkan studi massa, jangan klaim rekonstruksi.

## Input yang dibutuhkan

- Referensi publik berlisensi jelas: denah, potongan, foto/ukiran
  domain publik, dimensi tertulis. Catat sumber + tanggal akses.
- Satu dimensi jangkar yang dipercaya (modul bay, lebar total, tinggi).
- Blender (Eevee untuk iterasi, Cycles untuk final kaca).

## Alur kerja

1. **Audit referensi.** Pisahkan fakta terukur, perkiraan, dan yang
   tidak diketahui, dan pisahkan versi bangunan (Crystal Palace
   Hyde Park 1851 vs Sydenham 1854 — transept 108 vs 168 kaki).
   Dimensi antar-sumber yang bertentangan dicatat apa adanya
   (lebar 408 kaki Britannica vs 456 kaki Wikipedia) — jangan
   dirata-rata diam-diam.
2. **Kunci skala.** Satuan meter; gambar referensi jadi reference
   image tampak depan/samping, diskalakan ke dimensi jangkar.
3. **Model satu modul.** Crystal Palace: kolom besi cor + girder +
   sash bar + panel kaca 25×120 cm dalam bay 24 kaki (7,3 m).
   Modul berasal dari batas pabrik: pane terbesar Chance Brothers
   menentukan segitiga atap ridge-and-furrow 8 kaki, tiga unit = bay.
4. **Ulangi dengan modifier.** Array 77× memanjang, Mirror untuk
   transept/simetri, linked duplicate (Alt+D) agar revisi satu modul
   menyebar ke semua. Tier bertingkat = array dengan offset tinggi.
5. **Elemen khas sekali saja.** Transept melengkung dari kurva +
   array rusuk; pohon elm di dalamnya sebagai penanda skala manusia
   dan alasan historis lengkungnya ada.
6. **Material & cahaya.** Kaca transmisi/alpha rendah, besi
   roughness tinggi, matahari rendah agar panel terbaca. Interior
   cukup massa + siluet; jangan detail yang tidak ada referensinya.
   Render Cycles frame 4K mahal (kasus @Dimillian dilaporkan
   10+ jam) — kunci kamera/material di preview dulu.
7. **Animasi manusia dari referensi gerak nyata.** Konduktor/crowd
   tanpa referensi video terlihat kaku; kasus ini dilaporkan
   diperbaiki penulis dengan referensi video manusia. Ambil
   timing/pose dari referensi, jangan karang gerak.
8. **Verifikasi overlay.** Render sudut yang sama dengan referensi,
   tumpuk transparan, cek siluet, ritme bay, tinggi transept.
   Belum dibandingkan = belum mirip, sebut begitu.

## Parameter acuan (Crystal Palace 1851)

- Hyde Park 1851: 1.848 kaki (563 m) × 408 kaki badan (Britannica;
  Wikipedia menulis 456 kaki/77×19 — sengketa, catat keduanya);
  transept 72 kaki lebar, tinggi 108 kaki (33 m); tier 24/44/64
  kaki; 16 rusuk setengah lingkaran transept dipasang terakhir.
  Angka 168 kaki (51 m) adalah transept Sydenham yang diperbesar
  (120 kaki lebar) — jangan pakai untuk Hyde Park.
- ±293.000 pane kaca; dibangun ±39 minggu; dibongkar, dibangun
  ulang di Sydenham 1852–54, terbakar 30 Nov 1936.
- Angka dari Britannica/Wikipedia (dossier); sebagian dimensi
  berbeda antar-sumber dan dicatat.

## Output

- File .blend modular (modifier hidup, bukan mesh dilebur).
- Render per tahap: referensi → wireframe → panel → render.
- Catatan sumber + daftar yang tidak diketahui.

## QA / verifikasi

- Overlay render vs referensi pada sudut sama.
- Hitungan bay/modul cocok dimensi jangkar.
- Tidak ada detail karangan disajikan sebagai fakta sejarah.
- Lisensi tiap referensi/tekstur tercatat.

## Jebakan umum

- Model 563 m sekaligus tanpa modul: revisi mustahil, ritme bay kacau.
- Mengarang ornamen yang tidak ada di referensi.
- Klaim "1:1" dari satu render mirip tanpa overlay.
- Menyalin scene/render penulis lain; bangun dari referensi publik.

## Lisensi & atribusi

Kandidat: @Dimillian (Thomas Ricouard), post X 2026-12-11
(status/2131468152685121921), video 60 dtk 3840×1608 Blender;
prompt verbatim dan .blend tidak publik, workflow kreator hanya
dari ringkasan sekunder — scene-nya tidak disalin. Fakta bangunan
dari sumber publik di dossier. Fidelitas entri: partial terhalang
(video sumber tidak ditonton/dibandingkan frame-nya).
