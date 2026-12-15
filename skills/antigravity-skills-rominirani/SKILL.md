---
name: antigravity-skills-rominirani
description: Pelajari dan pakai contoh Skill Antigravity/Gemini CLI dari rominirani/antigravity-skills (Apache 2.0 menurut README) lewat 4 level progresif — git-commit-formatter (routing), license-header-adder (aset), json-to-pydantic (few-shot), database-schema-validator (tool deterministik) — plus always-verify-gcp untuk Gemini CLI. Pakai sebagai pola menulis SKILL.md sendiri. Dossier research/antigravity-skills-rominirani.md.
---

# Antigravity Skills (contoh rominirani)

Ringkasan kata sendiri dari https://github.com/rominirani/antigravity-skills (Romin Irani;
README menyatakan Apache 2.0, tanpa berkas LICENSE terpisah). Repo ini mendemonstrasikan pola
"Agentic Command": permintaan bahasa alami diarahkan ke instruksi, tool, dan konteks khusus.
Nilai utamanya sebagai tangga belajar menulis skill, bukan paket produksi.

## Kapan dipakai

- Baru menulis Skill untuk Google Antigravity atau Gemini CLI dan butuh contoh terkecil yang
  bekerja di tiap tingkat kompleksitas.
- Memutuskan apakah kebutuhan cukup prompt, perlu aset, contoh, atau skrip deterministik.

Jangan menyalin kebijakan contohnya mentah-mentah (mis. aturan skema database) ke proyek nyata
tanpa menyesuaikan standar tim sendiri.

## Input yang dibutuhkan

- Antigravity atau Gemini CLI dengan dukungan skills.
- Folder skill dari repo ini, atau SKILL.md tulisan sendiri meniru polanya.

## Alur kerja

Pasang contoh: clone repo, salin folder dari `skills_tutorial/` ke `.agent/skills/` di
workspace atau `~/.gemini/antigravity/skills/` global, lalu restart sesi agen. Naik levelnya:

1. **Level 1 — Basic Routing: `git-commit-formatter`.** Prompt murni, satu SKILL.md. Mencegat
   permintaan commit, memformat Conventional Commits `<type>[scope]: <description>` dengan 8
   tipe (feat/fix/docs/style/refactor/perf/test/chore), deskripsi imperatif, footer
   `BREAKING CHANGE:` bila perlu. Pelajaran: description frontmatter adalah pemicu routing.
2. **Level 2 — Asset Utilization: `license-header-adder`.** Skill membaca
   `resources/HEADER_TEMPLATE.txt` lalu menempel header Apache 2.0 ke file baru, menyesuaikan
   sintaks komentar per bahasa (`/* */`, `#`, `<!-- -->`). Pelajaran: teks baku disimpan sebagai
   aset, bukan dihafal model.
3. **Level 3 — Few-Shot Learning: `json-to-pydantic`.** Pasangan emas
   `examples/input_data.json` → `examples/output_model.py` mengajari bentuk keluaran: infer
   tipe (string→str, number→int/float, boolean→bool, array→List, null→Optional), objek
   bersarang jadi sub-class, class PascalCase. Pelajaran: satu contoh bagus mengalahkan
   instruksi panjang.
4. **Level 4 — Tool Use & Validation: `database-schema-validator`.** Skill melarang membaca
   manual dan mewajibkan `python scripts/validate_schema.py <file.sql>`; kebijakan tanpa
   `DROP TABLE`, tabel snake_case, wajib `id` PRIMARY KEY; exit 0 aman, exit 1 laporkan error
   persis + usulan perbaikan. Pelajaran: aturan yang mudah terlewat mata didelegasikan ke
   skrip deterministik.
5. **Gemini CLI: `always-verify-gcp`.** Alur verifikasi perintah Google Cloud: pilih CLI tepat
   (gcloud/bq/gsutil) dari `references/tool_selection_guide.md`, cek dokumentasi resmi via
   Developer Knowledge MCP Server + `--help`, tanya parameter kurang, dry-run dan persetujuan
   eksplisit sebelum eksekusi, diagnosis error dari playbook referensi.

## Anatomi yang ditiru

- Frontmatter `name` + `description` yang menyebut kapan skill dipakai.
- Instruksi langkah bernomor yang eksplisit, termasuk kapan *tidak* membaca manual.
- Folder pendukung sesuai level: `resources/` (template), `examples/` (pasangan emas),
  `scripts/` (validator), `references/` (panduan yang dimuat saat perlu).

## Output

- Skill terpasang yang aktif dari permintaan bahasa alami, dan pola struktur untuk skill sendiri.

## Jebakan umum

- Description kabur = skill tidak terpicu atau terpicu di permintaan yang salah.
- Melompat ke Level 4 padahal prompt cukup; atau sebaliknya, menyerahkan validasi ketat ke
  penilaian model padahal skrip deterministik murah.
- Contoh few-shot yang tidak mewakili kasus tepi membuat keluaran meniru bentuk yang salah.
- `always-verify-gcp` bergantung Developer Knowledge MCP Server; tanpa itu langkah verifikasi
  dokumentasinya tidak jalan sebagaimana dirancang.
- Lisensi dinyatakan Apache 2.0 di README tanpa berkas LICENSE — catat apa adanya bila
  mendistribusikan ulang turunannya.
- Restart sesi setelah memasang; skill baru tidak selalu terbaca di sesi berjalan.

Atribusi: Romin Irani — https://github.com/rominirani/antigravity-skills. Dossier lengkap:
`research/antigravity-skills-rominirani.md`. Fidelitas: 1:1 dengan deviasi tercatat.
