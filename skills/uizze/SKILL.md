---
name: uizze
description: Skill desain gratis plus MCP berbayar yang memberi agen koding referensi layar aplikasi nyata, material berlisensi, dan alur inspect-reference-build-review agar UI tidak generik.
---

# Uizze

## Kapan dipakai

Saat UI hasil agen terasa generik dan butuh selera visual berbasis bukti:
skill gratisnya mengatur cara agen memutuskan, MCP berbayarnya memasok layar
nyata dan material. Cakupan web + iOS, bukan Android/desktop.

## Bahan (terverifikasi 2026-12-15 dari uizze.com/docs + github.com/uizze/uizze)

- 5 skill gratis tanpa akun/MCP: `uizze-ui`, `ui-design` (layout sampai
  state), `anti-ui-slop` (arah untuk draf generik + cek hasil),
  `image-to-ui` (screenshot → 1:1 lalu render-bandingkan), `ui-radar`
  (layar/alur untuk satu pertanyaan desain).
- Instal: `npx skills@latest add uizze/uizze` (opsi `--skill`, `-a claude-code
  -a cursor -y`, `-g`). `ui-taste`/`ios-design` dari `https://uizze.sh`.
- MCP `https://uizze.com/mcp` berbayar; browsing referensi web gratis tanpa
  akun. Auth Bearer token dashboard atau MCP OAuth; token hanya di
  konfigurasi lokal/env, tidak di repo/URL/screenshot/log.
- `find_ui_references`: sampai 3 layar terekam nyata per halaman +
  screenshot + teks/layout; tanpa kecocokan persis, terdekat dilabeli apa adanya.
- `find_ui_materials`: font, ikon, animasi terikat event, Web Pack untuk
  peran hilang; cakupan lisensi terverifikasi + tanda terima bertanda tangan,
  dependensi eksternal ditandai eksternal.
- Pack: web UI baru tanpa fondasi boleh diusulkan sampai 3 Pack, tunggu
  pilihan; terpilih jadi `DESIGN.md`; file lama tidak diganti diam-diam.
- Harga/ukuran katalog: meta situs 9 USD; rincian paket + klaim 800.000+
  layar hanya dari pihak ketiga saat riset — verifikasi di uizze.com.

## Workflow (6 langkah resmi docs)

1. **Connect** — setup prompt dari dashboard atau OAuth browser.
2. **Inspect** — komponen target, gaya bersama, perilaku, layar tetangga;
   pertahankan yang baik; identifikasi tugas utama sebelum keputusan visual.
3. **Reference** — bukti untuk satu keputusan konkret; satu hasil kuat
   cukup; referensi adalah bukti, bukan templat; nyatakan yang diubahnya.
4. **Materials** — hanya peran hilang; jangan tambah aturan desain kedua.
5. **Build** — spesifik produk; kebutuhan produk, sistem ada, aksesibilitas,
   perilaku platform, maksud pengguna tetap otoritatif.
6. **Review** — inspeksi render lokal: kerusakan, regresi, privasi,
   aksesibilitas, komposisi penghalang tugas. Perbaiki, ulangi.

Contoh prompt resmi: "Use Uizze to find pricing page examples, then tell me
what ours is missing."

## Output

UI spesifik produk dengan keputusan berreferensi; `DESIGN.md` dari Pack
terpilih bila proyek tanpa fondasi.

## QA/verifikasi

- State loading/kosong/error/sukses lengkap; render dicek desktop+mobile.
- Lisensi font/ikon/material tercatat beserta notice.
- Tidak ada struktur generik berulang, konten palsu, kontrol inert.
- Token tidak bocor.

## Jebakan umum

- Referensi diperlakukan templat salin piksel.
- `DESIGN.md`/sistem ada tertimpa diam-diam.
- Mengutip harga/katalog pihak ketiga sebagai fakta.
- Melewatkan Review karena kode terlihat benar.

## Sumber + lisensi

- https://uizze.com/ · https://uizze.com/docs · https://github.com/uizze/uizze (dibuka 2026-12-15; landing JS terbaca sebagian)
- Dossier: `research/uizze.md`
- Repo: kode/teks Uizze MIT; playbook Apache-2.0 + notice (`LICENSING.md`);
  konten layanan mengikuti ketentuan Uizze.
- Teks ditulis ulang; nama skill/tool/langkah persis sumber.

## Checklist rilis

- [ ] Enam langkah + Review berbasis render.
- [ ] Lisensi material tercatat, state lengkap, dua ukuran layar.
- [ ] Token aman, DESIGN.md tidak tertimpa diam-diam.
