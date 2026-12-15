# Audit 1:1 — astra-gallery

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (struktur,
token, interaksi galeri persis parameter terukur; isi sampel 18/528, pratinjau
orisinal — bukan video penulis; identitas ini hanya demo referensi berlabel,
bukan identitas platform Maringai).

## Bukti yang diperiksa
- Dossier `research/astra-gallery.md`, skill, demo, entri katalog (baca saja).
- Sumber dibuka ulang 2026-12-15: gpt6-3-library.vercel.app — judul "Astra
  Gallery", hero "Built in Codex with GPT-6.3 Astra", terminal
  `codex --model gpt-6.3-astra` / "one prompt, one world" sama dengan dossier.
- Screenshot: `docs/screenshots/audit-1-1/astra-gallery-{sumber,hasil-awal,hasil,hasil-mobile}.png`
  (panel sumber = panel parameter; Chromium terhalang ERR_TUNNEL_CONNECTION_FAILED).

## Perbedaan ditemukan + perbaikan (hanya slug ini)
1. Terminal hero tertimpa mosaik miring: teks "one prompt, one world" terpotong
   tile (screenshot awal). Diperbaiki: terminal z-index di atas mosaik +
   bayangan, mosaik digeser turun; teks kini utuh terbaca.
2. Pratinjau tile generik sama semua (gelombang + bola) — terbaca slop dan
   tidak membedakan isi. Diperbaiki: motif canvas orisinal per subkategori —
   trek balap perspektif, bukit + kastil melayang, kolom istana kaca, plasma
   demoscene, goresan pena, equalizer musik, orbit logo launch — tetap bukan
   video/thumbnail penulis.
3. Token/interaksi yang sudah persis dipertahankan: header 60px blur, hero
   1fr/1.25fr radius 22, gradien lav→peri→blue, chip berhitungan total galeri,
   search debounce 150 ms + shortcut /, sort views/terbaru/likes, modal dua
   panel, copy prompt berprovenance, deep-link #v{id}, panah kiri/kanan.

## Deviasi tersisa
- Sampel 18 dari 528 item (metadata asli, 2 prompt pendek berkredit);
  hitungan chip total galeri penuh, dinyatakan di halaman.
- Judul kartu ditampilkan (aslinya hanya aria-label/modal) — perbaikan tercatat.
- Klaim model GPT-6.3 Astra dan views/likes tidak terverifikasi; lisensi
  konten belum terverifikasi, tidak ada video/avatar/logo yang disalin.

## Verifikasi
- Screenshot hasil/mobile dirender ulang; JS node --check lolos;
  validate.py OK 0 error, 22 tests OK. catalog.json tidak diubah, tidak commit.
