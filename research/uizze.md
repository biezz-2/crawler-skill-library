# Dossier: uizze

Status fidelitas: `1:1 dengan deviasi tercatat` — visual, tab Explore, panel
MCP/CLI, dan harga tampil dari browser live 2026-12-15; struktur kerja dari
docs + repo resmi yang dibuka sebelumnya hari yang sama.

## Sumber yang benar-benar dibuka

- [VERIFIED] Browser live Maringai 2026-12-15 02:32–02:39 WIB (hanya baca):
  uizze.com — pustaka referensi UI nyata web+mobile untuk agen AI coding via
  MCP/CLI/plugin; tab Explore Mobile/Web, Connect, Agent SDK, Pricing, Docs;
  harga tampil Rp129.000/bulan (lokalisasi IDR), tingkat gratis terbatas.
- [VERIFIED] https://uizze.com/ (alat teks): judul “UI taste for agents”,
  slogan “Show AI what good looks like”, perbandingan Without/With Uizze,
  meta “UI reference tools for AI coding agents with real screens, journeys,
  and licensed design materials”.
- [VERIFIED] https://uizze.com/docs: tool MCP, alur 01 Connect → 02 Inspect
  → Reference → 04 Materials → 05 Build → 06 Review.
- [VERIFIED] https://github.com/uizze/uizze: repo publik MIT, 5 skill gratis,
  perintah instal, koneksi MCP (detail di bawah).

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| MCP `uizze.com/mcp` dengan OAuth | Agen meminta konteks desain referensi | Live + docs [VERIFIED] |
| CLI `npx uizze` | Jalan masuk terminal | Live [VERIFIED] |
| Plugin Codex | Integrasi agen Codex | Live [VERIFIED] |
| Tool `get_design_context` | Mengambil konteks desain pack/referensi | Live [VERIFIED] |
| Kompatibel Claude Code/Cursor/Copilot/ChatGPT/Gemini/DeepSeek | Agen yang disebut | Live [VERIFIED] |
| Harga tampil Rp129.000/bulan + gratis terbatas | Paket (lokalisasi IDR; cek ulang) | Live [VERIFIED tampil] |
| 5 skill gratis: `uizze-ui`, `ui-design`, `anti-ui-slop`, `image-to-ui`, `ui-radar`; instal `npx skills@latest add uizze/uizze` | Panduan tanpa akun/MCP | README repo [VERIFIED] |
| `find_ui_references` (≤3 layar nyata + screenshot + teks/layout), `find_ui_materials` (font/ikon/animasi/Web Pack berlisensi + tanda terima) | Tool docs; nama bisa berubah/bertambah — panel live menyebut `get_design_context` | Docs [VERIFIED] |
| Pack → `DESIGN.md` (usul ≤3, tunggu pilihan, file lama tak ditimpa diam-diam) | Fondasi web UI baru | Docs [VERIFIED] |
| Ukuran katalog ratusan ribu layar dsb. | Klaim ukuran | Hanya pihak ketiga [LIKELY] — tidak dikutip sebagai fakta |

## Parameter desain teramati

- Terang off-white editorial, hero besar, grid kartu screenshot ponsel/web
  sudut membulat bayangan halus, tab platform Explore Mobile/Web,
  drawer detail pack saat kartu diklik.
- Hex/font persis tidak terukur dari pengamatan; demo memakai token
  off-white editorial setara visual (deviasi token tercatat).

## Lisensi

- Repo: kode/teks Uizze MIT; playbook bawaan Apache-2.0 + notice pihak
  ketiga (`LICENSING.md`); konten layanan mengikuti ketentuan Uizze.
- Material MCP berlisensi dengan cakupan terverifikasi + tanda terima;
  dependensi eksternal tetap eksternal. Screenshot referensi adalah bukti
  belajar, bukan aset untuk dikirim ulang / templat salin piksel.
- Token/OAuth hanya di konfigurasi lokal agen; tidak di repo/URL/log.

## Deviasi dari 1:1 + alasan

- Kartu referensi prosedural CSS (mock ponsel/web), bukan screenshot katalog
  asli; nama pack contoh demo berlabel jujur.
- Tab Explore Mobile/Web, drawer detail pack, panel MCP/CLI
  (`uizze.com/mcp` OAuth, `npx uizze`, plugin Codex, `get_design_context`),
  daftar agen, dan harga Rp129.000/bln + gratis terbatas direproduksi
  fungsional dari temuan live.
- Alur 6 langkah docs dan 5 skill gratis diringkas di SKILL, tidak semua
  dijadikan seksi demo.

## Yang tidak terverifikasi

- Kualitas hasil MCP nyata (tidak ada akun/token dipakai), batas persis
  tingkat gratis, harga di wilayah/periode lain, ukuran katalog resmi.
