# Dossier: antigravity-skills-rominirani

Penulis sumber: Romin Irani. Sumber: https://github.com/rominirani/antigravity-skills
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo; skill tidak dipasang ke Antigravity).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/rominirani/antigravity-skills (clone --depth 1 ke /tmp/wave2/antigravity-skills-rominirani) | 2026-12-15 | Terbuka. Commit `731acca5d1aa8b0855549e1cb53bc3f84aa05e0d` (2026-06-27, merge PR #1). README dan kelima SKILL.md dibaca penuh teksnya; skrip validate_schema.py tidak dijalankan. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #4 dari 16: "contoh skills Antigravity". |

## Bahan persis penulis

- Peran: koleksi contoh Skill untuk Google Antigravity dan Gemini CLI, mendemonstrasikan pola
  "Agentic Command" — permintaan bahasa alami diarahkan ke instruksi, tool, dan konteks khusus.
  Pendamping: blog Medium tutorial dan codelab Google "Getting started with Antigravity Skills".
- Empat level progresif di `skills_tutorial/`:
  1. **git-commit-formatter** (Basic Routing, prompt murni): format Conventional Commits
     `<type>[scope]: <description>`, 8 tipe (feat/fix/docs/style/refactor/perf/test/chore),
     deskripsi imperatif, footer BREAKING CHANGE. Berkas kunci: SKILL.md saja.
  2. **license-header-adder** (Asset Utilization): header Apache 2.0 dari
     `resources/HEADER_TEMPLATE.txt`, sintaks komentar disesuaikan bahasa (/* */, #, <!-- -->).
  3. **json-to-pydantic** (Few-Shot Learning): JSON → model Pydantic meniru pasangan emas
     `examples/input_data.json` → `examples/output_model.py`; objek bersarang jadi sub-class,
     null → Optional default None, class PascalCase.
  4. **database-schema-validator** (Tool Use & Validation): delegasi ke
     `scripts/validate_schema.py`, jangan baca manual; kebijakan tanpa DROP TABLE, tabel
     snake_case, wajib kolom id PRIMARY KEY; exit 0 aman, exit 1 laporkan error persis.
- Satu skill Gemini CLI di `gemini-cli-skills/`: **always-verify-gcp** (V3) — pilih CLI tepat
  (gcloud/bq/gsutil) dari `references/tool_selection_guide.md`, verifikasi perintah ke
  dokumentasi resmi via Developer Knowledge MCP Server (`search_documents`) + `--help`, tanya
  parameter kurang (`ask_user`), dry-run bila tersedia + persetujuan eksplisit kedua, eksekusi,
  diagnosis error dari `references/error_handling_playbook.md`.
- Format SKILL.md seragam: frontmatter name + description (description memuat pemicu pemakaian),
  lalu instruksi langkah demi langkah.
- Cara pakai: clone, salin folder dari `skills_tutorial/` ke `.agent/skills/` workspace atau
  `~/.gemini/antigravity/skills/` global, restart sesi agen.

## Parameter terukur (untuk demo)

- Galeri 5 skill asli dengan filter kategori (Semua, Level 1–4, Gemini CLI), klik kartu → panel
  detail: level+konsep, ringkasan fungsi, pohon struktur folder persis repo, langkah kerja
  ringkas, jalur instal. Tangga visual 4 level meniru progresi README. Palet demo sendiri
  (kertas #f2efe6, biru #2a5d8a, aksen #b3402a/#e8b64c); repo tidak punya UI web. Offline satu
  file, tanpa CDN.

## Lisensi

README menyatakan **Apache 2.0**, tetapi repo tidak memuat berkas LICENSE terpisah (root hanya
README.md, gemini-cli-skills/, skills_tutorial/) — dicatat apa adanya. Ringkasan kata sendiri;
isi SKILL.md tidak disalin utuh, contoh commit singkat dikutip sebagai fakta format.

## Tidak terverifikasi

- Perilaku routing/aktivasi skill di Antigravity dan Gemini CLI adalah klaim README/tutorial;
  tidak dipasang/diuji pada agen sungguhan di sini.
- Isi HEADER_TEMPLATE.txt, pasangan examples/, references/ GCP, dan validate_schema.py tidak
  dibaca baris demi baris (hanya dirujuk SKILL.md/README); detailnya tidak dikarang di demo.

## Deviasi

- Ringkasan langkah per skill dipadatkan dari SKILL.md masing-masing, bukan salinan.
- Tangga level dan kartu galeri adalah penyajian demo atas struktur README.
- Panel detail awal membuka database-schema-validator (level tertinggi) agar struktur scripts/
  langsung terlihat.

## Status fidelitas

**1:1 dengan deviasi tercatat** — nama, level, konsep, berkas kunci, kebijakan, dan jalur instal
persis repo yang dibuka; belum terverifikasi penuh karena tidak ada perbandingan screenshot dan
skill tidak diuji di Antigravity/Gemini CLI.
