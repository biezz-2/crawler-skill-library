# Dossier: agent-skills-addyosmani

Penulis sumber: Addy Osmani (kolaborator Federico Bartoli, Joan León). Sumber:
https://github.com/addyosmani/agent-skills
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/addyosmani/agent-skills (clone --depth 1 ke /tmp/wave2/agent-skills-addyosmani) | 2026-12-15 | Terbuka. Commit `57d90c8b288b6d87787e6451f24af6e095ef4488` (2026-12-02, bump plugin 0.6.19). README, plugin.json, LICENSE, daftar skills/, dan awal skills/spec-driven-development/SKILL.md dibaca teksnya; tidak ada kode yang dijalankan. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #2 dari 16: "skills rekayasa spec/plan/build/test/review/ship". |

## Bahan persis penulis

- Peran: skill rekayasa kelas produksi untuk agen coding AI — alur kerja, gerbang kualitas, dan
  praktik senior engineer dikemas agar diikuti agen konsisten di tiap fase pengembangan.
- Versi: plugin **0.6.19** (plugin.json). Instal tercepat `npx skills add addyosmani/agent-skills`
  (26 skill, 70+ agen); adapter native Claude Code, Cursor, Antigravity CLI
  (`agy plugin install …`), Gemini CLI, Windsurf, OpenCode, Copilot, Kiro, Codex, Command Code.
- Diagram siklus README: DEFINE (Idea Refine) → PLAN (Spec PRD) → BUILD (Code Impl) → VERIFY
  (Test Debug) → REVIEW (QA Gate) → SHIP (Go Live), perintah `/spec /plan /build /test /review
  /ship`. Total 10 slash command; lintas tahap: `/constraints`, `/webperf`, `/a11y`,
  `/code-simplify`. `/build auto`: rencana disetujui sekali, lalu jalan otonom tetap TDD + commit
  per tugas, berhenti saat gagal/berisiko.
- 26 skill = 25 siklus hidup + meta `using-agent-skills`. Per tahap (nama persis folder skills/):
  Define: interview-me, idea-refine, spec-driven-development, constraint-driven-development.
  Plan: planning-and-task-breakdown. Build: incremental-implementation, test-driven-development,
  context-engineering, source-driven-development, doubt-driven-development,
  frontend-ui-engineering, api-and-interface-design. Verify: browser-testing-with-devtools,
  debugging-and-error-recovery. Review: code-review-and-quality, code-simplification,
  security-and-hardening, performance-optimization, accessibility-engineering. Ship:
  git-workflow-and-versioning, ci-cd-and-automation, deprecation-and-migration,
  documentation-and-adrs, observability-and-instrumentation, shipping-and-launch.
- Prinsip kunci per perintah (tabel README): Spec before code; Small, atomic tasks; One slice at
  a time; Tests are proof; Decide it once, enforce it everywhere; Improve code health; Measure
  before you optimize; Automation is a smoke test; Clarity over cleverness; Faster is safer.
- Anatomi skill seragam: frontmatter name+description, Overview, When to Use, Process,
  Rationalizations (alasan + sanggahan), Red Flags, Verification. Pilihan desain: proses bukan
  prosa, anti-rasionalisasi, verifikasi wajib berbukti, progressive disclosure.
- 5 persona agen (code-reviewer, test-engineer, security-auditor, web-performance-auditor,
  accessibility-auditor), 7 checklist references/, evals 26 berkas kasus.
- Akar praktik disebut penulis: Software Engineering at Google dan engineering practices guide
  Google (Hyrum's Law, Beyonce Rule, piramida tes, Chesterton's Fence, trunk-based, shift left).

## Parameter terukur (untuk demo)

- Demo = papan alur 6 tahap persis diagram README (urutan, label tahap, perintah), klik tahap →
  panel prinsip kunci (terjemahan tabel README), ringkasan, chip nama skill asli per tahap, dan
  gerbang lolos yang bisa dicentang dengan meter 0–6. Empat perintah lintas tahap ditampilkan
  terpisah. Palet demo sendiri (kertas #ece7da, tinta #191713, aksen merah #b3402a/kuning
  #f2c94c); repo tidak punya UI web yang ditiru pikselnya. Offline satu file, tanpa CDN.

## Lisensi

MIT, © 2025 Addy Osmani (LICENSE + plugin.json). Ringkasan demo/SKILL kata sendiri dengan atribusi;
isi SKILL.md repo tidak disalin.

## Tidak terverifikasi

- Klaim kualitas/efektivitas ("production-grade", perbandingan vs Superpowers/Matt Pocock di
  docs/comparison.md) adalah klaim penulis; tidak diuji dengan menjalankan agen di sini.
- Jumlah "70+ agen" untuk skills CLI dan perilaku adapter tiap host terbaca dari README, tidak
  dipasang/diuji satu per satu.

## Deviasi

- Ringkasan isi skill per tahap diringkas dari tabel README, bukan membaca 26 SKILL.md penuh
  (satu dibaca awalnya: spec-driven-development, gerbang SPECIFY→PLAN→TASKS→IMPLEMENT).
- Gerbang centang + meter adalah alat bantu demo, bukan fitur repo.
- Visual papan alur interpretasi demo atas diagram ASCII README.

## Status fidelitas

**1:1 dengan deviasi tercatat** — tahap, perintah, prinsip, dan nama 26 skill persis repo yang
dibuka; belum terverifikasi penuh karena tidak ada perbandingan screenshot dan paket tidak
dipasang/diuji pada agen sungguhan.
