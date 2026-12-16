---
name: ralph-gemini-cli
description: Jalankan loop pengembangan self-referential Ralph di Gemini CLI (gemini-cli-extensions/ralph v1.0.1, Apache-2.0): satu prompt diumpankan ulang tiap turn dengan konteks dibersihkan, hook AfterAgent mencegat exit, berhenti pada completion promise, batas --max-iterations (bawaan 5), atau /ralph:cancel. Pakai untuk tugas terdefinisi jelas yang butuh iterasi koreksi diri tanpa pendampingan. Dossier research/ralph-gemini-cli.md.
---

# Ralph (Gemini CLI)

Ringkasan kata sendiri dari https://github.com/gemini-cli-extensions/ralph (Apache-2.0),
terinspirasi teknik "Ralph" Geoffrey Huntley. Loop terjadi lintas turn agen, dikendalikan hook
ekstensi — bukan agen yang memutuskan sendiri untuk lanjut.

## Kapan dipakai

- Tugas dengan definisi selesai yang bisa diverifikasi: tes hijau, endpoint bekerja, coverage
  tercapai. Agen mengiterasi: kerja → uji → debug → perbaiki, membaca keadaan file terkini.
- Pekerjaan panjang yang ingin ditinggal, dengan pengaman batas iterasi.

Jangan dipakai untuk tugas kabur tanpa kriteria selesai — loop akan berputar sampai batas
iterasi sambil membakar kuota. Jangan tanpa sandbox untuk repo yang tidak boleh disentuh bebas.

## Input yang dibutuhkan

- Gemini CLI dengan hooks dan preview features aktif.
- Prompt tugas yang memuat kriteria selesai eksplisit, plus teks completion promise.
- Repo kerja yang aman diubah agen (idealnya ter-commit bersih sebelum mulai).

## Alur kerja

1. **Pasang ekstensi.**
   `gemini extensions install https://github.com/gemini-cli-extensions/ralph --auto-update`
2. **Aktifkan syarat di `~/.gemini/settings.json`:** `hooksConfig.enabled: true` dan
   `context.includeDirectories: ["~/.gemini/extensions/ralph"]` (agar CLI bisa menjalankan
   skrip internal ekstensi).
3. **Batasi tool proyek** di `.gemini/settings.json` proyek, mis. kecualikan
   `run_shell_command(git push)`, izinkan git commit/add/diff/status.
4. **Jalankan aman:** `gemini -s -y` (sandbox + YOLO agar tidak berhenti di prompt izin).
5. **Mulai loop sekali:**
   `/ralph:loop "Build a REST API for todos. When all CRUD endpoints are working and all tests pass with >80% coverage, you're complete." --max-iterations 10 --completion-promise "TASK_COMPLETE"`
6. **Biarkan hook bekerja.** Tiap akhir turn, hook `AfterAgent` (`hooks/stop-hook.sh`)
   mengevaluasi state di `.gemini/ralph/state.json` (field: `active`, `current_iteration`
   mulai 1, `max_iterations`, `completion_promise` string kosong bila tak diisi,
   `original_prompt`, `started_at`); bila belum selesai, hook menjawab `decision: deny`
   dengan `reason` = prompt asli dan `clearContext: true`. Pekerjaan bertahan di file +
   riwayat git, jadi agen menilai keadaan nyata, bukan ingatan chat yang ter-compact.
   Urutan cek hook: ghost mismatch → promise → batas iterasi, jadi promise yang keluar di
   iterasi terakhir tetap menang atas batas.
7. **Berhenti** saat agen mengeluarkan `<promise>TASK_COMPLETE</promise>`, iterasi mencapai
   `--max-iterations` (bawaan 5), atau Anda menjalankan `/ralph:cancel` (stop + bersihkan
   state). `/ralph:help` menampilkan bantuan.

## Menulis prompt yang berhasil

- **Kriteria selesai jelas dan terverifikasi**, dan sebutkan promise-nya di prompt.
- **Selalu pasang `--max-iterations`** sebagai jaring pengaman (contoh repo: 10 untuk CLI task
  manager, 20 untuk refactor auth).
- **Strukturkan koreksi diri**, mis. pola TDD: tulis tes gagal → implementasi → jalankan suite →
  debug yang merah → refactor → ulangi sampai hijau → keluarkan promise.

## Output

- Perubahan file/commit hasil iterasi, state loop yang dibersihkan saat selesai/dibatalkan.
- Jejak per turn di sesi Gemini CLI; tidak ada laporan progres persisten bawaan (itu masih
  daftar "Future Ideas" repo).

## Jebakan umum

- Tanpa completion promise dan batas iterasi, loop tidak punya alasan berhenti.
- Promise dikeluarkan agen padahal belum benar-benar selesai — kriteria di prompt harus bisa
  dicek mesin (tes), bukan perasaan.
- Ghost protection membersihkan loop lama saat prompt baru tidak cocok (kode tetap mengirim
  systemMessage peringatan mismatch, tidak sepenuhnya diam-diam seperti klaim README); jangan
  mengandalkan loop lama lanjut setelah interupsi dan tugas berganti.
- Flag asing diteruskan verbatim oleh loop.toml, tetapi setup.sh memasukkannya ke
  `original_prompt` — `--max-time 60` bukan batas waktu, melainkan bagian prompt.
  `--max-iterations 0` diterima setup lalu loop berhenti sesudah turn pertama.
- Setelah `gemini extensions uninstall ralph`, entri `includeDirectories` wajib dihapus manual
  dari settings.json, kalau tidak Gemini CLI error saat start.
- YOLO + tanpa sandbox + tool tak dibatasi = agen bisa push/merusak; ikuti pola keamanan README.
- Tiap iterasi adalah turn model penuh; hitung biaya kuota sebelum memasang batas besar.

Atribusi: gemini-cli-extensions — https://github.com/gemini-cli-extensions/ralph. Dossier
lengkap: `research/ralph-gemini-cli.md`. Fidelitas: 1:1 dengan deviasi tercatat.
