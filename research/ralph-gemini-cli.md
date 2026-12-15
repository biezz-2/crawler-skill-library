# Dossier: ralph-gemini-cli

Penulis sumber: tim gemini-cli-extensions (ekstensi resmi komunitas Gemini CLI). Sumber:
https://github.com/gemini-cli-extensions/ralph
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — simulasi demo, Gemini CLI sungguhan tidak dijalankan).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://github.com/gemini-cli-extensions/ralph (clone --depth 1 ke /tmp/wave2/ralph-gemini-cli) | 2026-12-15 | Terbuka. Commit `5d0247dc7809a053c5ef48d6caa114f6bdca6821` (2026-02-02, "Bump release version (#6)"). README, gemini-extension.json, commands/ralph/loop.toml, LICENSE, struktur hooks/scripts/tests dibaca teksnya; skrip repo tidak dijalankan. |
| research/antigravity-nano-banana-3.md (pos Lunar) | 2026-12-15 | Repo #3 dari 16, salah satu 3 saran mulai: "agen looping Gemini CLI". |

## Bahan persis penulis

- Peran: loop pengembangan self-referential untuk Gemini CLI — agen bekerja iteratif pada satu
  tugas, mengoreksi diri lintas turn tanpa intervensi manual.
- Versi ekstensi **1.0.1** (gemini-extension.json: name ralph). Instal:
  `gemini extensions install https://github.com/gemini-cli-extensions/ralph --auto-update`.
  Syarat settings.json: `hooksConfig.enabled: true` dan
  `context.includeDirectories: ["~/.gemini/extensions/ralph"]`.
- Mekanisme: pengguna menjalankan sekali `/ralph:loop "tugas" --completion-promise "DONE"`;
  agen bekerja; hook `AfterAgent` (`hooks/stop-hook.sh`) mencegat akhir turn, mengevaluasi state
  (iterasi maksimum, promise), lalu memulai turn baru dengan prompt asli dan konteks percakapan
  sebelumnya dibersihkan. Pekerjaan bertahan di file + riwayat git.
- Parameter: `--max-iterations <N>` bawaan **5**; `--completion-promise <TEXT>` berhenti segera
  bila agen mengeluarkan `<promise>TEXT</promise>`. Kontrol manual `/ralph:cancel` (stop +
  bersihkan state) dan `/ralph:help`. State di `.gemini/ralph/state.json`
  (`current_iteration`, `max_iterations`, `completion_promise` — terbaca dari loop.toml; agen
  dilarang menaikkan hitungan sendiri, mekanisme loop yang menangani).
- Ghost protection: loop terinterupsi lalu tugas baru → hook mendeteksi prompt tidak cocok dan
  membersihkan state diam-diam agar tidak membajak percakapan baru.
- Contoh tugas README: "Build a Python CLI task manager with full test coverage."
  --max-iterations 10; REST API todos dengan promise TASK_COMPLETE; refactor auth
  --max-iterations 20; pola TDD dengan promise TESTS_PASSED.
- Keamanan: jalankan sandbox + YOLO `gemini -s -y`; batasi tool di settings proyek, contoh
  mengecualikan `run_shell_command(git push)`, mengizinkan git commit/add/diff/status.
- Uninstall: `gemini extensions uninstall ralph` lalu wajib hapus manual entri includeDirectories,
  kalau tidak Gemini CLI error saat start.
- Inspirasi: artikel "Ralph" Geoffrey Huntley ("Ralph is a Bash loop"), Anthropic Engineering
  soal harness agen jangka panjang, dan tiga ekstensi ralph-wiggum komunitas.

## Parameter terukur (untuk demo)

- Simulasi terminal: pilihan 3 tugas contoh README, slider --max-iterations 1–20 (bawaan 5),
  isian --completion-promise (bawaan DONE), skenario selesai iterasi 3 vs tidak pernah selesai.
  Log per turn ±1,1 detik: prompt asli diumpankan ulang, konteks dibersihkan, hook AfterAgent
  mencegat exit; berhenti pada `<promise>…</promise>`, batas iterasi, atau /ralph:cancel.
  Panel state.json meniru field loop.toml. Palet demo sendiri (terminal #141613, hijau #9be15d);
  repo tidak punya UI web. Offline satu file, tanpa CDN.

## Lisensi

Apache-2.0 (LICENSE repo). Ringkasan kata sendiri; skrip hook/setup repo tidak disalin/dijalankan.

## Tidak terverifikasi

- Perilaku hook, ghost protection, dan keandalan loop adalah klaim README; ekstensi tidak
  dipasang dan Gemini CLI tidak dijalankan dalam riset ini.
- Biaya token per iterasi tidak disebut repo; loop panjang bisa mahal — tidak diukur di sini.

## Deviasi

- Log iterasi simulasi buatan (langkah tes/coverage fiktif) meniru urutan mekanisme, bukan
  keluaran agen sungguhan; durasi turn dipadatkan jadi ±1,1 detik.
- Panel state.json rekonstruksi dari field yang disebut loop.toml, bukan berkas asli.

## Status fidelitas

**1:1 dengan deviasi tercatat** — perintah, parameter, nilai bawaan, kondisi berhenti, dan
mekanisme hook persis README/loop.toml repo yang dibuka; belum terverifikasi penuh karena tidak
ada perbandingan screenshot dan loop sungguhan tidak dijalankan.
