# Dossier: agent-browser

Tanggal riset: 2026-12-15; dibangun ulang anti-slop 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/agent-browser —
  dibuka 2026-12-16; folder berisi `SKILL.md`, `references/`, `templates/`
  [VERIFIED halaman GitHub].
- `SKILL.md` dibaca penuh 2026-12-16 (1124 baris tampilan GitHub):
  frontmatter `name: agent-browser`,
  `allowed-tools: Bash(npx agent-browser:*), Bash(agent-browser:*)`.
  Bagian: instalasi (npm/brew/cargo + `agent-browser install`, Chrome via
  CDP), Core Workflow (navigate → snapshot → interact → re-snapshot),
  Command Chaining (`&&`, daemon persisten), Handling Authentication
  (5 opsi), Essential Commands, Streaming, Batch Execution, Common
  Patterns (form, auth vault, state, session, iframe, extraction, parallel,
  existing Chrome, dark mode, viewport, visual debugging, local files, iOS),
  Security (content boundaries, domain allowlist, action policy, output
  limits — semua opt-in), Diffing, Timeouts (default 25 detik), Dialogs,
  Session Management, Ref Lifecycle, Annotated Screenshots, Semantic
  Locators, eval, Configuration File, Deep-Dive Documentation, Browser
  Engine Selection (chrome/lightpanda), Observability Dashboard (port 4848),
  Ready-to-Use Templates.
- Riset awal 2026-12-15: clone dangkal HEAD
  `b5f7deba831ca12822eb580c621f648ee3a1020f`; 11 berkas folder sumber
  (`SKILL.md`, 7 `references/*.md`: authentication, commands, profiling,
  proxy-support, session-management, snapshot-refs, video-recording;
  3 `templates/*.sh`: authenticated-session, capture-workflow,
  form-automation). Kode/skrip sumber tidak dijalankan.
- CLI agent-browser asli tidak dipasang/dijalankan dalam riset ini.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| CLI agent-browser (npx/npm/brew/cargo, Chrome via CDP) | bahan/alat skill | SKILL.md 2026-12-16 [VERIFIED] |
| Snapshot aksesibilitas @ref (`snapshot -i`) | bahan/alat skill | SKILL.md Core Workflow [VERIFIED] |
| Referensi: authentication, commands, profiling, proxy, session, snapshot-refs, video-recording | bahan/alat skill | inventaris clone + tabel Deep-Dive [VERIFIED] |
| Parameter: timeout default 25 dtk, viewport default 1280x720, dashboard port 4848, CDP 9222/9229 | parameter kunci | SKILL.md [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Skill otomasi browser untuk agen: navigasi, isi formulir, klik, screenshot,
dan ekstraksi data lewat CLI dengan snapshot aksesibilitas ber-ref
(@e1, @e2) agar interaksi tidak bergantung selector rapuh.

Alur inti: (1) `open <url>`; (2) `snapshot -i` untuk ref elemen;
(3) interaksi via ref (`fill`/`click`/`select`/`check`);
(4) snapshot ulang setelah navigasi/perubahan DOM karena ref lama gugur.
Perintah dirantai `&&` hanya bila output tengah tak perlu dibaca.
Autentikasi 5 jalur: impor dari Chrome pengguna, profil persisten, nama sesi,
auth vault terenkripsi, state file manual (token plaintext — gitignore/
enkripsi). Verifikasi dengan `get text`, `wait --text/--url/--load
networkidle`, dan `diff snapshot`. Keamanan semua opt-in: content
boundaries, domain allowlist, action policy, batas output. Sesi bernama
untuk paralel; selalu `close` agar daemon tidak bocor.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder skill; frontmatter
SKILL.md tanpa field license) [VERIFIED clone b5f7deb 2026-12-15 +
SKILL.md dibaca 2026-12-16] — entri ini ringkasan orisinal + atribusi;
teks sumber tidak disalin. Yang persis hanya nama perintah/flag dan angka
parameter, yang memang harus persis agar bisa dipakai.

Atribusi: skill `agent-browser` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills).

## Vonis demo lama (AI slop) — 2026-12-16

Demo lama **slop templat, diganti total**:

- Tombol "Putar urutan"/"Langkah berikut" tidak menggerakkan apa pun:
  skripnya mencari `.item,.frame` yang tidak ada di halaman itu.
- "Field" @e1–@e4 cuma div statis, bukan input; tidak ada snapshot,
  aksi, atau verifikasi yang benar-benar terjadi.
- CSS templat bersama tak terpakai (sidebar, film, morph, dither, iso,
  swatches, grain) ikut terkirim; warna biru tidak cocok kategori referensi.
- Screenshot lama: `docs/screenshots/referensi-gelombang2/agent-browser/lama-desktop.png`.

## Demo yang dibangun ulang (`demos/agent-browser/index.html`)

Simulasi jujur berlabel besar di header: CLI asli, Chrome/CDP, dan jaringan
tidak dijalankan; halaman fiktif `app.contoh` (login / lupa-kata-sandi /
dashboard) hidup lokal di demo. Yang nyata di dalam simulasi:

- **Parser perintah**: pengguna mengetik perintah agent-browser sungguhan
  di terminal demo — `open`, `snapshot -i [--json]`, `fill/type/click/
  check/select/highlight @eN`, `press`, `scroll`, `get text/url/title`,
  `wait --load networkidle|--url|--text|@eN|<ms>`, `diff snapshot`,
  `screenshot [--annotate]` (label [N] ↔ @eN tampil di halaman),
  `find label/text/role …`, `state save/load/list`, `auth save/login/list`,
  `session list`, `close [--all]`, `help`, rantai `&&` berhenti saat gagal.
- **Ref lifecycle ditegakkan**: setiap navigasi/perubahan DOM menaikkan
  generasi halaman; memakai ref dari snapshot lama ditolak dengan pesan
  ref basi sampai `snapshot -i` ulang — jebakan utama skill bisa dialami,
  bukan cuma dibaca.
- **Alur inti terpandu 11 langkah** (open → snapshot → fill @e1 → fill @e2
  tersamar di log → click @e3 → wait networkidle → diff → snapshot ulang →
  get text → state save → close) menjalankan perintah yang sama dengan
  ketikan manual; checklist bukti selesai tercentang dari state nyata.
- **Autentikasi berfungsi**: tanpa state, `open …/dashboard` redirect ke
  login; setelah login + `state save`, dashboard langsung terbuka;
  auth vault `auth save`/`auth login` juga jalan. 5 jalur skill ditabelkan.
- **Saklar keamanan berfungsi**: content boundaries membungkus output
  snapshot dengan penanda nonce; domain allowlist menolak domain lain;
  action policy menolak click/fill. Semua default mati, sesuai skill.
- Echo terminal menyamarkan nilai fill ke kolom kata sandi.
- Parameter mode uji: `?test` menjalankan self-test 15 asersi di halaman,
  `?done` menjalankan 8 langkah pertama alur inti (untuk screenshot).

Verifikasi 2026-12-16 (Chromium headless shell lokal, file://):
self-test **15/15 PASS** (open, snapshot 6 ref, fill mengubah input nyata,
echo password tersamar, login→dashboard, ref basi ditolak, diff berbaris +,
re-snapshot 4 ref, get text selamat datang, state save, allowlist menolak,
policy menolak click, close, state reuse). Overflow horizontal nol di
320/360/390/1280. Screenshot: `baru-desktop.png` (1280×900),
`baru-mobile.png` (390×844) di folder gelombang2 di atas;
`demos/agent-browser/screenshot.png` 1200×800 dari keadaan `?done`.
Perbandingan lama vs baru: lama = kartu statis + tombol mati; baru =
dashboard hasil login nyata di simulasi + terminal berisi diff/snapshot
hasil perintah yang dijalankan.

## Deviasi dari 1:1 + alasan

1. CLI asli tidak dijalankan di demo (butuh Chrome/CDP + paket eksternal);
   diganti mesin perintah + halaman lokal orisinal, dinyatakan terbuka
   sebagai simulasi. Perilaku error/ref-basi meniru aturan tertulis skill,
   bukan hasil uji CLI asli.
2. Cakupan perintah parser demo adalah subset esensial; di luar demo dan
   dinyatakan di halaman: network/HAR, dialog, clipboard, viewport/device
   emulation, stream, eval, iframe, iOS simulator, engine Lightpanda,
   dashboard, batch JSON, `snapshot -s`. Itu ada di SKILL.md sumber.
3. Halaman target fiktif `app.contoh` (login/dashboard), bukan
   example.com/form contoh sumber; ref @e1 email, @e2 kata sandi,
   @e3 tombol mengikuti pola contoh inti sumber.
4. Teks SKILL.md diringkas orisinal berbahasa Indonesia, bukan verbatim,
   kecuali istilah teknis, nama perintah/flag, dan angka parameter.
5. Berkas pendukung sumber (referensi, templat .sh) tidak disalin;
   tautan sumber adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime CLI agent-browser asli (format output persis, pesan
  error persis, timing daemon) tidak dijalankan; demo meniru aturan
  tertulisnya saja.
- Klaim sumber seperti Lightpanda "10x lebih cepat/hemat memori" tidak
  diverifikasi dan tidak diulang sebagai fakta di demo.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada (tidak ada).

## Status fidelitas

**1:1 dengan deviasi tercatat** — alur inti, ref lifecycle, 5 jalur auth,
keamanan opt-in, dan parameter kunci setia pada SKILL.md yang dibaca penuh;
runtime CLI/Chrome diganti simulasi lokal orisinal yang dinyatakan terbuka.
Bukan 1:1 penuh: CLI asli tidak dijalankan dan subset perintah di atas
tidak disimulasikan.
