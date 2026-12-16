# Deep Dive — Codex CLI (openai/codex)

Status fidelitas: **1:1 dengan deviasi tercatat** — demo meniru permukaan TUI persis dari
screenshot splash resmi repo (v0.172.0) dan konstanta kode TUI-nya (warna aksen, shimmer,
spinner, teks status/footer), sebagai replay teranimasi di browser; bukan terminal asli,
tidak menjalankan model, dan panel editor kanan splash diringkas.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] https://github.com/openai/codex — clone dangkal sparse @ `d9658ce`
  (2026-12-14), dibaca: `README.md`, `LICENSE`, `package.json`,
  `.github/codex-cli-splash.png` (1898×1190, dilihat dan disampel pikselnya),
  `codex-rs/tui/src/` (`history_cell/session.rs`, `style.rs`, `motion.rs`,
  `shimmer.rs`, `status_indicator_widget.rs`, `diff_render.rs`, `slash_command.rs`,
  `bottom_pane/footer.rs`).
- [VERIFIED] Rilis terbaru saat dicek via GitHub API: `rust-v0.177.4` (2026-12-12).
  Splash README menampilkan v0.172.0 — demo memakai label splash agar cocok dengan
  acuan visualnya, dan menyebutkannya.

## Bahan persis

| Bahan | Versi/isi | Peran | Bukti |
|---|---|---|---|
| Muse | rilis `rust-v0.177.4`; splash v0.172.0 | Agen koding OpenAI yang berjalan lokal di terminal | README, GitHub API |
| Implementasi TUI | Rust, crate `codex-rs/tui` (ratatui + crossterm) | Seluruh permukaan terminal: composer, status, diff, approval, popup slash | `codex-rs/tui/src/` |
| Instalasi resmi | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` (Mac/Linux), PowerShell `irm …/install.ps1 \| iex` (Windows), `npm install -g @openai/codex`, `brew install --cask codex` | Installer standalone dari releases.openai.com, fallback GitHub Releases | README Quickstart |
| Autentikasi | Sign in with ChatGPT (Plus/Pro/Business/Edu/Enterprise) atau API key | Kuota model terpisah dari lisensi kode | README |
| Docs | developers.openai.com/codex | Dokumentasi resmi | README |
| Monorepo tooling | Node ≥24.22.1, pnpm 10.34.5 (hanya maintenance repo) | Bukan runtime CLI | `package.json` engines |

Perintah slash (urutan popup = urutan enum `slash_command.rs`) antara lain:
`/model`, `/permissions`, `/review`, `/new`, `/resume`, `/fork`, `/init`, `/compact`,
`/plan`, `/diff`, `/status`, `/theme`, `/usage`. Demo menampilkan subset ini apa adanya.

## Parameter UI terukur

Dari kode TUI [VERIFIED]:

- Header sesi: baris kosong, lalu dua spasi + `>_ ` berwarna aksen + `OpenAI Codex`
  bold + ` (v<versi>)` dim; baris berikut lima spasi + direktori kerja dim
  (`~` untuk home). Mode YOLO menambah `permissions: YOLO mode` (magenta bold).
- Warna aksen: ChatGPT Blue 200 `#63a8f8` (99,168,248) di latar gelap; `#1c64c8`
  (28,100,200) di latar terang; biru seleksi terang `#a4cdfb`. Warna status semantik
  mengikuti palet terminal: sukses hijau, gagal merah, perhatian kuning (gelap saja).
- Status berjalan: header default `Working`, format `Working (1s • esc to interrupt)`,
  elapsed kompak `0s`/`1m 00s`/`1h 00m 00s`; detail maks 3 baris berawalan `  └ `;
  heading sampel berganti tiap 3.500ms.
- Shimmer teks status: sapuan 2,0 detik, padding 10 karakter di kedua sisi, setengah
  lebar pita 5 karakter, intensitas cosinus `0.5·(1+cos(π·dist/5))`, blend maks 0,9
  ke warna highlight, bold; fallback non-truecolor dim/normal/bold.
- Spinner loading: 10 frame braille `⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏`, interval frame 100ms.
- Diff: header `• ` dim + `Edited`/`Added`/`Deleted` bold + path + ringkasan
  `(+N -M)`; isi diff berawalan 4 spasi, nomor baris + `+`/`-`, syntax highlight.
- Composer: placeholder `Ask Codex to do anything` dim, awalan `› `.
- Footer: baris model + direktori, lalu `← for agents · ? for shortcuts`
  (teks sekunder dim).
- Tip sesi berawalan `Tip: `, indentasi 2 spasi.

Dari splash resmi (sampel piksel, [VERIFIED] sebagai warna gambar, bukan token kode):

- Latar di luar jendela `#6867af` (periwinkle), jendela `#10101c`, band pesan pengguna
  `#363640`, band composer `#2c2c37`, latar baris diff hapus `#4a221d`, tambah `#223a2b`.
- Layout splash: jendela terminal macOS (tiga titik lampu, judul `atlas — codex`),
  kolom kiri transkrip Codex, kolom kanan editor `bench.md`. Urutan transkrip:
  header sesi → band prompt pengguna `› Speed up prefix search and benchmark it.` →
  `• Edited index.py (+5 -1)` + diff → `− Hide details` → `• Ran python3 index.py`
  + `└ 15 checks passed · wrote bench.md` → ringkasan dengan tautan `bench.md` →
  `Worked for <1s • 4:03 AM` dim → composer → footer
  `GPT-6.2-Sol high · ~/code/atlas` / `← for agents · ? for shortcuts`.
- Font splash adalah monospace terminal pengguna [GUESS: SF Mono/JetBrains Mono-like];
  TUI tidak membundel font — demo memakai stack `ui-monospace` agar jujur.

## Lisensi

[VERIFIED] Apache-2.0 (`LICENSE`). Nama/model pada splash (mis. label model di footer)
adalah merek OpenAI; demo menampilkannya hanya sebagai reproduksi antarmuka berkredit,
bukan klaim afiliasi. Kuota/biaya model terpisah dari lisensi kode.

## Yang tidak terverifikasi

- Warna persis band/diff adalah sampel satu screenshot dengan tema terminal tertentu;
  di terminal pengguna warna mengikuti tema/palet terminal (kode memakai warna semantik
  + aksen RGB di atas).
- Kecepatan ketik manusia dan jeda antar-langkah pada replay demo adalah pilihan demo
  (disebut di halaman), bukan konstanta Codex. Yang terukur dari kode: shimmer 2,0s,
  spinner 100ms, format elapsed, teks status/footer.
- Perilaku approval overlay dan popup slash dibaca dari kode, tidak dijalankan live;
  demo menampilkan popup slash subset dan tidak meniru seluruh keymap.

## Gelombang 3 web-ui (2026-12-16)

Dicek ulang ke clone dangkal sparse `openai/codex` @ `356ba6f` (2026-12-16), hanya
dibaca: `slash_command.rs`, `shimmer.rs`, `color.rs`, `style.rs`, `motion.rs`,
`bottom_pane/command_popup.rs`, `bottom_pane/popup_consts.rs`, `bottom_pane/footer.rs`,
dan splash `.github/codex-cli-splash.png` disampel ulang pikselnya. Perbaikan demo:

- Deskripsi popup slash sebelumnya parafrase karangan — kini verbatim `description()`
  `slash_command.rs`, urutan subset mengikuti enum (`/usage` sebelum `/theme`), maks
  8 baris terlihat (`MAX_POPUP_ROWS`) dengan jendela mengikuti pilihan, baris terpilih
  berawalan `› ` persis `command_popup.rs`. Enum kini jauh lebih banyak perintah;
  demo tetap subset 13 dan menyatakannya.
- Shimmer: arah blend dikoreksi — `blend(bg_terminal, fg_terminal, t*0,9)`
  (`color.rs`: `fg*alpha + bg*(1-alpha)`), jadi pita meredupkan teks dari warna fg
  ke bg, bukan mencerahkan dari abu-abu. Posisi pita di-floor ke indeks karakter
  persis kode (`pos as usize`).
- Geometri splash terukur: jendela 160–1736 × 104–1080 dari 1898×1190, band/diff/
  composer inset x183–1078 (tidak full-bleed), kolom kiri:kanan 940:636, latar
  gradien vertikal `#6867af` → `#595895`, tab editor `#45454f` + tombol `+`, garis
  tabel editor tersegmentasi per kolom, bullet editor cyan, bullet `Ran` lime.
  Demo lama full-bleed dan tanpa `+`; keduanya diperbaiki. Warna sintaks diff
  mengikuti splash (keyword ungu, fungsi lokal pink, builtin biru aksen, parameter
  oranye). Bukti: `docs/screenshots/web-ui-gelombang3/codex-cli-*.png` (desktop,
  popup, working, mobile, banding sumber vs hasil).

## Deviasi dari 1:1 + alasan

- Replay browser satu skenario splash (prompt, Working, Edited diff, Ran, ringkasan,
  Worked for, composer, footer) + panel `bench.md` ringkas; bukan TUI interaktif penuh
  dan tidak ada eksekusi perintah/model sungguhan.
- Pengguna bisa mengetik di composer dan membuka popup `/`, menekan Esc saat Working
  untuk interupsi, dan memutar ulang — interaksi tambahan ditandai sebagai demo.
- Label versi mengikuti splash (v0.172.0) agar cocok dengan acuan; rilis terbaru
  v0.177.4 dicatat di dossier dan halaman demo.
