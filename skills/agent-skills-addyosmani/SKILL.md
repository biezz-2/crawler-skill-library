---
name: agent-skills-addyosmani
description: Jalankan siklus rekayasa spec→plan→build→test→review→ship dengan 26 skill Markdown Addy Osmani (addyosmani/agent-skills v0.6.19, MIT) plus 10 slash command, gerbang verifikasi berbukti, dan tabel anti-rasionalisasi di tiap skill. Pakai saat agen coding cenderung melewati spec, tes, atau review demi jalan pintas. Dossier research/agent-skills-addyosmani.md.
---

# Agent Skills (Addy Osmani)

Ringkasan kata sendiri dari https://github.com/addyosmani/agent-skills (MIT, © 2025 Addy
Osmani). Premisnya: agen AI memilih jalan terpendek — melewati spec, tes, review keamanan.
Paket ini mengemas alur senior engineer jadi skill yang diikuti konsisten di tiap fase.

## Kapan dipakai

- Proyek/fitur baru yang butuh disiplin penuh dari definisi sampai rilis.
- Codebase mapan yang diadopsi bertahap, mulai dari verifikasi (lihat Adoption Guide repo).
- Satu tahap saja pun bisa: ambil skill tunggal, mis. `code-review-and-quality` sebelum merge.

Jangan dipakai sebagai stempel: skill menuntut bukti (tes hijau, keluaran build, data runtime),
bukan sekadar menyebut nama tahapnya.

## Input yang dibutuhkan

- Agen coding yang mendukung skill/plugin (Claude Code, Antigravity CLI, Gemini CLI, Codex,
  Cursor, Copilot, dll.) atau sekadar tempat menempel instruksi Markdown.
- Ide/spec awal dan codebase tujuan; standar kualitas bila sudah ada.

## Alur kerja

Pasang semua sekaligus: `npx skills add addyosmani/agent-skills` (atau `--list` untuk menelusuri,
`--skill <nama>` untuk satu skill). Adapter native tersedia per host, mis. Antigravity CLI
`agy plugin install https://github.com/addyosmani/agent-skills.git`, Gemini CLI
`gemini skills install … --path skills`. Skill juga aktif otomatis dari konteks pekerjaan.

1. **Define — `/spec` (spec sebelum kode).** interview-me (satu pertanyaan sekali jalan sampai
   ±95% yakin), idea-refine, spec-driven-development (PRD: tujuan, perintah, struktur, gaya,
   pengujian, batasan), constraint-driven-development (CONSTRAINTS.md + ambang kualitas).
2. **Plan — `/plan` (tugas kecil atomik).** planning-and-task-breakdown: tugas terverifikasi
   dengan kriteria penerimaan dan urutan dependensi.
3. **Build — `/build` (satu irisan sekali jalan).** incremental-implementation,
   test-driven-development (red-green-refactor, piramida 80/15/5), context-engineering,
   source-driven-development (keputusan ditambatkan dokumentasi resmi), doubt-driven-development
   (tantangan adversarial untuk keputusan berisiko), frontend-ui-engineering,
   api-and-interface-design. `/build auto` menjalankan rencana yang sudah disetujui sekali
   jalan — tetap TDD + commit per tugas, berhenti saat gagal/berisiko.
4. **Verify — `/test` (tes adalah bukti).** browser-testing-with-devtools (data runtime nyata),
   debugging-and-error-recovery (reproduksi → lokalisasi → perkecil → perbaiki → jaga).
5. **Review — `/review` (tingkatkan kesehatan kode).** code-review-and-quality (lima sumbu,
   label Nit/Optional/FYI), code-simplification, security-and-hardening (OWASP),
   performance-optimization (ukur dulu), accessibility-engineering (WCAG 2.2 AA).
6. **Ship — `/ship` (lebih cepat lebih aman).** git-workflow-and-versioning (trunk-based, commit
   atomik), ci-cd-and-automation, deprecation-and-migration, documentation-and-adrs,
   observability-and-instrumentation, shipping-and-launch (checklist + rollback).

Lintas tahap: `/constraints`, `/webperf`, `/a11y`, `/code-simplify`. Meta-skill
`using-agent-skills` memetakan pekerjaan masuk ke skill yang tepat; 5 persona agen dan 8 berkas
checklist referensi (tabel README mendaftar 7) mendukung review khusus.

## Anatomi tiap skill

Frontmatter name+description, Overview, When to Use, Process, Rationalizations (alasan agen
melewati langkah + sanggahannya), Red Flags, Verification. Desainnya: proses bukan prosa,
anti-rasionalisasi, verifikasi tidak bisa ditawar, progressive disclosure (referensi dimuat
saat perlu).

## Output

- Artefak per tahap: spec/PRD, rencana tugas, irisan kode teruji per commit, bukti tes/runtime,
  catatan review, checklist rilis + rollback — masing-masing dengan kriteria keluar yang jelas.

## Jebakan umum

- Memasang semua 26 lalu tidak pernah memicu tahapnya; mulai dari siklus penuh untuk greenfield
  atau verifikasi-dulu untuk codebase mapan, sesuai Adoption Guide.
- `/build auto` bukan tanpa pengawasan: persetujuan rencana di awal dan jeda saat gagal adalah
  bagian desainnya, jangan dimatikan.
- Nama perintah bentrok dengan bawaan host (mis. `/review` di Claude Code) — pakai bentuk
  namespace `/agent-skills:review`.
- Adapter tiap host berbeda (rules Cursor jangan diisi skill utuh; wrapper Antigravity lama
  tidak terdeteksi di sebagian rilis) — baca docs setup host tujuan di repo.
- Klaim perbandingan vs paket skill lain di repo adalah klaim penulis; uji di pekerjaan sendiri.

Atribusi: Addy Osmani — https://github.com/addyosmani/agent-skills. Dossier lengkap:
`research/agent-skills-addyosmani.md`. Fidelitas: 1:1 dengan deviasi tercatat.
