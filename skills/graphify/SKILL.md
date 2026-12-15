---
name: graphify
description: Petakan codebase, dokumen, PDF, gambar, dan video jadi knowledge graph yang bisa di-query (query/path/explain) alih-alih grep, memakai CLI graphify dari Graphify-Labs/graphify v0.9.130 (Apache-2.0). Kode di-parse lokal tree-sitter tanpa LLM; tiap edge berlabel EXTRACTED atau INFERRED. Pakai saat masuk proyek asing, menelusuri pemanggil/dependensi, atau mencari keputusan desain lama. Dossier research/graphify.md.
---

# Graphify

Ringkasan kata sendiri dari https://github.com/Graphify-Labs/graphify (Graphify Labs, Apache-2.0;
sebagian kontribusi lama MIT). Satu perintah `/graphify .` di asisten AI memetakan folder jadi
graph; sesudahnya pertanyaan dijawab dari graph, bukan membaca ulang file.

## Kapan dipakai

- Bergabung ke proyek yang belum dikenal: jelaskan bagaimana komponen utama terhubung.
- Mengubah komponen bersama: telusuri pemanggil dan dependensinya dulu.
- Investigasi bug: tampilkan jalur antara endpoint dan penyimpanan.
- Mengingat keputusan lama: komentar NOTE/WHY dan sitasi ADR/RFC adalah node kelas satu.

Jangan dipakai sebagai pengganti membaca kode saat mengubah logika halus — graph memberi peta
dan jalur, bukan isi barisnya. Ini bukan indeks vektor: tanpa embedding, graph sungguhan yang
ditelusuri.

## Input yang dibutuhkan

- Python 3.11.5–3.14 dan uv (disarankan) atau pipx.
- Folder proyek; kode saja cukup untuk graph lokal penuh tanpa kunci API.
- Untuk dokumen/PDF/gambar: model asisten yang sedang berjalan, atau kunci API backend yang
  dikonfigurasi (Gemini/Claude/OpenAI/dll.), atau Ollama lokal. Video/audio ditranskrip lokal
  dengan faster-whisper (extra `video`).

## Alur kerja

1. **Pasang CLI.** `uv tool install graphifyy` — perhatikan dobel-y; paket `graphify*` lain di
   PyPI bukan resmi. Alternatif `pipx install graphifyy`.
2. **Daftarkan skill asisten.** `graphify install` (bawaan Claude Code) atau sebut platformnya,
   mis. `graphify antigravity install`, `graphify install --platform codex` (Codex memanggil
   `$graphify`). Tambah `--project` untuk memasang di repo, bukan profil pengguna.
3. **Bangun graph.** Di asisten: `/graphify .` — atau headless `graphify extract .`
   (`--code-only` untuk kode saja, sepenuhnya offline). Hasil di `graphify-out/`:
   `graph.html` (klik node, filter, search), `GRAPH_REPORT.md` (god nodes, subsistem, koneksi
   mengejutkan), `graph.json` (persisten, ber-`schema_version` dan `graphify_version`).
4. **Tanya graph, bukan grep.** `graphify query "what connects auth to the database?"` memberi
   subgraph terlingkup; `graphify path "UserService" "DatabasePool"` jalur terpendek;
   `graphify explain "RateLimiter"` node + source + community + degree + connections.
   Lookup presisi file:baris: `def`, `callers`, `callees`, `chain`, `importers`, `tests`,
   `outline`. Nama ambigu ditolak dengan daftar kandidat (exit 3), tidak ditemukan exit 4.
5. **Baca tag keyakinan.** `EXTRACTED` = eksplisit di sumber, `INFERRED` = hasil resolusi.
   Keyakinan jawaban `path` adalah mata rantai terlemahnya — perlakukan jalur INFERRED sebagai
   hipotesis yang dicek ke kode, bukan fakta.
6. **Jaga kesegaran.** `/graphify ./docs --update` mengekstrak ulang yang berubah;
   `--cluster-only` mengelompokkan ulang; `graphify hook install` membangun ulang saat commit.
   Tanpa extra `leiden`, clustering diam-diam memakai Louvain — pindah belakangan mengacak
   komunitas, rencanakan relabel penuh.
7. **Opsional MCP.** `uv tool install "graphifyy[mcp]"` lalu `graphify-mcp` atas `graph.json`
   sendiri, agar agen MCP mana pun meng-query graph langsung (`query_graph`, `affected`,
   `shortest_path`, `god_nodes`, …).

## Parameter acuan

- Versi terbaca 2026-12-15: 0.9.130, commit `27692dd`. ~40 bahasa via tree-sitter.
- Extra hanya yang perlu: `pdf`, `office`, `video`, `sql` (skema SQL), `postgres`, `watch`,
  `neo4j`/`falkordb`, `leiden`, `mcp`, backend LLM.
- `export html` bawaan 5.000 node; di atasnya tampilan agregat komunitas (`--node-limit N`).
- Query bawaan budget 2000, depth 2 (bisa diatur `.graphifyrc`: `query_budget`, `query_depth`).
- Privasi menurut README: kode lokal, tanpa telemetri; pass semantik dokumen mengirim isi ke
  penyedia yang dikonfigurasi. Query tercatat di `~/.cache/graphify-queries.log` (bisa dimatikan
  `GRAPHIFY_QUERY_LOG_DISABLE=1`).

## Output

- `graphify-out/graph.html`, `GRAPH_REPORT.md`, `graph.json` (+ label komunitas).
- Jawaban query/path/explain yang bisa dikutip dengan source file:baris dan tag keyakinan.

## Jebakan umum

- Salah paket: `graphifyy` dobel-y yang resmi; CLI-nya tetap `graphify`.
- Mengira semua edge fakta: INFERRED harus diverifikasi sebelum keputusan berisiko.
- Dokumen sensitif ikut pass semantik ke penyedia eksternal — pakai `--code-only` atau backend
  lokal Ollama untuk korpus beresidensi data.
- Graph basi setelah refactor besar; jalankan update/hook sebelum percaya jalurnya.
- Benchmark README (mis. LOCOMO recall@10 0.497) klaim penulis, bukan jaminan di codebase Anda.
- Nama/logo graphify merek Graphify Labs; produk turunan wajib menyatakan bukan afiliasi resmi.
- Layanan hosted app.graphify.com terpisah dari CLI open-source; jangan campur lisensinya.

Atribusi: Graphify Labs — https://github.com/Graphify-Labs/graphify. Dossier lengkap:
`research/graphify.md`. Fidelitas: 1:1 dengan deviasi tercatat.
