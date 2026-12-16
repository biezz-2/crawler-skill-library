# Dossier: agent-skills-addyosmani

Penulis sumber: Addy Osmani (kolaborator Federico Bartoli, Joan León). Sumber:
https://github.com/addyosmani/agent-skills
Tanggal riset: 2026-12-15; diverifikasi ulang + demo dibangun ulang 2026-12-16 (gelombang referensi 1). Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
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
  accessibility-auditor), references/ berisi **8 berkas** (tabel README mendaftar 7;
  agent-first-clis.md belum masuk tabel pada commit ini), evals 26 berkas kasus, docs/ 17 berkas,
  total 26 SKILL.md = 7.595 baris (134–404 baris per skill).
- Akar praktik disebut penulis: Software Engineering at Google dan engineering practices guide
  Google (Hyrum's Law, Beyonce Rule, piramida tes, Chesterton's Fence, trunk-based, shift left).

## Vonis demo lama (2026-12-16)

Demo lama (11.350 byte, screenshot `lama-desktop.png`) **bukan slop data**: nama skill, tahap,
perintah, dan prinsipnya nyata dari repo. Tetapi **slop permukaan**: poster "papan alur" palet
kertas/merah/kuning karangan yang tidak menyerupai permukaan sumber mana pun (repo GitHub/README),
hanya ringkasan per tahap tanpa detail per skill, tanpa pohon berkas/anatomi/jalur instalasi per
host, plus meter gerbang centang karangan, dan teks "7 checklist" yang sudah tidak persis.
Dibangun ulang, bukan dipoles.

## Parameter terukur (untuk demo baru)

- Demo mengikuti permukaan halaman repo GitHub (Primer terang: border #d0d7de, link #0969da,
  subtle #f6f8fa, radius 6px, font sistem) dengan branding netral: banner "Demo ringkasan CSL",
  tanpa logo GitHub, dinyatakan bukan halaman resmi.
- Isi nyata dari clone commit yang sama (`57d90c8`, 2026-12-02): kepala repo + pill
  Public/MIT/v0.6.19, daftar berkas akar (skills/agents/commands/references/docs/evals/scripts/
  plugin.json/README/LICENSE) tertaut ke GitHub, sidebar About/Releases/isi paket.
- Penjelajah `skills/`: 26 skill dengan path, jumlah baris SKILL.md asli, ringkasan ID kata
  sendiri, "pakai saat", filter 7 tahap (Meta 1, Define 4, Plan 1, Build 7, Verify 2, Review 5,
  Ship 6) + pencarian; klik membuka detail inline berisi metadata berkas dan heading `##` asli
  pilihan (anatomi nyata per skill, termasuk pengecualian using-agent-skills tanpa tabel
  rasionalisasi).
- Panel README diringkas ID mengikuti struktur asli: diagram siklus ASCII README (MIT), tabel
  10 perintah + prinsip, Quick Start tab per host dengan perintah persis README + tombol salin,
  tabel 5 persona, tabel 8 references (dengan catatan selisih README), diagram anatomi,
  tabel Project Structure, lisensi/tim.
- Satu berkas offline 44 KB, tanpa CDN; tautan keluar hanya ke repo asli. Screenshot banding di
  `docs/screenshots/referensi-gelombang1/agent-skills-addyosmani/` (lama-desktop, baru-desktop,
  baru-mobile 390px, baru-detail-skill, baru-readme).

## Lisensi

MIT, © 2025 Addy Osmani (LICENSE + plugin.json). Ringkasan demo/SKILL kata sendiri dengan atribusi;
isi SKILL.md repo tidak disalin.

## Tidak terverifikasi

- Klaim kualitas/efektivitas ("production-grade", perbandingan vs Superpowers/Matt Pocock di
  docs/comparison.md) adalah klaim penulis; tidak diuji dengan menjalankan agen di sini.
- Jumlah "70+ agen" untuk skills CLI dan perilaku adapter tiap host terbaca dari README, tidak
  dipasang/diuji satu per satu.

## Deviasi

- Ringkasan per skill diringkas dari tabel README + frontmatter/heading tiap SKILL.md yang
  diinventaris mesin (nama, baris, heading ##); isi penuh 26 SKILL.md tidak dibaca kata per kata.
- Permukaan GitHub ditiru tata letaknya (Primer) tetapi bukan salinan piksel halaman live:
  tanpa logo/avatar asli, bintang/fork/watcher tidak ditampilkan karena tidak diverifikasi,
  topik chip memakai tag katalog CSL, bukan topik GitHub repo.
- Penjelajah skill + filter/pencarian adalah alat bantu demo; repo aslinya menavigasi lewat
  folder dan tabel README.

## Status fidelitas

"**1:1 dengan deviasi tercatat**" — tahap, perintah, prinsip, nama+baris+heading 26 skill, pohon
berkas, persona, references, dan perintah instalasi persis repo commit `57d90c8` yang dibuka;
screenshot demo lama-vs-baru ada, tetapi belum terverifikasi penuh karena tidak ada perbandingan
piksel terhadap halaman GitHub live dan paket tidak dipasang/diuji pada agen sungguhan.
