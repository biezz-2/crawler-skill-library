# Dossier: antigravity-skills-rominirani

Penulis sumber: Romin Irani. Sumber: https://github.com/rominirani/antigravity-skills
Tanggal riset: 2026-12-15; dibaca ulang penuh + demo dibangun ulang 2026-12-16 (referensi gelombang 1).
Status fidelitas usulan: **1:1 dengan deviasi tercatat** (bukan terverifikasi penuh — skill tidak
dipasang ke Antigravity/Gemini CLI sungguhan; screenshot halaman GitHub terhalang
ERR_TUNNEL_CONNECTION_FAILED di Chromium headless VM ini, sama seperti audit 2026-12-15).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| Clone dangkal repo ke /tmp/antigravity-skills-rominirani | 2026-12-16 | Terbuka. Commit `731acca5d1aa8b0855549e1cb53bc3f84aa05e0d` (2026-06-27, merge PR #1), sama dengan dossier lama. **Seluruh 13 berkas isi dibaca teksnya** kali ini (sebelumnya HEADER_TEMPLATE, examples/, references/, validate_schema.py belum dibaca baris demi baris). Skrip Python sumber tidak dijalankan; logikanya diport ke JS demo. |
| Demo lama `demos/antigravity-skills-rominirani/index.html` | 2026-12-16 | Dinilai jujur di bawah. |

## Inventaris nyata repo

13 berkas isi + `.DS_Store`, total 482 baris:

- `README.md` (65) — pola "Agentic Command", 4 level, cara pakai, tautan blog Medium,
  codelab Google, Community Hub; lisensi Apache 2.0 dinyatakan di sini saja.
- `skills_tutorial/git-commit-formatter/SKILL.md` (30) — Level 1 Basic Routing.
- `skills_tutorial/license-header-adder/SKILL.md` (37) + `resources/HEADER_TEMPLATE.txt` (15) — Level 2.
- `skills_tutorial/json-to-pydantic/SKILL.md` (30) + `examples/input_data.json` (13) +
  `examples/output_model.py` (14) — Level 3.
- `skills_tutorial/database-schema-validator/SKILL.md` (27) + `scripts/validate_schema.py` (54) — Level 4.
- `gemini-cli-skills/always-verify-gcp/SKILL.md` (54) + `README.md` (82) +
  `references/tool_selection_guide.md` (25) + `references/error_handling_playbook.md` (36).

## Bahan persis penulis

- Empat level progresif di `skills_tutorial/`:
  1. **git-commit-formatter**: Conventional Commits `<type>[optional scope]: <description>`,
     8 tipe beserta artinya (feat/fix/docs/style/refactor/perf/test/chore), deskripsi imperatif
     ("add feature" bukan "added feature"), footer `BREAKING CHANGE:`, contoh
     `feat(auth): implement login with google`.
  2. **license-header-adder**: baca `resources/HEADER_TEMPLATE.txt` (boilerplate Apache 2.0,
     placeholder `Copyright (c) 2026 MyCompany LLC`), prepend ke file baru
     (.py/.java/.js/.ts/.go/…), sintaks komentar: `/* */` dipertahankan Java/JS/TS/C++,
     `#` Python/Shell/YAML, `<!-- -->` HTML/XML.
  3. **json-to-pydantic**: infer tipe string→str, number→int/float, boolean→bool,
     array→List[Type], null→Optional[Type], objek bersarang→sub-class; PascalCase;
     List/Optional dari typing; bisa hilang/null → default None. Pasangan emas:
     user `jdoe_88` + `preferences` bersarang → `Preferences` + `User`.
     Catatan jujur: output emas memuat `last_login: Optional[str] = None` dan
     `meta_tags: Optional[List[str]] = None` yang tidak bisa ditebak dari JSON masukan,
     plus impor `Field` yang tidak terpakai — bukti few-shot membawa konvensi tak tertulis.
  4. **database-schema-validator**: larangan membaca manual; jalankan
     `python scripts/validate_schema.py <file>`; kebijakan tanpa DROP TABLE, tabel snake_case
     (`^[a-z][a-z0-9_]*$`), wajib `id` PRIMARY KEY; exit 0 "Schema validation passed.",
     exit 1 pesan persis `ERROR: 'DROP TABLE' statements are forbidden.` /
     `ERROR: Table '<nama>' must be snake_case.` /
     `ERROR: Table '<nama>' is missing a primary key named 'id'.`
     Batas regex asli: CREATE TABLE wajib ditutup `);` agar terdeteksi, frasa DROP TABLE
     di komentar ikut kena, cek PRIMARY KEY hanya sebaris dengan `id`.
- **always-verify-gcp** (V3, Gemini CLI): alur 8 langkah — pilih tool dari
  `references/tool_selection_guide.md` (BigQuery→`bq`, Cloud Storage→`gsutil`, layanan lain→
  `gcloud` termasuk Compute Engine/Cloud SQL/IAM/App Engine/Cloud Functions), tentukan perintah
  (mis. `bq mk`, `gsutil mb`, `gcloud compute instances delete`), verifikasi MCP
  `search_documents` (Developer Knowledge MCP Server) + `--help`, parameter kurang→`ask_user`,
  rakit perintah, dry-run bila didukung + tampilkan dampak + persetujuan eksplisit kedua,
  eksekusi `run_shell_command`, diagnosis error dari playbook. Playbook baru punya satu pola:
  Permission Denied (`PERMISSION_DENIED`/`does not have permission`/`permission(s) required`/`403`)
  → parse permission → cari role IAM via MCP → usulkan role konkret (mis. `roles/compute.admin`).
  Pola Resource Not Found/Quota Exceeded baru rencana di README skill. Prinsip: "Trust but Verify";
  struktur references = "Progressive Disclosure".
- Format SKILL.md seragam: frontmatter `name` + `description` pemicu, instruksi langkah eksplisit.
  Description license-header-adder aslinya agak janggal ("Use involves creating…") — dikutip apa adanya.
- Cara pakai README hanya untuk `skills_tutorial/`: salin ke `.agent/skills/` workspace atau
  `~/.gemini/antigravity/skills/` global, restart sesi agen. Jalur pasang always-verify-gcp
  tidak dinyatakan di repo.

## Vonis demo lama (2026-12-16)

Bukan slop total: 5 skill, level, konsep, struktur folder, kebijakan, dan jalur instalnya nyata.
Tetapi playground-nya mengarang di empat titik karena berkas pendukung belum pernah dibaca:

1. Header lisensi dipendekkan jadi karangan ("Copyright 2026 The Authors…"), bukan isi
   HEADER_TEMPLATE.txt (`MyCompany LLC` + boilerplate penuh).
2. Contoh JSON karangan ("Rani…"), konverter mengeluarkan `list` polos tanpa `List[Type]`,
   tanpa pasangan emas aslinya.
3. Pesan error validator karangan Bahasa Indonesia; regex menyimpang dari skrip asli.
4. Alur GCP dipotong jadi 5 langkah, tool di-hardcode `gsutil` apa pun permintaannya,
   dan panel menyarankan jalur pasang `.agent/skills/` untuk skill Gemini CLI padahal
   repo tidak menyatakannya.

## Demo dibangun ulang

Galeri 5 skill asli + filter kategori; panel detail: description frontmatter persis, pohon
folder + jumlah baris berkas nyata, langkah ringkas Bahasa Indonesia, jalur instal yang benar
per skill, playground per skill dari aturan sumber:

- L1: 8 tipe + artinya, scope, toggle footer BREAKING CHANGE (peringatan past-tense dilabeli
  heuristik demo).
- L2: isi HEADER_TEMPLATE.txt persis, pembungkus komentar diganti per bahasa.
- L3: masukan awal = input_data.json emas; konverter aturan tertulis SKILL.md; tombol banding
  output_model.py emas + catatan 3 perbedaan (impor Field, last_login, meta_tags).
- L4: port JS baris-per-baris validate_schema.py (regex + pesan Inggris persis), preset
  lolos/DROP/bukan snake_case/tanpa id PK, catatan batas regex asli.
- GCP: pemilih layanan → heuristik bq/gsutil/gcloud persis guide, peta 8 langkah,
  simulator pola Permission Denied dari playbook.
- Parameter `?skill=git|lic|json|db|gcp` membuka panel tertentu (untuk QA/screenshot).
- Offline satu berkas, tanpa CDN; palet kertas/biru demo dipertahankan (repo tidak punya UI web).

Screenshot: `docs/screenshots/referensi-gelombang1/antigravity-skills-rominirani/`
(hasil-desktop 1200x1000, hasil-mobile 390x844, banding = pohon repo asli berlabel teks vs hasil;
halaman GitHub tidak bisa difoto dari VM ini). Screenshot katalog demo diperbarui via
`scripts/demo_screenshots.py antigravity-skills-rominirani` (1200x800, 63 KB).

## Lisensi

README menyatakan **Apache 2.0**, repo tidak memuat berkas LICENSE terpisah — dicatat apa adanya.
Ringkasan kata sendiri Bahasa Indonesia; yang dikutip persis hanya fakta pendek: nama, format,
description frontmatter, pesan error skrip, boilerplate header Apache, dan pasangan contoh emas.

## Tidak terverifikasi

- Routing/aktivasi skill di Antigravity dan Gemini CLI tidak diuji pada agen sungguhan.
- Skrip validate_schema.py asli tidak dijalankan; port JS-nya diverifikasi terhadap teks regex
  dan pesan di berkas sumber, bukan terhadap eksekusi Python.
- Blog Medium/codelab/Community Hub hanya ditautkan dari README, tidak dibuka.

## Deviasi

- Langkah per skill dipadatkan Bahasa Indonesia, bukan salinan SKILL.md.
- Playground meniru aturan tertulis; tidak menjalankan agen, skrip Python, atau perintah GCP.
- Kartu/tangga level/penyajian visual adalah rancangan demo atas struktur README.
- Banding memakai pohon repo berlabel, bukan screenshot GitHub (terhalang jaringan VM).

## Status fidelitas usulan

**1:1 dengan deviasi tercatat** — tetap, kini dengan seluruh berkas pendukung terbaca dan
playground tanpa karangan; belum terverifikasi penuh karena skill tidak diuji di agen sungguhan.
