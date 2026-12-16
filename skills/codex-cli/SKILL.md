---
name: codex-cli
description: Muse (openai/codex, Apache-2.0) — agen koding OpenAI yang berjalan lokal di terminal; TUI Rust dengan composer, status Working, diff Edited, dan popup slash.
---

# Codex CLI

Dossier: `research/codex-cli.md` (clone @ `d9658ce`; main dicek ulang
2026-12-15 @ `c618b1008b55b01f44ffd6f6e836641906725ac6` dan 2026-12-16
@ `356ba6f` untuk popup/shimmer/geometri splash, rilis terbaru saat
dicek `rust-v0.177.4`; splash README v0.172.0).

## Kapan dipakai

Saat butuh agen koding di terminal untuk tugas repo yang terukur: perbaiki bug,
tulis tes, refactor kecil, review diff — dengan persetujuan eksplisit untuk
perintah/perubahan yang berisiko.

## Input

- Terminal + repo git bersih (agar diff mudah ditinjau/dibatalkan)
- Akun ChatGPT (Plus/Pro/Business/Edu/Enterprise) atau API key; kuota model terpisah
  dari lisensi Apache-2.0 kode CLI

## Workflow

Instalasi resmi (README): Mac/Linux `curl -fsSL https://chatgpt.com/codex/install.sh | sh`;
Windows PowerShell `irm https://chatgpt.com/codex/install.ps1 | iex`; atau
`npm install -g @openai/codex`; atau `brew install --cask codex`. Lalu jalankan `codex`.
README kini juga menyebut `codex app` (desktop app) dan env
`CODEX_INSTALLER_USE_RELEASES_OPENAI_COM` untuk memaksa installer memakai
GitHub Releases (dicek 2026-12-15).

1. Jalankan `codex` di root repo; header sesi menampilkan versi + direktori kerja.
   Masuk dengan **Sign in with ChatGPT** atau API key sesuai docs.
2. Atur batas dulu: `/permissions` untuk mode persetujuan/sandbox, `/model` untuk
   model + reasoning effort. Jangan pakai mode longgar (YOLO) di repo penting.
3. Beri tugas kecil dan spesifik di composer (`Ask Codex to do anything`), sebut file
   dan kriteria selesai. Status `Working (Ns • esc to interrupt)` berjalan selama agen
   bekerja; Esc menginterupsi.
4. Tinjau hasilnya di transkrip: blok `• Edited <file> (+N -M)` berisi diff bernomor
   baris, `• Ran <perintah>` berisi keluaran tes, ringkasan, lalu `Worked for …`.
5. Perintah berguna (urutan popup = urutan enum `slash_command.rs`): `/model`,
   `/permissions`, `/review`, `/new`, `/resume`, `/fork`, `/init`, `/compact`,
   `/plan`, `/diff`, `/status`, `/theme`, `/usage`.
6. Jalankan tes proyek sendiri, baca diff penuh (`git diff`), baru commit. Naikkan
   cakupan tugas bertahap; catat versi CLI + model yang dipakai.

## Output

- Perubahan kode oleh agen terminal + diff dan hasil tes untuk ditinjau manusia

Contoh penggunaan: "Speed up prefix search and benchmark it" → `Edited index.py (+5 -1)`,
`Ran python3 index.py`, ringkasan benchmark (contoh persis splash README).

## QA/verifikasi

- `git status` bersih sebelum mulai; diff sesudah dibaca baris demi baris.
- Tes proyek lulus dari perintah yang dijalankan agen maupun manual.
- Tidak ada file/kredensial tak terkait ikut berubah; secret tidak masuk prompt/commit.
- Versi CLI dan model dicatat untuk reproduksibilitas.

## Jebakan umum

- Menyetujui perintah tanpa membaca — approval overlay adalah pagar terakhir.
- Tugas terlalu besar sekali jalan; pecah dan tinjau per langkah.
- Mengira lisensi Apache-2.0 berarti model gratis — kuota/biaya terpisah.
- Warna TUI mengikuti tema terminal; jangan hardcode asumsi warna di skrip.

## Sumber + lisensi

- Repo: `openai/codex`, Apache-2.0; docs di developers.openai.com/codex
- Dibaca 2026-12-15 dari clone + splash resmi; tidak dijalankan live di katalog ini
- Merek OpenAI/Codex milik OpenAI; demo katalog hanya reproduksi antarmuka berkredit

## Checklist rilis

- [ ] Mode permissions/sandbox sesuai risiko tugas
- [ ] Diff penuh ditinjau, tes lulus
- [ ] Tidak ada secret/artefak ikut ter-commit
- [ ] Versi CLI + model dicatat
