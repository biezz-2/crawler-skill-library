---
name: apps-sdk-examples
description: Apps SDK Examples (openai/openai-apps-sdk-examples, MIT) — contoh widget ChatGPT (Pizzaz list/carousel/map/shop, kitchen-sink, shopping-cart, solar-system) + server MCP Python/Node.
---

# Apps SDK Examples

Dossier: `research/apps-sdk-examples.md` (clone @ `18cc38e`, paket `ecosystem_ui` 5.0.16).

## Kapan dipakai

Saat membangun aplikasi/widget untuk ChatGPT dengan Apps SDK: mulai dari contoh
terdekat (list, carousel, peta, toko, keranjang, 3D), bukan dari nol.

## Input

- Node 18+ + pnpm; Python 3.10+ untuk server Python
- Akun ChatGPT dengan developer mode untuk uji di host asli; tunnel (mis. ngrok)
  untuk server lokal

## Workflow

1. Clone repo, `pnpm install`, lalu `pnpm run build` (Vite membundel tiap widget di
   `src/` jadi aset mandiri) dan `pnpm run serve` (aset di localhost:4444, CORS aktif).
   Untuk iterasi UI: `pnpm run dev`.
2. Pilih contoh: `pizzaz-list`/`pizzaz-carousel`/`pizzaz` (peta)/`pizzaz-shop` untuk
   pola katalog; `kitchen-sink-lite` untuk seluruh permukaan `window.openai`;
   `shopping-cart` untuk `widgetState` antar-turn; `solar-system` untuk 3D;
   `authenticated`/`mixed-auth-*` untuk OAuth.
3. Jalankan server MCP pasangannya, mis. Pizzaz Python:
   `pip install -r pizzaz_server_python/requirements.txt` lalu
   `uvicorn pizzaz_server_python.main:app --port 8000` (atau server Node-nya).
   Server mengekspos tools + template widget; `_meta` tool membawa
   `openai/outputTemplate` dan `openai/widgetAccessible`.
4. Di widget, baca state host dari `window.openai` (`toolInput`, `toolOutput`,
   `theme`, `displayMode`, `widgetState`) dan bertindak lewat `callTool`,
   `setWidgetState`, `sendFollowUpMessage`, `requestDisplayMode`, `openExternal`.
   Dengarkan event `openai:set_globals` untuk perubahan.
5. Uji di ChatGPT: aktifkan developer mode, ekspos server lokal via tunnel ke
   endpoint `/mcp`, izinkan host/origin tunnel (`MCP_ALLOWED_HOSTS`,
   `MCP_ALLOWED_ORIGINS`), tambahkan di Settings > Connectors, lalu panggil tool-nya
   dari percakapan. Chrome 142+: matikan flag `local-network-access` untuk widget lokal.
6. Ubah satu hal dari contoh (data handler dulu, baru UI), build ulang, restart server
   (server Python meng-cache HTML widget), uji lagi. Untuk produksi, persist state
   keranjang/sesi di server — jangan andalkan `widgetState` saja.

## Output

- Widget Apps SDK berjalan di ChatGPT + server MCP yang melayaninya

Contoh penggunaan: tanya "What are the best pizzas in town?" → tool Pizzaz
mengembalikan widget list "National Best Pizza List" (7 tempat, rating, kota).

## QA/verifikasi

- Contoh jalan apa adanya sebelum dimodifikasi (build, serve, server, connector).
- Widget terbaca di mode inline/fullscreen/pip dan tema light/dark host.
- `callTool`/`setWidgetState` bolak-balik konsisten antar-turn.
- Tidak ada kredensial contoh/tunnel yang ikut ke produksi.

## Jebakan umum

- Lupa restart server setelah rebuild — HTML widget ter-cache.
- Tunnel ditolak DNS-rebinding protection karena host/origin belum diizinkan.
- Menganggap `widgetState` sebagai database produksi.
- Lisensi MIT kode contoh tidak mencakup kuota/API/model di belakangnya.

## Sumber + lisensi

- Repo: `openai/openai-apps-sdk-examples`, MIT © 2025 OpenAI; docs Apps SDK di
  developers.openai.com/apps-sdk
- Stack contoh: React 19.1.1, Vite 7, Tailwind 4.1.11, @openai/apps-sdk-ui 0.2.1,
  lucide-react, Embla (carousel), three.js (solar-system), Mapbox GL (peta)
- Token apps-sdk-ui mengubah arti kelas Tailwind: breakpoint `sm` = 576px,
  `text-md` = 16px — jangan asumsikan bawaan Tailwind saat meniru widget-nya
- Dibaca 2026-12-15 dari clone, diverifikasi ulang ke source asli 2026-12-16;
  tidak dijalankan di ChatGPT sungguhan di katalog ini

## Checklist rilis

- [ ] Build + serve + server MCP jalan dari clone bersih
- [ ] Connector teruji di ChatGPT developer mode
- [ ] State persisten di server untuk produksi
- [ ] Atribusi MIT dan aset contoh dicatat
