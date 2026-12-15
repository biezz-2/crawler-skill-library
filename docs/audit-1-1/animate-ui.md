# Audit 1:1 — animate-ui

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (parameter
spring/durasi/easing/ukuran Tabs & Switch persis docs resmi; implementasi
**clean-room** karena lisensi khusus melarang redistribusi komponennya).

## Bukti
- Sumber sah dibuka ulang: https://animate-ui.com/ ,
  https://animate-ui.com/docs/primitives/base-ui/tabs ,
  https://animate-ui.com/docs/primitives/react-aria/switch ,
  https://github.com/imskyleen/animate-ui (fetch teks resmi). Tidak
  beli/daftar. **Source primitif mereka tidak disalin** — hanya parameter
  terdokumentasi + atribusi.
- Dossier/demo/skill dibaca: `research/animate-ui.md`,
  `demos/animate-ui/index.html` (+ vendor React MIT),
  `skills/animate-ui/SKILL.md`, entri katalog.
- Screenshot: [sumber](../screenshots/audit-1-1/animate-ui-sumber.png) ·
  [hasil](../screenshots/audit-1-1/animate-ui-hasil.png) (1280×900) ·
  [sebelum](../screenshots/audit-1-1/animate-ui-hasil-sebelum.png) ·
  [mobile](../screenshots/audit-1-1/animate-ui-hasil-mobile.png)
  (390×844, tabs tetap satu baris). Screenshot situs live gagal
  (`ERR_TUNNEL_CONNECTION_FAILED`); berkas sumber kartu bukti berlabel
  jujur. `demos/animate-ui/screenshot.png` diperbarui 1200×800.
- Persis sumber [VERIFIED]: tagline "Swap the import, keep your
  components, your styles and your API"; Tabs indikator spring 300/30,
  warna 200ms, panel keluar 150ms blur 5px geser 12px / masuk 300ms /
  tinggi 450ms, kotak panel tetap di layar; Switch spring 300/25,
  ditekan 16px→19px, track 32×18.4px thumb 16px; lisensi MIT + Commons
  Clause.

## Perbedaan ditemukan
1. **Blok install rusak visual**: `<code>` tanpa `white-space:pre-wrap`
   membuat 4 perintah menyatu jadi paragraf
   (`…motion npx shadcn@latest add tabs switch npx…`).
2. Isi panel demo menyelipkan penjelasan gerak ke contoh docs dan
   mengubah teks Laporan; deskripsi Card docs (Overview/Analytics/
   Settings) hilang.
3. Panel demo memudar **seluruh kotak** termasuk border; docs: kotak
   tetap di layar, hanya isi yang fade-blur-geser.
4. Keyboard demo: panah langsung memilih (gaya Radix). Docs Base UI:
   panah/Home/End **pindah fokus**, Enter/Space memilih.
5. Stretch Switch di sisi kanan: lebar 19px memanjang ke kanan melewati
   track (14+19=33 > 32px); docs meregang **ke tengah**, tepi luar diam.
   `isPressed` keyboard (Space/Enter) juga belum ada.
6. Homepage kini punya skill agen ("Ask for motion in plain words",
   `npx skills add imskyleen/animate-ui`) — belum ada di demo/skill.
7. Katalog (tidak boleh diedit di tugas ini): deskripsi masih
   "Lisensi belum terverifikasi via GitHub API" padahal MIT + Commons
   Clause terverifikasi. **Perlu diperbaiki pemilik katalog.**

## Perbaikan (slug ini saja, clean-room)
- Demo: `pre-wrap` blok kode; isi panel kembali contoh docs
  diterjemahkan (angka persis: 12 proyek, 3 tugas, +25%, 3.240, 41%,
  2m 14d, 5 laporan) dengan penjelasan gerak di teks atas tabs; animasi
  hanya isi panel (kotak/border tetap, tinggi tetap meluncur 450ms);
  keyboard Base UI; stretch menambatkan tepi luar + pressed keyboard;
  kartu skill agen + kutipan tagline homepage; mobile tabs fleksibel.
- Skill: bagian skill agen + koreksi keyboard. Dossier: catatan audit.
- `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Bukan Motion/Radix/Base UI/React Aria/Tailwind: spring integrator
  ditulis ulang (semi-implicit Euler massa 1) mereproduksi angka docs;
  React 18.3.1 vendor lokal. Hanya Tabs + Switch dari sekian primitif;
  `AnimateUIProvider tempo`, spring tinggi 660/52 saat konten berubah,
  dan varian `line` dicatat, tidak diimplementasikan. Baris Switch
  ketiga ("Notifikasi senyap") contoh tambahan demo, bukan docs.
  Teks antarmuka Bahasa Indonesia.
- Screenshot sumber live belum ada (tunnel headless gagal).

## Vonis
**1:1 dengan deviasi tercatat.** Verifikasi: JS `node --check` OK,
validator 0 error, 22 unit test lolos, screenshot desktop+mobile dilihat
manual. Blocker naik kelas: screenshot sumber live, perbaikan deskripsi
lisensi katalog.
