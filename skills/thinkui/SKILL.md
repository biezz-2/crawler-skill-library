---
name: thinkui
description: Server MCP hosted yang memberi agen koding bukti desain dari produk nyata — layar, alur, komponen HTML+CSS, ikon SVG beranimasi, dan material font/ikon — lengkap dengan sumber dan lisensi tiap hasil.
---

# ThinkUI

## Kapan dipakai

Saat keputusan UI butuh bukti dari produk nyata, bukan tebakan agen: bagaimana
paywall membingkai trial, toggle harga yang bekerja, loader yang benar-benar
beranimasi, typeface untuk alat data padat. Prinsip resminya: bukti untuk
memutuskan, bukan pustaka untuk disalin — ambil alasannya, bukan pikselnya.

## Bahan (terverifikasi 2026-12-15 dari thinkui.xyz + /docs + /examples)

- MCP hosted `https://thinkui.xyz/mcp` (streamable HTTP); tanpa SDK, build
  step, atau daemon di proyek.
- Auth: header `Authorization: Bearer <YOUR_KEY>` (kunci dari halaman akun,
  login Google/GitHub) atau OAuth 2.1 PKCE scope `mcp:read` untuk klien
  OAuth-only (ChatGPT/Claude web/OpenCode).
- Klien: Claude Code, Cursor, Claude Desktop, VS Code (kunci atas `servers`,
  bukan `mcpServers`), Windsurf, Zed, OpenCode, framework MCP apa pun.
- Lima tool utama + `corpus_stats`: `find_ui_references` (layar/alur +
  aplikasi asal + pola + alasan cocok; hasil lemah ditandai lemah),
  `get_ui_flow` (alur terekam berurutan), `find_ui_elements` (komponen
  HTML+CSS MIT, dua tahap: digest lalu `slug` + `include_source=true`),
  `find_animated_icons` (SVG SMIL mandiri, tanpa runtime),
  `find_ui_materials` (font/set ikon/design system per peran + status
  pemeliharaan), `corpus_stats` (isi korpus — kutip dari sini, jangan
  hard-code angka korpus).
- Korpus saat riset: 1.114 referensi (73 flow, 80 kategori), 119 material,
  1.698 ikon beranimasi (6 set, MIT), 3.802 elemen UI (MIT), 1.565 screenshot
  di 277 produk (428 permisif, 1.137 study-only). Cek ulang, angka berubah.
- Galeri Motion: 36 animasi UI (React atau satu file HTML), 6 gratis, sisanya Pro.
- Harga saat riset: 12 panggilan gratis total tanpa kartu (tidak reset,
  maks 5/menit) atau trial 3 hari; Monthly $7.99/bln unlimited; Pro
  $15.99/bln + kode 36 animasi; Lifetime $152. Cek ulang sebelum membeli.

## Workflow

1. Buat akun, ambil kunci, tempel satu blok konfigurasi ke klien MCP
   (VS Code kunci `servers`; OpenCode env `{env:NAME}`, Claude Code/VS Code
   `${VAR}` — sintaks salah tiba sebagai teks literal dan ditolak).
   Restart klien setelah menyimpan.
2. Tanya keputusannya, bukan kata kuncinya: korpus terindeks menurut yang
   didemonstrasikan layar.
3. Rutekan ke tool yang tepat; satu hasil presisi mengalahkan lima longgar.
4. Baca alasan kecocokan + label lisensi sebelum memakai apa pun.
   Penolakan adalah fitur: tanpa kecocokan, `find_ui_elements` kosong +
   daftar kategori — jangan paksa komponen yang tidak ada.
5. Rancang untuk produk sendiri dengan token proyek; MIT boleh dikirim,
   screenshot study-only hanya belajar.
6. Bandingkan render dengan referensi: hierarki, kepadatan, state.

## Output

Keputusan UI berdasar bukti produk nyata + jejak sumber/lisensi; komponen/
ikon MIT siap tempel bila itu yang diminta. Contoh: layar upgrade aplikasi
catatan yang tenang dibangun dari pola paywall trial hasil
`find_ui_references`, bukan meniru satu aplikasi.

## QA/verifikasi

- Lisensi tiap aset MIT/permisif dan sumber tercatat; study-only tidak terpublikasi.
- Hasil lemah (nearest match) tidak diperlakukan sebagai jawaban pasti.
- Kunci tidak masuk repo/screenshot/log; literal `<YOUR_KEY>` sudah diganti.
- 12 panggilan gratis dipakai untuk pertanyaan keputusan bernilai.

## Jebakan umum

- Menyalin layout referensi: masalah lisensi sekaligus desain buruk.
- Bertanya kata kunci tunggal lalu menyimpulkan korpus kosong.
- Mengutip angka korpus lama, bukan `corpus_stats`.
- Sintaks env var antar-klien tertukar.
- Snippet komponen membawa caption/varian demo — isolasi kontrolnya dulu.

## Sumber + lisensi

- https://thinkui.xyz/ · https://thinkui.xyz/docs · https://thinkui.xyz/examples (dibuka 2026-12-15)
- Dossier: `research/thinkui.md`
- Komponen/ikon/material MIT; screenshot campuran per hasil (428 permisif,
  sisanya study-only *do not ship*). Server komersial.
- Teks ditulis ulang bahasa Indonesia; nama tool/angka/harga persis sumber.

## Checklist rilis

- [ ] Lisensi tercatat, study-only tidak terkirim.
- [ ] Keputusan bisa ditunjuk buktinya.
- [ ] Kunci aman di konfigurasi lokal/env.
- [ ] Dibandingkan di desktop + mobile.

## Audit 1:1 2026-12-15

Lihat `docs/audit-1-1/thinkui.md` untuk bukti screenshot sumber vs hasil,
perbedaan yang diperbaiki, deviasi + sebab, dan vonis fidelitas terbaru.
