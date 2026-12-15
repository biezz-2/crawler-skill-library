# Dossier: graphify

Penulis sumber: Graphify Labs (Safi Shamsi dan kontributor). Sumber: https://github.com/Graphify-Labs/graphify
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot graph.html asli vs demo; demo data contoh buatan).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/Graphify-Labs/graphify (clone --depth 1 ke /tmp/wave2/graphify) | 2026-12-15 | Terbuka. Commit `27692ddcecec0e183315329e8f418a7c1ff62244` (2026-12-13). README, pyproject.toml, LICENSE, LICENSE-MIT, NOTICE dibaca teksnya; kode repo tidak dijalankan. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #1 dari 16, salah satu 3 saran mulai penulis: "codebase/dokumen/SQL → knowledge graph". |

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

- Visual sumber yang terbaca dari README: graph.html force-directed, node = konsep, warna =
  subsistem terdeteksi, legenda subsistem, semua bisa diklik (keterangan gambar hero FastAPI).
  Warna/hex persis graph.html asli tidak disampling — demo memakai palet sendiri yang dibedakan
  per komunitas (API #14655a, Auth #b3402a, SQL #2a5d8a, dokumen #e8b64c di atas kertas #f4f1e8).
- Interaksi demo: klik/Enter node → panel explain (source, community, degree, connections
  berarah -->/<-- + tag EXTRACTED/INFERRED, meniru format keluaran CLI README); checkbox filter
  Kode/Dokumen/SQL; search query menyorot node cocok; dua tombol query contoh (auth→database,
  path APIRouter→tabel sessions 2 hops, keyakinan INFERRED). Offline satu file, tanpa CDN.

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

- Data graph demo contoh buatan (modul/tabel/ADR fiktif, 10 node 12 edge) meniru bentuk keluaran,
  bukan hasil menjalankan graphify pada repo nyata; degree/komunitas contoh, bukan hitungan asli.
- Tata letak node statis terkurasi, bukan simulasi force-directed graph.html asli.
- Warna komunitas pilihan demo, bukan sampling piksel screenshot sumber.

## Status fidelitas

**1:1 dengan deviasi tercatat** — fungsi, format explain/path, tag keyakinan, tiga keluaran, dan
parameter instal/versi mengikuti README repo yang dibuka; belum terverifikasi penuh karena tidak
ada perbandingan screenshot sumber-vs-demo dan graphify tidak dijalankan.
