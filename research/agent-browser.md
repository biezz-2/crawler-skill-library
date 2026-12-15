# Dossier: agent-browser

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/agent-browser — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/agent-browser/SKILL.md`
  (3698 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Browser Automation with agent-browser; Core Workflow; Output: @e1 [input type="email"], @e2 [input type="password"], @e3 [button] "Submit"; Command Chaining; Chain open + wait + snapshot in one call; Chain multiple interactions; Navigate and capture; Handling Authentication; Connect to the user's running Chrome (they're already logged in); Use that auth state; First run: login manually or via automation; ... fill credentials, submit ...; All future runs: already authenticated; ... login flow ....
- Berkas di folder sumber (11): `SKILL.md`, `references/authentication.md`, `references/commands.md`, `references/profiling.md`, `references/proxy-support.md`, `references/session-management.md`, `references/snapshot-refs.md`, `references/video-recording.md`, `templates/authenticated-session.sh`, `templates/capture-workflow.sh`, `templates/form-automation.sh`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| CLI agent-browser (npx) | bahan/alat skill | inventaris clone [VERIFIED] |
| Snapshot aksesibilitas @ref | bahan/alat skill | inventaris clone [VERIFIED] |
| Referensi: authentication, commands, profiling, proxy, session, snapshot-refs, video-recording | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Skill otomasi browser untuk agen: navigasi, isi formulir, klik, screenshot, dan ekstraksi data lewat CLI dengan snapshot aksesibilitas ber-ref (@e1, @e2) agar interaksi tidak bergantung selector rapuh. [VERIFIED frontmatter + struktur SKILL.md sumber]

Alur inti: Buka URL target dan tunggu halaman stabil → Ambil snapshot; catat ref elemen yang akan disentuh → Rangkai perintah (buka + tunggu + snapshot) dalam satu panggilan bila bisa → Untuk login: pakai state terautentikasi yang tersimpan, jangan ketik ulang kredensial → Verifikasi hasil dari teks/status halaman, bukan dari asumsi klik berhasil.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `agent-browser` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/agent-browser/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Snapshot memberi ref stabil untuk tiap elemen" — CLI otomasi browser · snapshot @ref. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/agent-browser/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. CLI asli tidak dijalankan di demo (butuh browser + paket eksternal); demo memvisualkan snapshot @ref dan urutan interaksinya dengan markup sendiri.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
