# Audit 1:1 — codex-cli

Tanggal audit: 2026-12-15. Slug saja; `catalog.json` tidak disentuh, tidak commit.

## Batasan eksekusi

Sama seperti audit slug lain sesi ini: `exec` pertama di repo memicu
peringatan risiko eksekusi sistem, jadi konten repo tidak dijalankan/
diedit tanpa persetujuan eksplisit. Audit = baca teks dossier/skill/demo +
screenshot lama dilihat + sumber sah via fetch teks. **Screenshot baru
sumber-vs-hasil dan perbaikan kode belum dilakukan**; usulan persis di
bawah. Subagent ini tidak punya live browser, jadi gambar splash sumber
tidak dirender visual di sesi ini (URL + metadata-nya terbaca). Tidak ada
beli/daftar/gated/salin berbayar.

## Bukti yang benar-benar dibuka

- `research/codex-cli.md`, `skills/codex-cli/SKILL.md`,
  `demos/codex-cli/index.html` (teks penuh), screenshot lama dilihat.
- Sumber sah dibuka ulang 2026-12-15: https://github.com/openai/codex
  [VERIFIED] Apache-2.0, commit main kini
  `c618b1008b55b01f44ffd6f6e836641906725ac6` (dossier: clone `d9658ce` —
  sudah bergeser). README kini juga menyebut `codex app`/desktop app dan
  env `CODEX_INSTALLER_USE_RELEASES_OPENAI_COM` untuk memaksa GitHub
  Releases; instalasi curl/PowerShell/npm/brew dan Sign in with ChatGPT
  cocok skill. Splash resmi:
  https://github.com/openai/codex/raw/main/.github/codex-cli-splash.png
  (halaman blob menyebut 357 KB) — acuan visual dossier v0.172.0.
- Rilis `rust-v0.177.4` sebagai latest stable terkorroborasi hasil
  pencarian 2026-12-15 (beberapa repo pihak ketiga menyebutnya latest/
  npm latest) [LIKELY, bukan halaman rilis primer yang dibuka].
- Frame hasil = screenshot lama (tertangkap saat `Working (2s …)`) +
  timing kode: ketik 34 ms/karakter, Working 2600 ms, shimmer 2,0 dtk,
  spinner braille 100 ms/frame.

## Perbedaan sumber vs hasil

1. **Screenshot lama bukan frame akhir splash**: transkrip baru sampai
   band prompt + `Working (2s • esc to interrupt)`, separuh kanan jendela
   (panel `bench.md`) kosong hitam karena `.editor{opacity:0}` sampai
   langkah Ran. Splash sumber menampilkan transkrip selesai + editor
   berdampingan. Auto-replay membuat screenshot katalog bergantung
   timing tangkap.
2. **Urutan popup slash tidak sama klaimnya**: komentar demo + dossier
   bilang urutan popup = urutan enum `slash_command.rs`
   (`/model /permissions /review /new /resume /fork /init /compact /plan
   /diff /status /theme /usage`), tetapi array demo:
   `/model /permissions /review /diff /status /compact /resume /init
   /plan /theme /usage /new` — `/fork` hilang, `/new` pindah ke akhir,
   `/diff`/`/status` maju. Subset boleh, urutan relatifnya yang salah.
3. **Indentasi header sesi**: dossier dari kode TUI: dua spasi + `>_`,
   baris direktori lima spasi. Demo: `>_ OpenAI Codex (v0.172.0)` tanpa
   dua spasi awal, direktori `margin-left:5ch`. Terlihat di screenshot.
4. **Esc interupsi terlambat**: `interrupted=true` baru diperiksa setelah
   `sleep(2600)` Working selesai; selama itu shimmer/spinner jalan terus
   (tick hanya berhenti menggambar, status terakhir membeku). Esc saat
   fase mengetik juga tidak menghentikan replay.
5. **Aksesibilitas bertabrakan**: `.win` diberi `role="img"` padahal di
   dalamnya ada `<input>` composer interaktif; editor `aria-hidden`
   permanen walau tampil.
6. **Skill tertinggal README kini**: `codex app`/desktop dan env installer
   fallback belum disebut; versi label demo v0.172.0 vs rilis 0.177.4
   sudah dinyatakan jujur di halaman+dossier (bukan cacat).
7. Baris diff kosong nomor 14 ditambahkan demo; hitungan `+5 -1` cocok
   (5 baris add, 1 del). Warna band/diff/aksen `#63a8f8` sesuai sampel
   dossier, tidak disampel ulang sesi ini.

## Perbaikan (usulan persis, belum diterapkan — menunggu izin eksekusi)

- Keadaan awal = frame akhir splash (transkrip penuh + editor tampil),
  replay hanya saat tombol Putar ulang; screenshot katalog dari frame
  akhir + satu frame Working ke
  `docs/screenshots/audit-1-1/codex-cli-*.png` untuk dibandingkan dengan
  splash sumber di atas.
- Urutkan `COMMANDS` mengikuti enum dossier dan masukkan `/fork`, atau
  hapus klaim urutan enum dari komentar+dossier.
- Tambah dua spasi sebelum `>_` (atau `padding-left:2ch` pada `.sess`).
- Periksa `interrupted` di tick + fase mengetik; tampilkan status
  interupsi seketika.
- Lepas `role="img"` dari jendela (beri label ke region transkrip saja);
  `aria-hidden` editor mengikuti kelas `show`.
- Tambahkan `codex app` + env installer ke SKILL.md, catat commit main baru.

## Deviasi yang sah dipertahankan

Replay browser satu skenario splash, bukan TUI/model sungguhan; panel
`bench.md` ringkas; label versi splash; font `ui-monospace`; kecepatan
ketik pilihan demo. Semua dinyatakan di dossier/demo.

## Vonis

**1:1 dengan deviasi tercatat untuk permukaan splash — dengan syarat
frame akhir yang dibandingkan.** Teks/urutan blok/warna/shimmer/spinner
kuat buktinya; screenshot lama + urutan slash + indentasi header adalah
perbedaan nyata yang harus dibetulkan sebelum klaim 1:1 visual dipakai.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- Keadaan awal = frame akhir splash (`run(true)` saat load: transkrip
  penuh + editor `bench.md` tampil); replay hanya via tombol Putar ulang.
- `COMMANDS` diurutkan persis enum dossier + `/fork` dimasukkan:
  /model /permissions /review /new /resume /fork /init /compact /plan
  /diff /status /theme /usage (terverifikasi dari kode hasil edit).
- Indentasi header: `padding-left:2ch` pada `.sess`, direktori total
  lima spasi.
- Esc diperiksa di tick Working dan fase mengetik; status interupsi
  tampil seketika.
- `role="img"` dilepas dari jendela; region transkrip berlabel;
  `aria-hidden` editor mengikuti kelas `show`.
- SKILL.md: ditambah `codex app`/desktop, env
  `CODEX_INSTALLER_USE_RELEASES_OPENAI_COM`, commit main
  `c618b1008b55b01f44ffd6f6e836641906725ac6`, urutan slash enum.
- Cover `skills/codex-cli/example.svg` diganti visual jendela terminal
  splash (band, diff +5/-1, panel bench.md), bukan template biru generik.
- Screenshot baru headless Chromium (Playwright shell):
  `demos/codex-cli/screenshot.png` (frame akhir) =
  `docs/screenshots/audit-1-1/codex-cli-hasil.png`. Dilihat visual:
  header berindentasi, diff, Ran, Worked for, composer, bench.md tampil.
  Frame Working terpisah tidak diambil; splash sumber tidak diunduh
  ulang sesi ini. Fidelitas tetap **1:1 dengan deviasi tercatat**.
  Tanpa commit.
