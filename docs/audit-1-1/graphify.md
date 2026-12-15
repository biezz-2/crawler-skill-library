# Audit 1:1 — graphify

Tanggal audit: 2026-12-15. Slug saja; `catalog.json` tidak disentuh, tidak commit.

## Batasan eksekusi

Sama seperti audit slug lain sesi ini: `exec` pertama di repo memicu
peringatan risiko eksekusi sistem, jadi konten repo tidak dijalankan/
diedit tanpa persetujuan eksplisit. Audit = baca teks dossier/skill/demo +
screenshot lama dilihat + sumber sah via fetch teks. **Screenshot baru
sumber-vs-hasil dan perbaikan kode belum dilakukan**; usulan persis di
bawah. Subagent ini tidak punya live browser; gambar hero sumber tidak
dirender visual sesi ini (fetch gambar gagal teks, tidak diulang).
Tidak ada beli/daftar/gated/salin berbayar; graphify tidak dijalankan.

## Bukti yang benar-benar dibuka

- `research/graphify.md`, `skills/graphify/SKILL.md`,
  `demos/graphify/index.html` (teks penuh), screenshot lama dilihat.
- Sumber sah dibuka ulang 2026-12-15: https://github.com/Graphify-Labs/graphify
  [VERIFIED] Apache-2.0, branch `v8`, commit
  `27692ddcecec0e183315329e8f418a7c1ff62244` — **persis commit dossier**,
  jadi isi README yang diaudit dossier masih yang berlaku. Terkonfirmasi:
  `/graphify .`, tree-sitter lokal tanpa LLM untuk kode, edge
  `EXTRACTED`/`INFERRED`, bukan vektor/embedding, tiga keluaran
  `graphify-out/` (`graph.html` klik/filter/search, `GRAPH_REPORT.md`,
  `graph.json` + `schema_version`/`graphify_version`), Python 3.11.5–3.14,
  `uv tool install graphifyy` (dobel-y) + `graphify install`, 20+ asisten.
- Contoh README terkonfirmasi persis: `explain "APIRouter"` Source
  `routing.py L2210`, Community 2, **Degree 47**; `path "FastAPI"
  "ModelField"` 3 hops. Alt teks hero: graph.html FastAPI force-directed,
  node=konsep, warna=subsistem terdeteksi, legenda, semua bisa diklik.
  Benchmark 0.497 recall@10 dll. tetap klaim penulis, tidak diuji ulang.
- Versi paket 0.9.130 tidak terbaca di potongan README yang dibuka;
  mengandalkan dossier pada commit yang sama [LIKELY masih berlaku].

## Perbedaan sumber vs hasil

1. **Visual bukan graph.html**: sumber force-directed padat banyak node;
   demo 10 node statis terkurasi, lingkaran besar flat di atas kertas
   krem serif editorial, panel hitam kanan. Dossier mengakui tata letak
   statis + palet sendiri, tapi halaman demo menyebutnya "rekreasi
   graph.html-nya" — pembaca bisa mengira tampilannya mirip aslinya.
2. **Degree bertabrakan contoh sumber**: panel demo berjudul
   `graphify explain "APIRouter"`, Source/Community cocok README, tetapi
   Degree tampil **5** (hitungan 10-node contoh) vs **47** di README,
   sambil teks panel menyebutnya god node. Kaki halaman memang bilang
   data contoh buatan; panelnya sendiri tidak.
3. **Query contoh karangan**: tombol `path APIRouter → tabel sessions`
   2 hops INFERRED dan query auth→database adalah contoh demo, bukan
   keluaran README (path aslinya FastAPI→ModelField 3 hops). Format
   keyakinan mata-rantai-terlemah sudah benar.
4. **Filter/search tidak konsisten** (baca kode): search memudarkan node
   tak cocok, tetapi edge hanya dimudarkan oleh checkbox jenis — garis
   tetap penuh ke node yang sudah pudar. `DatabasePool` berjenis `kode`
   tapi berwarna biru SQL + komunitas Data: matikan Kode, pool hilang
   sementara tabel SQL tetap; legenda warna ≠ jenis filter.
5. **Arah edge tak terlihat**: garis graph tanpa panah, padahal panel
   membedakan `-->`/`<--`. Label edge menimpa label node di screenshot
   lama (`routing.py L2210` tertutup garis/`uses`, `uses` di bawah
   UserService bertabrakan sublabel).
6. Spasi pada node terfokus tidak `preventDefault` (halaman ikut scroll).

## Perbaikan (usulan persis, belum diterapkan — menunggu izin eksekusi)

- Labeli panel sebagai contoh: "Degree 5 (contoh 10 node; README asli 47)"
  atau ganti jangkar demo agar tidak memakai nama+source persis README
  dengan angka berbeda. Lunakkan klaim "rekreasi graph.html" jadi
  "simulasi bentuk graph.html".
- `applyFilter`: mudarkan edge juga bila ujungnya tak cocok search.
- Samakan jenis/warna DatabasePool (jenis `sql` atau warna komunitas
  Data tersendiri di legenda+filter).
- Tambah panah arah kecil di ujung edge; geser label node/edge yang
  bertabrakan; `preventDefault` untuk Space.
- Setelah izin: screenshot hasil (awal, node terpilih, hasil path,
  filter mati) ke `docs/screenshots/audit-1-1/graphify-*.png` dan
  bandingkan berdampingan dengan hero sumber
  `docs/graph-hero.png` di repo penulis (tautan dari README).

## Deviasi yang sah dipertahankan

Data 10 node/12 edge buatan; layout statis bukan force-directed; palet
sendiri; tanpa menjalankan graphify; hosted app.graphify.com tidak
disentuh. Semua dinyatakan di dossier, sebagian di kaki demo.

## Vonis

**1:1 dengan deviasi tercatat untuk fungsi/format (query/path/explain,
tag EXTRACTED/INFERRED, tiga keluaran, instalasi) pada commit sumber yang
sama persis; bukan 1:1 visual graph.html.** Perbedaan paling menyesatkan
adalah Degree 5 vs 47 di bawah judul explain yang sama — betulkan label
itu sebelum status dipakai tanpa catatan.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- Klaim dilunakkan: "simulasi bentuk graph.html — 10 node contoh buatan,
  tata letak statis, bukan force-directed padat aslinya".
- Degree berlabel "5 (contoh 10 node; README asli 47)"; panel memuat
  catatan contoh vs README (path asli FastAPI→ModelField 3 hops);
  tombol path berlabel "(contoh demo)".
- `applyFilter`: edge ikut pudar bila ujungnya tak cocok search.
- DatabasePool warna komunitas Data tersendiri (#0e7490, jenis tetap
  kode) + entri legenda "Komunitas Data (kode)".
- Panah arah di ujung edge, label edge digeser dari tabrakan, halo
  label node, Space `preventDefault`, kanvas dot-grid + halo node
  terpilih.
- Screenshot baru 1200x800: `demos/graphify/screenshot.png` =
  `docs/screenshots/audit-1-1/graphify-hasil.png` (dilihat: Degree
  berlabel, panah terlihat). Fidelitas tetap **1:1 dengan deviasi
  tercatat** (bukan visual graph.html); catalog.json tidak diubah.
