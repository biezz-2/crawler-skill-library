# Dossier: graphify

Penulis sumber: Graphify Labs (Safi Shamsi dan kontributor). Sumber: https://github.com/Graphify-Labs/graphify
Tanggal riset: 2026-12-15, gelombang 4 web-ui 2026-12-16. Status fidelitas: **1:1 dengan
deviasi tercatat** (UI `graph.html` direkreasi dari kode generator aslinya + hero README;
bukan terverifikasi penuh — graphify tidak dijalankan dan data graph demo contoh buatan).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/Graphify-Labs/graphify (clone --depth 1 ke /tmp/wave2/graphify) | 2026-12-15 | Terbuka. Commit `27692ddcecec0e183315329e8f418a7c1ff62244` (2026-12-13). README, pyproject.toml, LICENSE, LICENSE-MIT, NOTICE dibaca teksnya; kode repo tidak dijalankan. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #1 dari 16, salah satu 3 saran mulai penulis: "codebase/dokumen/SQL → knowledge graph". |
| Clone ulang repo yang sama (commit `27692dd` persis) | 2026-12-16 | `docs/graph-hero.png` dilihat visual; `graphify/exporters/html.py` (904 baris) dan `exporters/base.py` dibaca teksnya sebagai acuan UI. Kode repo tidak dijalankan. Catatan: beberapa file hasil checkout 0 byte (`pyproject.toml`, `docs/demo-path.svg`, `uv.lock`) — tidak dipakai. |

## Bahan persis penulis

- Peran: konteks codebase bersama untuk agen dan manusia — folder kode/dokumen/PDF/gambar/video
  jadi knowledge graph yang bisa di-query, bukan di-grep. Dipanggil `/graphify .` di asisten AI.
- Versi terbaca: paket PyPI `graphifyy` (dobel-y) **0.9.130**, Python 3.11.5–3.14, CLI `graphify`.
  Instal: `uv tool install graphifyy` lalu `graphify install` (20+ asisten termasuk Antigravity
  via `graphify antigravity install`).
- Tiga keluaran di `graphify-out/`: `graph.html` (klik node, filter, search), `GRAPH_REPORT.md`
  (god nodes, subsistem, koneksi mengejutkan, pertanyaan disarankan), `graph.json` (persisten,
  `schema_version` + `graphify_version`).
- Kode di-parse lokal tree-sitter AST, deterministik, tanpa LLM; dokumen/PDF/gambar/video lewat
  pass semantik model asisten atau API key terkonfigurasi. Bukan indeks vektor: tanpa embedding.
- Tiap edge berlabel relasi (`calls`/`imports`/`inherits`/`mixes_in`/`uses`/`references`) dan tag
  keyakinan `EXTRACTED` (eksplisit di sumber) atau `INFERRED` (hasil resolusi). Query: `query`
  (subgraph terlingkup), `path` (jalur terpendek, keyakinan = mata rantai terlemah), `explain`
  (node, source file:baris, community, degree, connections).
- Subsistem = komunitas Leiden (fallback Louvain networkx tanpa extra `leiden`), label tanpa LLM.
  Komentar `# NOTE:`/`# WHY:` dan sitasi ADR/RFC jadi node kelas satu.
- ~40 bahasa; extra opsional: pdf, office, video (faster-whisper lokal), mcp, watch, neo4j,
  falkordb, sql (skema SQL), postgres (introspeksi live), dan lain-lain.
- Batas rendering: `export html` bawaan 5.000 node, di atasnya tampilan agregat komunitas.
- Contoh README pada codebase FastAPI: `explain "APIRouter"` (routing.py L2210, Community 2,
  Degree 47), `path "FastAPI" "ModelField"` 3 hops. Nama-nama ini dipakai sebagai jangkar demo.
- MCP: server lokal stdio (`graphifyy[mcp]`) atau hosted; tool `query_graph`, `affected`,
  `shortest_path`, `get_node`/`get_neighbors`, `get_community`/`god_nodes`, `graph_stats`.

## Parameter terukur (untuk demo)

Dari `graphify/exporters/html.py` + `base.py` (bukan sampling tebakan):

- `graph.html` asli: latar gelap `--bg:#0f0f1a`, sidebar kanan 280px `--panel:#1a1a2e`,
  border `#2a2a4e`, font sistem; urutan sidebar: tombol tema Light/Dark/System (persisten
  `localStorage graphify-theme`), search "Search nodes...", panel "Node Info"
  (Type/Community/Source/Degree/Neighbors), "Communities" dengan Select All + checkbox per
  komunitas + grip urut-ulang legenda (drag/panah, persisten), footer stats
  "N nodes · M edges · K communities". Tema light: `--bg:#ffffff`, `--panel:#f8f9fa`.
- Library: vis-network **9.1.6** dari unpkg dengan SRI
  `sha384-Ux6phic9PEHJ38YtrijhkzyJ8yQlH8i/+buBR8s3mAZOJrP1gwyvAcIYl3GWtpX1`.
  Fisika forceAtlas2Based persis: gravitationalConstant -60, centralGravity 0.005,
  springLength 120, springConstant 0.08, damping 0.4, avoidOverlap 0.8, stabilisasi
  200 iterasi + fit, lalu fisika mati. Posisi awal spiral golden-angle `30√i·(cos/sin 2.4i)`.
- Node: dot, borderWidth 1.5, ukuran `10 + 30·degree/max_degree`, label font 12 hanya bila
  degree ≥ 15% max (selain itu 0 — pada zoom fit label memang tak terbaca, sama seperti
  hero README), highlight latar putih. Warna komunitas Tableau-10 persis `COMMUNITY_COLORS`:
  #4E79A7 #F28E2B #E15759 #76B7B2 #59A14F #EDC948 #B07AA1 #FF9DA7 #9C755F #BAB0AC.
- Edge: smooth continuous roundness 0.2, panah scaleFactor 0.5, EXTRACTED width 2 opacity
  0.7 garis penuh, selain itu width 1 opacity 0.35 putus-putus; tooltip `relasi [TAG]`.
- Hero README (`docs/graph-hero.png`, dilihat 2026-12-16): graph FastAPI padat gelap,
  legenda kanan APIRouter 96, SecurityBase 71, v2 56, FastAPIDeprecationWarning 48,
  FastAPI 46, BaseModelWithConfig 40, Scope 31, HTTPException 30, models 29,
  lenient issubclass() 22, get typed signature() 21, utils 22, ModelField 21,
  DefaultPlaceholder 20, PathLike 15 (terpotong di bawah).

## Gelombang 4 (2026-12-16): penilaian slop + bangun ulang

Demo lama dinilai **slop visual** jujur: halaman editorial krem/Georgia, 10 node SVG statis,
palet karangan (#14655a/#b3402a/#e8b64c di atas #f4f1e8), filter per jenis Kode/Dokumen/SQL —
tidak satu pun menyerupai `graph.html` asli yang gelap, padat, force-directed, sidebar kanan.
Isi teksnya akurat, tampilannya fiksi.

Demo dibangun ulang sebagai rekreasi `graph.html`: struktur/CSS/fisika/palet/perilaku
sidebar-search-legend-tema mengikuti `html.py` di atas. Data contoh deterministik
212 node / 455 edge / 10 komunitas, nama+urutan+proporsi komunitas meniru legenda hero
(diskalakan ~0,45x, count yang tampil hitungan data demo sendiri). Jangkar persis README
dijaga nyata: `explain "APIRouter"` routing.py L2210 Degree **47** dengan koneksi
RequestValidationError/Dependant/.get() ber-tag sama; `path "FastAPI" "ModelField"`
hasil BFS nyata **3 hops** lewat DefaultPlaceholder ← get_request_handler() → ModelField.
Interaksi nyata: klik/hover node, neighbors klik-untuk-fokus, search, checkbox komunitas,
Select All, grip legenda, tema Light/Dark/System, drag/zoom vis-network, tombol overlay
explain/path/fit. vis-network 9.1.6 di-vendor byte-identik dengan SRI sumber
(sha384 terverifikasi, lisensi MIT/Apache di `demos/graphify/vendor/`) agar demo jalan
offline — `graph.html` asli memuatnya dari CDN unpkg.
Screenshot: `docs/screenshots/web-ui-gelombang4/graphify-before-desktop.png`,
`graphify-after-desktop.png` (1440×900), `graphify-after-mobile.png` (390×844),
`graphify-path-desktop.png`; ketiganya hasil dilihat visual, cacat mobile
(panel tumpang tindih) diperbaiki dengan sidebar scroll.

## Lisensi

Apache-2.0 (`LICENSE`, badge README, `license = "Apache-2.0"` di pyproject; NOTICE: © 2026 Safi
Shamsi dan kontributor Graphify). Sebagian kontribusi lama MIT, teksnya dipertahankan di
`LICENSE-MIT`. Nama/logo "graphify" adalah merek Graphify Labs — demo tidak memakai logo/asetnya.
Layanan hosted app.graphify.com terpisah dari CLI open-source; demo tidak menyentuhnya.

## Tidak terverifikasi

- Benchmark README (LOCOMO recall@10 0.497, LongMemEval-S 76%, ERPNext 82,0%, 0 kredit LLM untuk
  build graph) adalah klaim penulis dengan harness mereka; tidak diuji ulang di sini.
- Klaim "20+ asisten", "~40 bahasa", privasi "tidak ada telemetri": terbaca dari README, tidak
  diaudit kodenya. Pass semantik dokumen mengirim isi ke penyedia model yang dikonfigurasi.
- Pos Lunar menyebut repo ini saran mulai; klaim pos soal model di sekitarnya belum terverifikasi.

## Deviasi

- Data graph demo contoh buatan deterministik (212 node/455 edge, label identifier
  FastAPI-like) meniru bentuk+proporsi graph hero README, bukan hasil menjalankan graphify
  pada repo nyata; degree/komunitas selain jangkar README (APIRouter 47, path 3 hops)
  adalah hitungan data contoh. Nama file sumber per node contoh, kecuali routing.py L2210.
- Overlay kartu "Demo CSL" pojok kiri bawah (atribusi, peringatan data contoh, tombol
  explain/path/fit) bukan bagian `graph.html` asli; explain/path adalah perintah CLI,
  di demo dihitung BFS nyata dari data contoh dan ditampilkan di overlay.
- Demo langsung memilih APIRouter saat muat; `graph.html` asli mulai dengan
  "Click a node to inspect it".
- Layout mobile (graph 52dvh di atas, sidebar scroll di bawah) tambahan demo;
  `graph.html` asli tidak punya media query mobile, sidebar 280px tetap.
- vis-network di-vendor lokal byte-identik SRI, bukan CDN unpkg seperti aslinya.
- Fitur hull hyperedge dan tooltip sidebar khusus `html.py` tidak direkreasi
  (hull hanya muncul bila graph punya hyperedges; data contoh tidak punya).
- Logo graphify tidak dipakai (merek Graphify Labs); tidak ada aset repo yang disalin
  ke demo selain parameter UI dari kode Apache-2.0 dengan atribusi di komentar file.

## Status fidelitas

**1:1 dengan deviasi tercatat** — UI `graph.html` (layout, CSS, palet, fisika, perilaku
sidebar/search/legend/tema) direkreasi dari kode generator asli `exporters/html.py` dan
dibandingkan visual dengan hero README; format explain/path dan tag keyakinan mengikuti
README. Belum terverifikasi penuh: graphify tidak dijalankan, data graph contoh buatan,
dan deviasi overlay/mobile/vendor di atas.
