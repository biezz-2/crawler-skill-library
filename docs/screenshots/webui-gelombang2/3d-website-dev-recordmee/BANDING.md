# Banding sumber vs demo — 3d-website-dev-recordmee (gelombang 2, 2026-12-16)

## Screenshot sumber 1440x900: TERHALANG (jujur)

- `https://design.recordmee.com/` via alat baca teks 2026-12-16: **HTTP 402**
  (upstream menolak). `https://recordmee.com/`: salinan crawler 2026-12-15
  18:46 UTC menampilkan **404 "This page could not be found"** dengan judul
  "Recordmee - Design Inspiration & Resources".
- Subagent ini tidak punya browser live, jadi screenshot sumber 1440x900
  tidak bisa diambil tanpa menembus jalur lain. **Perlu cek ulang browser
  live Maringai** untuk memastikan apakah situs berubah/mati sejak observasi
  2026-12-15 02:32–02:39 WIB.
- Acuan permukaan publik = observasi browser live dossier
  `research/3d-website-dev-recordmee.md` (2026-12-15), bukan tebakan.

## Tabel banding (teramati live 2026-12-15 vs demo gelombang 2)

| Aspek | Sumber teramati | Demo | Status |
|---|---|---|---|
| Redirect | design + 3d.site → recordmee.com sama | Label entri asal + catatan redirect di hero | Cocok (deviasi label jujur) |
| Hero | "Copy 3D website prompts. Build yours in one click." | Persis, aksen biru | Cocok |
| Works with | Claude, Codex, Cursor, Windsurf, Lovable, Gemini CLI, Replit, v0, Bolt, MCP | Persis 10 pil | Cocok |
| Harga | $49, "60% off", countdown; klik → dialog masuk | Sama + klik harga membuka dialog masuk demo; label klaim | Cocok mekanik, angka klaim |
| Galeri | Ratusan kartu video "Get prompt", infinite scroll, kategori pil, /sections/3d | 12 kartu canvas prosedural per tema + infinite scroll dibatasi 24 varian, pil kategori berfungsi | Mekanik cocok, isi deviasi (anti curi aset) |
| Kartu | Video, sudut ±16px, overlay gradasi kaki | Canvas animasi thumbnail situs (chrome UI mini + objek tema), sudut 16px, overlay gradasi, tombol Get prompt | Cocok pola, visual prosedural |
| Modal | "3D Character Studio": video, Next.js/Tailwind/HTML, lisensi komersial/resale (klaim) | Modal blur, canvas animasi, tag stack persis, kotak prompt contoh orisinal + salin, teks lisensi berlabel klaim | Cocok struktur |
| FAQ | Akordeon; refund 34 hari (klaim) | Akordeon 5 butir, semua angka berlabel klaim | Cocok |
| Token | Gelap nyaris hitam, aksen biru, sans tebal rapat; hex/font tak terukur | #08080b / #4d8dff, Inter/system, letter-spacing negatif | Deviasi token tercatat |

## Screenshot demo

- `demo-1440x900.png` — fold pertama: hero + pil + baris kartu pertama.
- `demo-galeri-1440x2300.png` — galeri masonry penuh (infinite scroll terpicu: 18 kartu).
- `demo-modal-1440x900.png` — modal "3D Character Studio".
- `demo-mobile-390x844.png` — mobile, tanpa overflow horizontal.

Cacat yang ditemukan & diperbaiki saat QA visual: bar headline chrome
thumbnail semula menimpa judul kartu di overlay → dipindah ke kiri-atas
thumbnail; judul varian infinite-scroll membungkus dua baris → dipendekkan
"· v2". Urutan masonry CSS columns mengisi per kolom (bukan per baris) —
dicatat sebagai deviasi mekanik kecil.
