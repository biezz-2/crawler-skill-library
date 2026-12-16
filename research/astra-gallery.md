# Deep Dive — Astra Gallery (GPT-6.3 Astra Library, referensi)

Status fidelitas: **1:1 dengan deviasi tercatat** — struktur, token, dan interaksi galeri
direkreasi dari parameter terukur analisis 2026-12-15 (`work/ASTRA-ANALYSIS.md`);
isi demo sampel 18 dari 528 item (metadata asli, pratinjau adegan kode orisinal per
item, bukan video penulis). **Situs referensi mati sejak dicek ulang 2026-12-16**
(HTTP 402 `DEPLOYMENT_DISABLED`, tanpa arsip Wayback) — banding visual hari ini
mustahil, fidelitas bertumpu parameter terukur saat situs hidup. Demo dibangun ulang
gelombang referensi 1 (adegan khas 18/18 item, mosaik 15, batch 48 + sentinel,
judul kartu dihapus, brand netral); banding lengkap di
`docs/screenshots/referensi-gelombang1/astra-gallery/BANDING.md`. Catatan ketegangan:
entri katalog lama melarang menyalin identitas visualnya untuk platform Maringai — larangan
itu tetap berlaku untuk platform; demo deep-dive ini adalah rekreasi referensi berlabel
jelas untuk mempelajari polanya, bukan identitas crawler-skill-library.

## Sumber yang benar-benar dibuka

- [VERIFIED] 2026-12-15 (analisis awal, `work/ASTRA-ANALYSIS.md`): https://gpt6-3-library.vercel.app/
  HTTP 200, Server Vercel, HTML statis 23.320 byte (CSS/JS inline + `js/follow.js`),
  `data.json` 346.357 byte, `av.json` 954.345 byte (avatar base64). Footer situs:
  "Unofficial gallery of public X posts. Videos and prompts belong to their authors;
  each card links to the original post."
- [VERIFIED] 2026-12-16 (gelombang referensi 1): situs **mati** — `curl` HTTP 402,
  `X-Vercel-Error: DEPLOYMENT_DISABLED`, body 78 byte; `data.json` juga 402;
  Wayback tanpa snapshot. Bukti: `docs/screenshots/referensi-gelombang1/astra-gallery/`.
- [VERIFIED] 2026-12-15 (deep dive ini): halaman yang sama dibuka ulang — judul "Astra
  Gallery", teks hero dan terminal `codex --model gpt-6.3-astra` sama; `data.json` dibuka
  ulang — `meta.updated = 2026-12-13`, `count = 528`, item teratas sama urutannya
  (OpenAI launch video 18.887.854 views). Data tidak berubah sejak analisis awal.
- [GUESS — tidak terverifikasi] Keberadaan/klaim model "GPT-6.3 Astra", angka views/likes
  dari X, dan klaim waktu bangun penulis ("1j11m", "50 menit", "7 jam") adalah klaim
  situs/penulis, bukan fakta terverifikasi di sini.

## Bahan persis — isi galeri terukur

- 528 item, 366 penulis, posting 2026-12-05 s.d. 2026-12-13 [VERIFIED dari data.json].
- Kategori: Motion 269, Games 165, Ads 47, Other 42, Web 5.
- Hanya **35/528 (6,6%) punya prompt**: 19 dari postingan, 15 dari thread penulis, 1 dari
  halaman tertaut. Median prompt 161 karakter, maks 3.328.
- 12 tag: Blender 68, Three.js 53, Music 49, Animation 44, Film 38, Simulation 27,
  3D worlds 23, Unreal 15, Website 14, Shaders 13, Unity 6, Video understanding 5.
- Field `tools` terisi 183 item (Blender 37, Three.js 22, Codex 12, dst). Total views
  tercatat 80.153.702, likes 518.171 (angka data situs).
- Per item: id postingan, handle/nama, tanggal, kategori/subkategori, judul, deskripsi,
  prompt + sumber prompt (`ps`), URL video, durasi (527 item, 3–1.617,5 dtk), dimensi,
  views, likes, tools, tag, segmen klip preview (`vc`), sprite poster (`sp`).

## Prompt penulis yang dibagikan (pendek, berkredit)

Hanya prompt yang penulis bagikan di postingan/thread-nya, dikutip pendek dengan kredit;
prompt panjang diringkas. Dua yang dipakai di demo:

- @skirano (Pietro Schirano, dari thread, 663.823 views): "Build me a granturismo like
  game, incredible graphics, use blender for all the assets. Your task is not just to
  reproduce the current state of the art, but to surpass it."
- @TokenGremlin (dari thread, 1.758.395 views; kutipan dipotong di demo): "Build a
  beautiful third-person 3D cycling game in Three.js, featuring endless sunflower fields,
  lush rolling green hills, winding dirt paths, towering power lines, and a majestic
  floating castle island in the sky." (aslinya berlanjut soal estetika Ghibli, awan
  volumetrik, fisika sepeda, jubah merah — diringkas di sini, bukan disalin penuh.)

Pola prompt yang layak dipelajari [LIKELY dari dua contoh + median 161 karakter]: prompt
yang dibagikan cenderung satu paragraf padat — genre + stack (Three.js/Blender) + daftar
elemen visual konkret + satu tuntutan mutu ("surpass it", "immersive, explorable"). Bukan
spesifikasi teknis panjang.

## Parameter terukur (dari CSS/JS inline situs, analisis 2026-12-15)

- Header sticky 60px, latar `color-mix(bg 88%)` + blur 12px, border bawah 1px; logo 28px
  radius 7; pill "Updated {tanggal}" + "Browse on X". Kontainer maks 1240px, padding 20px.
- Hero grid `1fr / 1.25fr` gap 16px; kartu intro radius 22 padding 40×38; H1 46px/1.04
  ls −0,02em; statistik angka 26px; search 46px radius 14 + kbd `/`; kartu fitur gradien
  160deg lav→peri→blue min-height 400, logo 64, H2 32, terminal mono, mosaik 15 thumbnail
  sprite 3 kolom 16:9 rotasi −4deg scale 1.16 terpotong tepi.
- Warna token `light-dark()`: bg `#ffffff/#0d0d0d`, ink `#0d0d0d/#f3f3f3`, muted
  `#6b6b6b/#9a9a9a`, line `#e7e7e7/#262626`, soft `#f4f4f4/#171717`, chip
  `#f2f2f2/#1c1c1c`, card `#fafafa/#141414`; aksen `--blue #3941ff`, `--peri #7a9dff`,
  `--lav #b1a7ff`; badge Prompt gradien 90deg lav→blue. Praktiknya tema terang
  (`color-scheme:light`, tanpa toggle).
- Tipografi: Inter Tight 400/500/600 (heading/brand/stat), Inter 400/500/600 body
  15px/1.55, Geist Mono 400/500 (terminal/durasi/views/prompt/kbd). Judul modal 22px,
  meta kartu 13,5px.
- Radius: hero/modal 22/20, tile & kotak prompt 14, search 14, chip/pill/select/badge 999,
  tombol ikon 10, durasi/kbd 6. Chip tinggi 34 padding 0 13 gap 8. Bayangan hanya elemen
  melayang (modal `0 30px 80px rgba(0,0,0,.35)`).
- Grid `repeat(auto-fill,minmax(250px,1fr))` gap 20×16; tile 16:9, badge durasi mono 11px
  latar hitam 60%; meta avatar 22 bulat + @handle ellipsis + views mono + badge "Prompt"
  bila ada. Judul item tidak tampil di kartu aslinya (hanya aria-label/modal) — demo
  menambahkan baris judul terpotong sebagai perbaikan tercatat.
- Paginasi batch 48 (`PAGE=48`) + IntersectionObserver sentinel rootMargin 600px;
  preview video lazy rootMargin 200px, segmen loop, poster sprite 6×4; toggle
  "Pause previews" tersimpan localStorage; transisi opacity preview 0,25s.
- Search substring case-insensitive (judul+deskripsi+prompt+handle+nama+subkategori+
  tools+tag), debounce 150ms, shortcut `/`; filter kategori single + tag single + toggle
  with-prompt, semua AND, hitungan chip total global (bukan hasil terfilter); sort
  views (default)/terbaru/likes; keadaan filter tidak masuk URL.
- Modal `<dialog>` native, backdrop blur 3px, inset 4vh/4vw radius 20, grid
  `1.6fr/minmax(300px,1fr)`; kiri stage hitam video + tautan postingan asli; kanan sidebar
  scroll: penulis, judul 22, chip tag, kotak prompt (header provenance + Copy, `<pre>`
  mono maks 340px, atau pernyataan tidak ada prompt), deskripsi, key-value
  (Model/Views/Likes/Posted/Length/Also used), posisi "{i} of {n}" + prev/next mengikuti
  hasil filter; deep-link hash `#v{id}`; panah kiri/kanan; Esc/backdrop menutup.
- Copy prompt: clipboard, label "Copied" 1,8 dtk, fallback seleksi + "Selected, press
  Ctrl+C". Empty state dan pesan gagal muat ada. Semua teks data di-escape.
- Responsif ≤900px hero/modal 1 kolom (video maks 44vh); ≤600px H1 34, mosaik sembunyi,
  grid 2 kolom, views sembunyi.

## Lisensi

[VERIFIED] Situs menyatakan tidak resmi; video/prompt milik penulis X masing-masing.
Lisensi situs/konten belum terverifikasi → demo tidak menyalin video, thumbnail sprite,
avatar, atau logo Codex; metadata faktual (handle, judul ringkas terjemahan, kategori,
views) ditampilkan dengan atribusi + tautan postingan asli, prompt hanya dua kutipan
pendek berkredit di atas. Pratinjau tile adalah gambar gerak canvas orisinal per kategori.

## Kandidat entri baru gelombang kedua (dari galeri ini — jangan tambah katalog dulu)

Dinilai layak bila: ada bahan/metode yang bisa diteliti lebih dari sekadar klaim video,
dan belum terwakili 61 entri katalog sekarang. Urut prioritas usulan:

1. **Suno MCP + video musik sinkron lirik** (@shotatykr) — pipeline lirik/animasi/edit/
   beat-sync oleh agen + musik/vokal Suno MCP + gambar ChatGPT. Belum ada entri musik
   generatif di katalog; bahan (Suno MCP) bisa diteliti resmi. Risiko: akses/berbayar.
2. **Demoscene 64 KiB assembly ARM** (@0x00B1) — batas ukuran ekstrem sebagai disiplin
   kreatif; metode size-coding bisa didossier dari komunitas demoscene. Unik, belum ada
   padanannya.
3. **Video understanding: membaca tulisan tangan dari suara + gerak pena** (@_wangbooth)
   — kategori Video understanding hanya 5 item; pola inferensi multimodal layak entri
   konsep dengan batas verifikasi ketat.
4. **Rekonstruksi arsitektur hilang di Blender** (@Dimillian, Crystal Palace) — workflow
   referensi sejarah → scene Blender; nyambung ke kekuatan Blender Maringai, beda dari
   entri Blender historis yang ada (video kulkas/MMG).
5. **Game browser one-shot Three.js** (klaster: @theo Slopwater, @mindblown_ai balap
   formula, @TokenGremlin RPG gotik, @norio scene) — satu entri pola "satu prompt → game
   browser playable" dengan prompt @TokenGremlin/@skirano sebagai bahan; jangan per game.
6. **Ilusi optik gerak** (@Elizaveta_ai) — motion design persepsi; bahan kecil, cocok
   entri motion pendek bila sumber tekniknya ditemukan.
7. **Showcase thread sebagai format** (@davis7, 7 bagian) — pola kurasi thread hasil agen;
   nilai lebih ke format publikasi daripada teknik. Prioritas rendah.
8. **Klaim waktu bangun sebagai data** (klaster "50 menit/1j11m/7 jam") — bukan entri
   teknik; layak catatan metodologi verifikasi klaim agen bila gelombang kedua butuh
   entri kritis. Prioritas rendah.

Yang **tidak** diusulkan: entri per penulis viral tanpa metode (destruction game, desa
Naruto, game Spider-Man — IP pihak ketiga + tanpa prompt/bahan), dan entri model
"GPT-6.3 Astra" itu sendiri selama klaimnya belum terverifikasi dari sumber resmi OpenAI.

## Yang tidak terverifikasi

- Perilaku runtime aktual (kelancaran preview, popup follow `js/follow.js`) disimpulkan
  dari kode [LIKELY]; tidak dioperasikan di browser live sesi ini.
- 510 item di luar sampel demo tidak dibaca satu-satu; agregat dari analisis data.json.
- Judul/deskripsi demo adalah terjemahan ringkas Indonesia dari metadata Inggris situs;
  angka views/likes/durasi/tanggal persis data.

## Deviasi dari 1:1 + alasan

1. Sampel 18/528 item (yang metadata-nya benar-benar terbaca sesi ini + analisis awal);
   hitungan chip tetap total galeri penuh dan dinyatakan begitu di hero. Batch 48 +
   sentinel seperti asli (sampel tampil semua).
2. Pratinjau canvas orisinal per kategori menggantikan poster sprite + segmen video
   penulis. Alasan lisensi: video/thumbnail milik penulis.
3. Judul kartu kini **tidak** ditampilkan, sama seperti aslinya (demo lama menampilkannya;
   dihapus di pembangunan ulang 2026-12-16 demi 1:1; rekomendasi judul untuk platform
   Maringai tetap berlaku di skill, bukan di demo referensi).
4. Teks UI Bahasa Indonesia; terminal dan prompt kutipan tetap bahasa asli. Popup follow
   tidak direkreasi (gangguan, bukan pola). Logo Codex diganti tile `>_`.
5. Modal stage menampilkan pratinjau orisinal + tautan postingan asli, bukan memutar
   video X. Deep-link `#v{id}`, prev/next, copy provenance, pause previews dipertahankan.

## Status fidelitas

**1:1 dengan deviasi tercatat** — pola galeri/filter/detail/salin prompt direkreasi dari
parameter terukur; konten sampel berlisensi aman dan beratribusi.
