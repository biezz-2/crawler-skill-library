---
name: uizze
description: Pustaka referensi UI nyata web+mobile untuk agen AI coding via MCP uizze.com/mcp (OAuth), CLI npx uizze, dan plugin Codex — tool get_design_context; harga tampil Rp129.000/bulan plus tingkat gratis terbatas.
---

# Uizze

## Kapan dipakai

Saat UI hasil agen terasa generik dan butuh selera visual berbasis bukti:
referensi layar aplikasi nyata yang diminta agen sebelum menulis UI.
[VERIFIED live 2026-12-15] uizze.com: tab Explore Mobile/Web, Connect,
Agent SDK, Pricing, Docs; MCP `uizze.com/mcp` OAuth, CLI `npx uizze`,
plugin Codex, tool `get_design_context`, kompatibel Claude Code, Cursor,
Copilot, ChatGPT, Gemini, DeepSeek. Harga tampil Rp129.000/bulan
(lokalisasi IDR — cek ulang) + tingkat gratis terbatas.

## Bahan

- MCP `https://uizze.com/mcp` (OAuth saat connect); token hanya di
  konfigurasi lokal/env agen, tidak di repo/URL/screenshot/log.
- CLI `npx uizze`; plugin Codex dari panel Connect.
- Tool `get_design_context` (panel live); docs juga menyebut
  `find_ui_references` (≤3 layar nyata + screenshot + teks/layout) dan
  `find_ui_materials` (font/ikon/animasi/Web Pack berlisensi + tanda
  terima) — nama tool bisa berubah, cek docs saat memakai.
- 5 skill gratis tanpa akun/MCP dari repo MIT github.com/uizze/uizze:
  `uizze-ui`, `ui-design`, `anti-ui-slop`, `image-to-ui`, `ui-radar`;
  instal `npx skills@latest add uizze/uizze`.
- Pack terpilih bisa menjadi `DESIGN.md` proyek; file lama tidak pernah
  diganti diam-diam.

## Workflow

Instalasi/akses: `npx uizze` atau connect MCP `https://uizze.com/mcp` (OAuth)

1. **Connect** — pasang CLI/plugin atau hubungkan MCP dengan OAuth.
2. **Inspect** — kenali komponen, gaya bersama, dan tugas utama pengguna
   di proyekmu sebelum keputusan visual.
3. **Reference** — jelajahi Explore Mobile/Web atau minta agen memanggil
   `get_design_context` untuk satu keputusan desain konkret; referensi
   adalah bukti, bukan templat salin piksel.
4. **Materials** — ambil hanya peran yang hilang (font/ikon/animasi),
   catat lisensi dan tanda terimanya.
5. **Build** — bangun spesifik produk; sistem yang ada, aksesibilitas,
   dan maksud pengguna tetap otoritatif.
6. **Review** — inspeksi render lokal desktop+mobile: kerusakan terlihat,
   regresi, state loading/kosong/error, privasi. Perbaiki, ulangi.

Contoh prompt resmi: “Use Uizze to find pricing page examples, then tell me
what ours is missing.”

## Output

UI spesifik produk dengan keputusan berreferensi; `DESIGN.md` dari Pack
terpilih bila proyek tanpa fondasi.

## QA/verifikasi

- Harga/batas gratis dicek ulang di uizze.com sebelum mengutip.
- Lisensi font/ikon/material tercatat beserta notice.
- State lengkap; render dicek dua ukuran layar; token tidak bocor.
- Tidak ada struktur generik berulang atau kontrol inert.

## Jebakan umum

- Referensi diperlakukan templat salin piksel.
- `DESIGN.md`/sistem ada tertimpa diam-diam.
- Mengutip ukuran katalog pihak ketiga sebagai fakta.
- Melewatkan Review karena kode terlihat benar.

## Sumber + lisensi

- https://uizze.com/ · https://uizze.com/docs · https://github.com/uizze/uizze
  (browser live + docs/repo dibuka 2026-12-15)
- Dossier: research/uizze.md
- Repo MIT; playbook Apache-2.0 + notice (`LICENSING.md`); konten layanan
  mengikuti ketentuan Uizze.
- Tingkat verifikasi: 1:1 dengan deviasi tercatat.

## Checklist rilis

- [ ] Connect MCP/CLI terverifikasi; token aman.
- [ ] Keputusan desain berreferensi, bukan salinan.
- [ ] Lisensi material tercatat; state lengkap; dua ukuran layar.
