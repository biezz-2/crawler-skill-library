# Audit 1:1 — ralph-gemini-cli

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (perintah,
parameter, nilai bawaan, kondisi berhenti persis repo; Gemini CLI sungguhan
tidak dijalankan).

## Bukti yang diperiksa

- Dossier `research/ralph-gemini-cli.md`, skill `skills/ralph-gemini-cli/SKILL.md`,
  demo `demos/ralph-gemini-cli/index.html`.
- Sumber resmi repo gemini-cli-extensions/ralph ter-clone dangkal sesi ini ke
  /tmp (commit `5d0247d`, 2026-02-02, versi ekstensi 1.0.1, Apache-2.0);
  README, gemini-extension.json, dan LICENSE dibaca sebagai teks, skrip repo
  tidak dijalankan. Screenshot teks README sumber:
  `docs/screenshots/audit-1-1/ralph-gemini-cli-sumber-readme.png`.
- Screenshot hasil: `ralph-gemini-cli-hasil-awal.png`, `-hasil.png`,
  `-hasil-mobile.png`, `-banding.png`.

## Timing animasi terukur

Repo tidak punya UI/timing animasi; timing demo adalah pemadatan simulasi:
tick pertama 500 ms, lalu 1100 ms per iterasi (selesai iterasi 3 tampil pada
~2,7 dtk; kena batas 5 pada ~4,9 dtk), kursor terminal blink 1000 ms
steps(1), dimatikan pada prefers-reduced-motion. Durasi turn agen asli tidak
ditentukan repo (turn model penuh) — angka demo bukan klaim sumber.

## Perbedaan ditemukan + perbaikan (hanya slug ini)

1. **Field state karangan.** Panel state.json memuat `"active"` yang tidak ada
   di field repo (current_iteration, max_iterations, completion_promise).
   Dihapus; setelah promise/batas/cancel panel kini menunjukkan state.json
   dihapus/dibersihkan, sesuai perilaku cleanup repo.
2. **Preset contoh README tidak cocok.** Demo membuka tugas CLI task manager
   dengan max 5 + promise DONE karangan, padahal contoh README: task manager
   --max-iterations 10 tanpa promise; REST API promise TASK_COMPLETE (max
   bawaan 5); refactor auth --max-iterations 20 tanpa promise. Diperbaiki:
   memilih tugas memasang preset persis contohnya, default demo = contoh
   REST API (TASK_COMPLETE, max 5), label tugas ketiga dilengkapi "Attempt".
3. **Promise kosong sekarang berperilaku benar.** Sebelumnya promise kosong
   diam-diam diganti DONE. Sekarang flag --completion-promise dihilangkan dari
   perintah simulasi dan skenario "selesai iterasi 3" tanpa promise membuat
   loop lanjut sampai batas (hook tidak punya sinyal berhenti) — persis
   mekanisme sumber. Placeholder input menjelaskan kosong = tanpa promise;
   label slider mencatat maks 20 adalah batas demo, bukan repo.
4. Input promise/tugas di-escape sebelum masuk innerHTML log/state.

## Deviasi tersisa

- Log iterasi simulasi buatan (langkah tes/coverage fiktif), durasi turn
  dipadatkan; hook AfterAgent, ghost protection, dan keandalan loop adalah
  klaim README yang tidak dijalankan/diuji live sesi ini.
- Panel state.json rekonstruksi field repo; urutan increment
  current_iteration persis mekanisme hook tidak diverifikasi dari skrip
  (skrip sumber tidak dijalankan).
- Palet/terminal adalah desain demo; repo tidak punya UI web.

## Verifikasi

- `node --check` lolos; dump-dom headless: default current_iteration 0,
  max_iterations 5, completion_promise "TASK_COMPLETE"; screenshot akhir
  dirender ulang; validate.py OK 0 error. catalog.json tidak diubah,
  tidak commit.
