# Flow: crawler -> analisis -> skill -> library -> pakai ulang

```mermaid
flowchart TD
    A[Hasil crawler / tautan baru / aset histori] --> B{Jenis sumber}
    B -->|URL publik| C[scripts/ingest.py<br/>resolve redirect, title/meta,<br/>klasifikasi kategori, slug]
    B -->|Aset workspace| D[Inventaris file nyata<br/>path, ukuran, status, batas jujur]
    C --> E[Scaffold entri katalog<br/>+ skills/slug/SKILL.md<br/>+ example.svg]
    D --> E
    E --> F[Analisis manual/agen<br/>workflow spesifik, lisensi terverifikasi,<br/>flow, input/output, jebakan]
    F --> G[scripts/validate.py + unit test<br/>skema, slug unik, URL, berkas ada]
    G -->|error| F
    G -->|OK| H[data/catalog.json<br/>sumber kebenaran]
    H --> I[Platform index.html<br/>search, filter, kartu, detail]
    I --> J[Copy Skill / Download SKILL.md /<br/>Copy Prompt Pakai]
    J --> K[Pakai ulang di proyek nyata<br/>video, web, motion, 3D]
    K --> L[Hasil baru masuk histori<br/>entri kategori histori]
    L --> A
```

## Tahap demi tahap

1. **Crawler menemukan** — tautan dari timeline X, repo, situs tool, atau aset
   hasil kerja sendiri. Satu baris sumber bisa berisi beberapa tautan; pecah
   per tautan unik (di sinilah hitungan 40 menjadi 43).
2. **Ingest** — `scripts/ingest.py <URL>` mengikuti redirect (t.co dan sejenis),
   mengambil `<title>` + meta description, mengklasifikasi kategori dari kata
   kunci, membuat slug anti-tabrakan, lalu men-scaffold entri + `SKILL.md` +
   `example.svg`. URL tak terjangkau ditandai `unreachable`, tidak dihapus diam-diam.
3. **Analisis** — bagian yang tidak bisa diotomatiskan penuh: baca README/skill/
   halaman sumber, tulis workflow spesifik tool itu (bukan template generik),
   verifikasi lisensi dari sumber primer (GitHub API / LICENSE), tandai
   `verified` hanya bila terbukti, `partial` bila isi di balik gerbang/artikel
   belum terbaca.
4. **Validasi** — `scripts/validate.py` memeriksa skema, slug unik/kebab,
   kategori, URL, keberadaan berkas skill/contoh, dan mencetak hitungan per
   kategori/verifikasi. Test: `python3 -m unittest discover -s tests -v`.
5. **Library** — `data/catalog.json` dirender platform statis: search, filter
   kategori/tag/status, sort, kartu cover SVG, detail ber-flow visual.
6. **Pakai ulang** — dari detail: Copy Skill (isi `SKILL.md`), Download, atau
   Copy Prompt Pakai untuk ditempel ke agen. Hasil proyek nyata kemudian
   dicatat kembali sebagai entri `histori` (metadata + path lokal, video besar
   tidak disalin), sehingga library tumbuh dari dua arah: crawler dan produksi.

## Aturan kualitas

- Jangan mengarang lisensi/fitur; yang belum terbukti ditulis apa adanya.
- Ringkas dengan kata sendiri, tautkan sumber; jangan salin konten panjang orang.
- Cover visual selalu buatan sendiri (SVG), bukan screenshot curian.
- Data pribadi (nama kontak/nomor WhatsApp asli) tidak pernah masuk katalog/repo.
- Entri gagal/partial tetap terlihat dengan statusnya, bukan disembunyikan.
