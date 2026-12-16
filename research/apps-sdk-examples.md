# Deep Dive — Apps SDK Examples (openai/openai-apps-sdk-examples)

Status fidelitas: **1:1 dengan deviasi tercatat** — dua widget Pizzaz asli (list dan
carousel) dibangun ulang dari source JSX-nya dengan data, gambar, dan ukuran persis;
host ChatGPT dan server MCP tidak dijalankan, interaksinya disimulasikan lokal dan
ditandai sebagai simulasi.

## Koreksi gelombang 3 (2026-12-16, diverifikasi ulang ke source asli)

Source asli dibuka lagi via raw GitHub (`pizzaz-list/index.jsx`,
`pizzaz-carousel/{index,PlaceCard}.jsx`, `pizzaz/markers.json`, `src/index.css`)
dan token `@openai/apps-sdk-ui`. Demo lama ternyata menyimpang; diperbaiki:

- Carousel aslinya **tanpa border/radius kartu pembungkus** (`relative py-5 bg-white`);
  panah **overlay** `absolute left/right-2 top-1/2`, secondary soft sm uniform
  `shadow-lg`, ikon 18px stroke 1.5, hanya dirender saat `canPrev/canNext`.
  Demo lama salah: kartu berborder + panah di bawah kanan.
- Track carousel `max-sm:mx-5` hanya di ponsel; desktop kartu pertama rata tepi kiri
  (demo lama padding 20px selalu). Kartu `min-w-[220px]` ditambahkan.
- List: baris terakhir (ke-7) **tanpa border bawah**; kolom nama `sm:pl-1`.
- Token apps-sdk-ui: breakpoint `sm` = **576px** (bukan 640 Tailwind bawaan),
  `text-md` = 16px (nama tempat di ≥576px), primary-solid gray-900,
  secondary-soft gray-100. Star PlaceCard stroke default lucide 2 (list 1.5).
- `Learn more` kini mencatat simulasi `sendFollowUpMessage` ke panel
  `window.openai` (aslinya tanpa handler — deviasi ditandai di demo).

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] Repo GitHub `openai/openai-apps-sdk-examples` — clone dangkal
  @ `18cc38e` (2026-04-15). Dibaca: `README.md`, `package.json`, `LICENSE`,
  `src/pizzaz-list/index.jsx`, `src/pizzaz-carousel/{index,PlaceCard}.jsx`,
  `src/pizzaz/markers.json`, `src/types.ts`, `src/kitchen-sink-lite/`,
  `src/index.css`, `pizzaz_server_python/main.py`.
- [VERIFIED] Gambar widget Pizzaz (title.png, pizzaz-1.png) di CDN aset OpenAI yang
  dirujuk `markers.json` menjawab HTTP 200 saat dicek; demo memakai salinan lokal gambar itu di `demos/apps-sdk-examples/img/`.

## Bahan persis

| Bahan | Versi | Peran | Bukti |
|---|---|---|---|
| Repo contoh | paket `ecosystem_ui` 5.0.16 | Galeri widget Apps SDK + server MCP contoh | `package.json` |
| React / React DOM | 19.1.1 | UI widget | `package.json` |
| Vite | ^7.1.1 (`build-all.mts`) | Bundle tiap widget jadi HTML/JS/CSS mandiri di `assets/` | README, package.json |
| Tailwind CSS | 4.1.11 | Styling widget (kelas utilitas di JSX) | `src/index.css` |
| `@openai/apps-sdk-ui` | ^0.2.1 | Komponen Button/Image/Badge + CSS | README Pizzaz, package.json |
| `@modelcontextprotocol/ext-apps` | ^1.0.1 | Ekstensi MCP Apps | package.json |
| lucide-react | ^0.536.0 | Ikon Star, PlusCircle, ArrowLeft/Right | JSX Pizzaz |
| embla-carousel-react | ^8.0.0 | Carousel Pizzaz | `pizzaz-carousel/index.jsx` |
| three / fiber / drei | 0.179.1 / ^9.3.0 / ^10.6.1 | Widget solar-system 3D | package.json |
| mapbox-gl | ^3.14.0 | Widget peta Pizzaz | package.json |
| framer-motion | ^12.23.12 | Animasi widget (mis. cards-against-ai) | package.json |
| Server MCP | Python (uvicorn :8000) + Node (TypeScript SDK) | Pizzaz, solar-system, authenticated, kitchen-sink-lite, shopping-cart, cards-against-ai | README |
| Prasyarat | Node 18+, pnpm, Python 3.10+ | Build/serve lokal; aset statis di localhost:4444 | README |

Widget di `src/` [VERIFIED]: `pizzaz` (peta), `pizzaz-list`, `pizzaz-carousel`,
`pizzaz-albums`, `pizzaz-shop`, `shopping-cart`, `solar-system`, `todo`,
`kitchen-sink-lite`, `cards-against-ai`, dan widget permukaan API kecil
(`call-server-tool`, `send-message`, `open-link`, `request-display-mode`,
`get-host-context/capabilities/version`, `host-theming`, `show-tool-result`,
`streaming-tool-input`, `update-model-context`, `mixed-auth-*`).

## Cara kerja persis (dari README + kode server)

- MCP server mengekspos tools (JSON Schema input/output, anotasi mis. `readOnlyHint`);
  hasil tool membawa structured content + metadata widget. Server Pizzaz Python
  mendaftarkan template widget `pizza-{map,carousel,albums,list,shop}.html` di skema
  URI widget-nya dan `_meta` tool berisi `openai/outputTemplate` +
  `openai/widgetAccessible: true` [VERIFIED, `pizzaz_server_python/main.py`].
- Di dalam widget, host menyuntik `window.openai` (`src/types.ts`): state
  `theme`, `displayMode` (`pip|inline|fullscreen`), `maxHeight`, `safeArea`,
  `toolInput`, `toolOutput`, `widgetState`; aksi `setWidgetState`, `callTool`,
  `sendFollowUpMessage`, `openExternal`, `requestDisplayMode`, `requestModal`,
  `requestClose`; event `openai:set_globals`.
- Kitchen-sink-lite (808 baris) mendemonstrasikan seluruh permukaan itu; shopping-cart
  menunjukkan `_meta["widgetSessionId"]` menjaga `widgetState` antar-turn (produksi
  harus persist di server, kata README-nya).
- Uji di ChatGPT: developer mode + Settings > Connectors, server lokal diekspos via
  tunnel ke endpoint `/mcp`, host/origin tunnel harus diizinkan
  (`MCP_ALLOWED_HOSTS`/`MCP_ALLOWED_ORIGINS`). Chrome 142+ perlu flag
  `local-network-access` dimatikan untuk widget lokal.

## Parameter UI terukur (widget Pizzaz, dari JSX + Tailwind)

List (`src/pizzaz-list/index.jsx`), data `markers.json` 10 tempat, ditampilkan 7:

- Kartu: putih, teks hitam, padding x 16px bawah 8px, border hitam 10%, radius 16px
  (24px ≥640px), overflow hidden.
- Header: padding vertikal 16px, gap 16px, border bawah hitam 5%; gambar judul
  64×64px (72px ≥640) radius 12px; judul 16px→20px medium
  "National Best Pizza List"; sub 14px hitam 60%; tombol `Save List`
  (apps-sdk-ui primary solid md) kanan, di ponsel pindah jadi tombol blok bawah.
- Baris: hover hitam 5%, radius 16px, pemisah 1px hitam 5%; thumbnail
  40×40 (44×44 ≥640) radius 8px, ring hitam 5%; nomor urut lebar 12px rata kanan
  hitam 40% (sembunyi di ponsel); nama 14px medium truncate maks 40ch; rating ikon
  Star 12px stroke 1.5 + angka 1 desimal, hitam 70%; kota 14px hitam 60% rata
  kanan (di ponsel di bawah nama); tombol ghost sm ikon PlusCircle 20px stroke 1.5.
- Data persis 7 pertama: Nova Slice Lab 4.8 North Beach; Midnight Marinara 4.6
  North Beach; Cinder Oven Co. 4.5 Mission; Neon Crust Works 4.5 Alamo Square;
  Luna Pie Collective 4.6 North Beach; Bricklight Deep Dish 4.4 North Beach;
  Garden Ember Pies 4.4 Lower Haight. Thumbnail pizzaz-1..6.png dari CDN source.

Carousel (`pizzaz-carousel` + `PlaceCard.jsx`), Embla align center, loop false,
containScroll trimSnaps, slidesToScroll auto, dragFree false:

- Kartu lebar 220px (65vw ponsel), gap 16px; gambar aspek 1:1 radius 16px, ring
  hitam 5%, shadow `0 2px 6px rgba(0,0,0,.06)`; nama 16px medium 1 baris; meta 12px
  hitam 60%: Star 12px, rating, harga `$$`, `San Francisco`; deskripsi 14px
  hitam 80%; tombol primary sm "Learn more" margin atas 20px.
- Gradien tepi kiri/kanan 12px, transisi opacity 200ms, mask vertikal
  transparan 0% → putih 30–70% → transparan 100%; tombol panah aktif/nonaktif
  mengikuti canScrollPrev/Next Embla.
- Font: tidak ada font khusus di `index.css` selain Tailwind + apps-sdk-ui —
  widget mewarisi font host ChatGPT [LIKELY]; demo memakai stack sistem.

## Lisensi

[VERIFIED] MIT, © 2025 OpenAI (`LICENSE`). Gambar Pizzaz adalah aset contoh OpenAI
yang dirujuk source-nya sendiri; demo menyalinnya lokal ke `demos/apps-sdk-examples/img/` (WebP hasil resize)
dengan atribusi agar offline. `package.json` menulis license ISC untuk paket root — lisensi repo
yang berlaku adalah MIT di `LICENSE`/README [VERIFIED, ketidakkonsistenan dicatat].

## Yang tidak terverifikasi

- Warna tombol dari token apps-sdk-ui (primary-solid gray-900, secondary-soft
  gray-100) [VERIFIED via dokumentasi token]; tinggi persis tombol md/sm dan
  radius pill tidak dibaca dari CSS paketnya, demo memakai 36/32px pill [LIKELY].
- Widget tidak dijalankan di dalam ChatGPT sungguhan; `window.openai`, `callTool`,
  dan `setWidgetState` disimulasikan lokal di demo.
- Widget lain (peta Mapbox butuh token, solar-system, pizzaz-shop 1.482 baris,
  cards-against-ai) dibaca strukturnya, tidak dibangun ulang.

## Deviasi dari 1:1 + alasan

- Demo menampilkan dua widget Pizzaz (list + carousel) dalam satu halaman berkredit,
  dengan label sumber file dan template-nya; aslinya tiap widget dirender host
  ChatGPT sebagai hasil tool terpisah.
- Interaksi tambahan lokal: tombol + menandai tersimpan, `Save List` menghitung
  pilihan, carousel bisa digeser/diseret dengan panah — meniru `widgetState`,
  bukan perilaku bawaan contoh list (tombol aslinya tanpa handler).
- React/Tailwind/Embla tidak dibundel; ukuran/warna/kelas diterjemahkan ke CSS
  vanilla dengan nilai px yang sama agar demo mandiri.
