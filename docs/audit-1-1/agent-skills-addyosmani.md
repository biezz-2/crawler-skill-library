# Audit 1:1 — agent-skills-addyosmani

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (tetap).

## Bukti sumber yang dibuka

- [VERIFIED segar] https://github.com/addyosmani/agent-skills dibuka ulang
  2026-12-15 (crawl browser 08:56 UTC): publik, main, **commit identik
  dossier** `57d90c8b288b6d87787e6451f24af6e095ef4488`, lisensi MIT,
  124.831 star, 13.013 fork. Commit sama ⇒ isi repo (termasuk plugin
  v0.6.19) tidak berubah dari dossier.
- README segar terverifikasi langsung: diagram DEFINE (Idea Refine) → PLAN
  (Spec PRD) → BUILD (Code Impl) → VERIFY (Test Debug) → REVIEW (QA Gate) →
  SHIP (Go Live), perintah `/spec /plan /build /test /review /ship`; tabel
  10 slash command + prinsip kunci persis (Spec before code; Small, atomic
  tasks; One slice at a time; Tests are proof; Decide it once, enforce it
  everywhere; Improve code health; Measure before you optimize; Automation
  is a smoke test, manual verification completes the audit; Clarity over
  cleverness; Faster is safer); `/build auto` persetujuan sekali + tetap
  TDD/commit per tugas + jeda saat gagal; `npx skills add
  addyosmani/agent-skills` 26 skill; 25 siklus + `using-agent-skills`.
- Baris README sesudah bagian Build kena rate-limit browser (429) dan tidak
  diulang; nama skill Verify/Review/Ship bersandar dossier pada commit yang
  sama persis, jadi tetap valid.
- Screenshot sumber: **terhalang egress** Chromium headless lokal
  (`ERR_NO_SUPPORTED_PROXIES` / `ERR_TUNNEL_CONNECTION_FAILED`). PNG blank
  dihapus. Screenshot hasil:
  `docs/screenshots/audit-1-1/agent-skills-addyosmani-hasil.png` dan
  `-hasil-build.png` (1200×800).

## Perbandingan terukur

- Nama skill per tahap demo = dossier persis, terverifikasi terprogram:
  4+1+7+2+5+6 = 25 skill siklus (+ meta `using-agent-skills` di panel
  samping = 26). Nama Define/Plan/Build juga cocok tabel README segar.
- Klik tahap Build headless: 7 chip skill, panel prinsip + gerbang tampil;
  meter gerbang 0–6 bekerja dari checkbox.
- 10 slash command tampil: 6 tahap di papan + 4 lintas tahap
  (`/constraints`, `/webperf`, `/a11y`, `/code-simplify`).

## Perbedaan ditemukan

1. Label sub-tahap papan demo menyimpang dari diagram README
   ("Idea Refine → Spec PRD", "Spec → tugas atomik", "QA Gate sebelum
   merge", dst.) — elaborasi, bukan label sumber.
2. Panel Verify mengatribusikan piramida tes 80/15/5 + red-green-refactor
   ke tahap Verify, padahal `test-driven-development` adalah skill tahap
   Build (README segar + dossier). Panel Build tidak menyebutnya.
3. Chip `/a11y` memotong prinsip sumber: hanya "otomasi itu smoke test",
   tanpa "verifikasi manual melengkapi audit".

## Perbaikan (slug ini saja)

- Sub-tahap papan = label diagram README persis: Idea Refine, Spec PRD,
  Code Impl, Test Debug, QA Gate, Go Live. Terverifikasi headless.
- Piramida 80/15/5 + red-green-refactor dipindah ke panel Build; panel
  Verify kini fokus data runtime Chrome DevTools + triase debugging lima
  langkah, sesuai dua skill tahapnya.
- Chip `/a11y` dilengkapi prinsip utuh.
- `demos/agent-skills-addyosmani/screenshot.png` disegarkan (OK 57 KB).

## Deviasi yang tersisa + alasan

1. Ringkasan per tahap dari tabel README, bukan membaca 26 SKILL.md penuh
   (satu dibaca awalnya di dossier); isi skill repo tidak disalin (MIT,
   atribusi ada).
2. Gerbang centang + meter adalah alat bantu demo, bukan fitur repo.
3. Visual papan interpretasi demo atas diagram ASCII README; repo tidak
   punya UI web yang ditiru pikselnya.
4. Klaim "production-grade"/perbandingan paket lain dan "70+ agen" adalah
   klaim penulis, tidak diuji memasang paket pada agen sungguhan.
5. Screenshot sumber tidak ada: egress Chromium lokal terhalang (di atas).

## Vonis

**1:1 dengan deviasi tercatat** — tahap, perintah, prinsip, dan nama 26
skill persis repo pada commit yang sama dengan dossier; tiga penyimpangan
label/atribusi di atas sudah diperbaiki.
