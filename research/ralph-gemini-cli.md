# Dossier: ralph-gemini-cli

Penulis sumber: tim gemini-cli-extensions (ekstensi komunitas Gemini CLI, header skrip
"Copyright 2026 Google LLC"). Sumber: https://github.com/gemini-cli-extensions/ralph
Tanggal riset ulang: 2026-12-16 (referensi gelombang 1). Status fidelitas usulan:
**1:1 dengan deviasi tercatat** (bukan terverifikasi penuh — simulasi demo, Gemini CLI
sungguhan tidak dijalankan, skrip repo tidak dieksekusi).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| Clone dangkal repo ke /tmp/ralph-src, dibaca teksnya | 2026-12-16 | Commit `5d0247dc7809a053c5ef48d6caa114f6bdca6821` (2026-02-02, "Bump release version (#6)"), sama dengan riset 2026-12-15. Dibaca penuh: README (167 baris), gemini-extension.json, commands/ralph/{loop,cancel,help}.toml, hooks/hooks.json, hooks/stop-hook.sh (128), scripts/setup.sh (104), scripts/cancel.sh (30), LICENSE (Apache-2.0). tests/{hook,setup}_test.sh ada, tidak dijalankan. |

## Bahan persis penulis

- Peran: loop pengembangan self-referential untuk Gemini CLI — agen bekerja iteratif pada satu
  tugas, mengoreksi diri lintas turn tanpa intervensi manual. Terinspirasi artikel "Ralph"
  Geoffrey Huntley ("Ralph is a Bash loop"), Anthropic Engineering soal harness agen jangka
  panjang, dan ekstensi ralph-wiggum komunitas (kredit README).
- Struktur ekstensi: `gemini-extension.json` hanya `{"name":"ralph","version":"1.0.1"}`;
  perintah `commands/ralph/loop.toml` (menjalankan `bash "${extensionPath}/scripts/setup.sh"
  $ARGUMENTS`, argumen wajib diteruskan verbatim), `cancel.toml` (`scripts/cancel.sh`),
  `help.toml`; hook `hooks/hooks.json` mendaftarkan `AfterAgent` matcher `*` →
  `hooks/stop-hook.sh` ("The Ralph infinite loop mechanism").
- Instal: `gemini extensions install https://github.com/gemini-cli-extensions/ralph
  --auto-update`. Syarat `~/.gemini/settings.json`: `hooksConfig.enabled: true` dan
  `context.includeDirectories: ["~/.gemini/extensions/ralph"]` (agar CLI boleh menjalankan
  skrip internal ekstensi).
- Mekanisme: pengguna menjalankan sekali `/ralph:loop "tugas" --completion-promise "DONE"`;
  agen bekerja; hook AfterAgent mencegat akhir turn, mengevaluasi state, lalu memaksa turn
  baru dengan prompt asli dan `clearContext: true`. Pekerjaan bertahan di file + riwayat git.
- Parameter: `--max-iterations <N>` bawaan **5**; `--completion-promise <TEXT>` berhenti bila
  agen mengeluarkan `<promise>TEXT</promise>`. Kontrol manual `/ralph:cancel`, `/ralph:help`.
- Contoh tugas README (4): CLI task manager Python `--max-iterations 10`; REST API todos
  promise `TASK_COMPLETE` (tanpa flag max); refactor auth `--max-iterations 20`; pola TDD
  7 langkah dengan `<promise>TESTS_PASSED</promise>` di dalam prompt.
- Keamanan: sandbox + YOLO `gemini -s -y`; batasi tool proyek, kecualikan
  `run_shell_command(git push)`, izinkan git commit/add/diff/status.
- Uninstall: `gemini extensions uninstall ralph` lalu wajib hapus manual entri
  includeDirectories, kalau tidak Gemini CLI error saat start.
- Future Ideas README (belum ada): task list terstruktur, log progres persisten,
  multi-agent, git-native loop, batas iterasi lebih ketat, clean state enforcement.

## Temuan level kode (baru 2026-12-16, dari membaca skrip)

- `state.json` persis 6 field: `active: true`, `current_iteration: 1` (mulai dari 1, bukan 0),
  `max_iterations`, `completion_promise` (**string kosong `""`** bila tidak diisi, bukan null),
  `original_prompt`, `started_at` (UTC ISO-8601 detik).
- Urutan cek `stop-hook.sh`: (1) tidak ada state → `{"decision":"allow"}`; (2) ghost check
  prompt mismatch; (3) `active != true` → allow; (4) **promise dicek sebelum batas iterasi**
  → promise di iterasi terakhir tetap menang; (5) `current >= max` → berhenti;
  (6) selain itu increment lalu `{"decision":"deny","reason":<original_prompt>,
  "systemMessage":"🔄 Ralph is starting iteration N...","hookSpecificOutput":
  {"clearContext":true}}`.
- Payload berhenti persis: `{"decision":"allow","continue":false,"stopReason":"✅ Ralph found
  the completion promise: TEXT",...}` atau `"✅ Ralph has reached the iteration limit."`;
  state.json dihapus, direktori di-rmdir bila kosong.
- Persona stderr persis: setup "Ralph is helping! I'm going in a circle!" + blok `>> Config:`
  + peringatan; hook "Ralph: I'm doing a circle! Iteration N is done." / "I found a shiny
  penny! ..." / "I'm tired. I've gone around N times. ..."; cancel "I've stopped my loop
  and cleaned up my toys." (atau "I wasn't doing anything anyway!").
- Ghost protection tidak sepenuhnya "diam-diam" seperti klaim README: kode mengirim
  `systemMessage` "🚨 Ralph detected a prompt mismatch. Expected/Got". Normalisasi prompt
  membuang prefix `/ralph:loop` dan flag `--max-iterations`/`--completion-promise`;
  prompt kosong (retry otomatis) selalu diizinkan.
- Tepi parameter: `--max-iterations 0` lolos validasi setup (regex digit), lalu hook berhenti
  sesudah turn pertama (1 ≥ 0). Nilai non-angka → `❌ Error: Invalid iteration limit`;
  promise kosong → `Missing promise text.`; tanpa prompt → `No task specified. Run
  /ralph:help for usage.`
- Jebakan flag asing: loop.toml menyuruh meneruskan flag tak dikenal verbatim (contohnya
  `--max-time`), tetapi setup.sh memasukkan argumen tak dikenal ke `original_prompt` —
  `--max-time 60` akan menjadi bagian prompt, bukan batas waktu.
- Redaksi help.toml "--completion-promise: Only stop when the agent outputs..." tidak persis:
  batas iterasi dan /ralph:cancel tetap menghentikan loop.

## Vonis demo lama + demo baru

Demo lama (2026-12-14/15) **bukan slop total**: parameter, nilai bawaan, dan tiga kondisi
berhenti nyata dan interaktif. Tetapi permukaannya landing krem generik yang tidak mengikuti
sumber (sumber tidak punya UI web), dan ada ketidakpersisan: state.json hanya 3 field dengan
`current_iteration: 0` dan promise `null`, contoh TDD README hilang, keluaran persona/payload
hook tidak ditampilkan, skenario ghost tidak ada.

Demo dibangun ulang 2026-12-16 sebagai sesi terminal Gemini CLI (`gemini -s -y`): 4 preset
persis contoh README (flag max hanya ditulis bila eksplisit di contohnya), prompt bisa diedit,
slider+angka `--max-iterations` 0–20, promise bebas, 3 skenario (selesai iterasi 3 / kena
batas / ghost mismatch), tombol `/ralph:cancel` dan `/ralph:help`. Panel state.json 6 field
persis setup.sh dan panel payload keputusan hook persis stop-hook.sh, diperbarui tiap turn.
Baris kerja agen berlabel `[simulasi]`; keluaran setup/hook/cancel meniru teks sumber.
Kartu bawah: struktur ekstensi, pasang+konfigurasi, keamanan, peringatan uninstall.
Offline satu file, tanpa CDN, Bahasa Indonesia, auto-jalan sekali (mati bila
prefers-reduced-motion atau `?diam`).

Screenshot + banding: `docs/screenshots/referensi-gelombang1/ralph-gemini-cli/`
(sebelum-desktop, sesudah-desktop, sesudah-mobile 390px, sesudah-selesai, comparison-sheet).
Desktop/mobile diperiksa visual: tanpa overflow, terminal menunjukkan setup → turn 1–3 →
`<promise>TASK_COMPLETE</promise>` → payload allow + state terhapus.

## Lisensi

Apache-2.0 (LICENSE repo; header skrip Copyright 2026 Google LLC). Kutipan pendek keluaran
skrip untuk demo simulasi dengan atribusi; skrip repo tidak disalin utuh/dijalankan.

## Tidak terverifikasi

- Perilaku hook di Gemini CLI sungguhan, ghost protection, dan keandalan loop adalah klaim
  README + bacaan kode; ekstensi tidak dipasang dan Gemini CLI tidak dijalankan.
- Tema/warna terminal Gemini CLI asli tidak diverifikasi; permukaan demo rekonstruksi terminal
  generik gelap, bukan tangkapan layar CLI.
- Biaya token per iterasi tidak disebut repo; tidak diukur di sini.
- tests/hook_test.sh dan tests/setup_test.sh tidak dijalankan.

## Deviasi

- Log kerja agen per turn simulasi buatan (langkah tes/coverage fiktif, berlabel
  `[simulasi]`), durasi turn dipadatkan ±0,65–1,3 detik.
- `reason`/`original_prompt` panjang dipotong elipsis di panel payload hook.
- started_at memakai jam browser pengunjung, format sama dengan setup.sh.

## Status fidelitas

**1:1 dengan deviasi tercatat** — perintah, parameter, nilai bawaan, urutan cek hook, payload
JSON, field state, dan kondisi berhenti persis README/TOML/skrip repo yang dibuka; belum
terverifikasi penuh karena loop sungguhan tidak dijalankan dan tidak ada permukaan UI sumber
untuk dibandingkan piksel-per-piksel.
