# QA Anti-Slop — Audit Semua Demo

Tanggal: 2026-12-15 · Cakupan: 61 file `demos/*/index.html` (1.229.994 byte) · Auditor: subagent QA 19/20

## Vonis

Korpus bersih dari slop nyata. Nol Lorem/placeholder copy, nol percakapan template AI, nol JS parse error, nol id duplikat asli, nol overflow mobile yang jelas dari CSS. Hampir semua hit pola generik ternyata kontekstual: contoh "sebelum" yang sengaja dilabeli buruk, komponen gradien/glass yang memang produknya, atau klaim 1:1 yang disertai catatan deviasi. Hanya 2 cacat nyata ditemukan dan keduanya sudah diperbaiki (2 file). Demo yang sudah spesifik tidak dirombak.

## Metode

1. **Scan programatis 61/61 file** (3 pass regex terpisah):
   - Pola slop: `lorem ipsum`, placeholder/dummy/TODO/TBD/coming soon, frasa generik EN (`welcome to`, `learn more`, `elevate your`, `unlock the power`, `cutting-edge`, `seamless experience`, dll.), frasa template AI ID (`sebagai AI`, `berikut adalah`, `tentu saja`, `semoga membantu`, `di era digital`, dll.), klaim `1:1`/`sama persis`/`pixel-perfect`, glow (`box-shadow 0 0 ≥24px`), dot-grid (`radial-gradient` titik 1px), gradien violet (`#7c3aed/#8b5cf6/#a855f7/#6366f1/#818cf8`/violet/purple), kata `bento`, `backdrop-filter`, jumlah gradien per file, emoji ≥8.
   - Struktur: viewport, `<title>`, `lang`, alt gambar, `href="#"`/`javascript:`, `alert(`, disclaimer/penanda rekonstruksi, `:focus`, `outline:none`, `prefers-reduced-motion` bila ada animasi.
   - Overflow mobile dari CSS: `width`/`min-width` tetap >390px, jumlah kolom grid px >390, `minmax(>390px)`, `100vw`, `white-space:nowrap` tanpa overflow, `<pre>`/`<table>` tanpa wrap/overflow, atribut `width` canvas/img/svg >390 tanpa CSS fluid, ada/tidaknya `@media`.
   - Teks sangat kecil: `font`/`font-size` <10px dan =10px; font body <14px.
   - Integritas: id duplikat (regex ketat `(?<![-\w])id=`, isi `<pre>` ter-escape dikeluarkan), referensi lokal `href`/`src` yang file-nya tidak ada, anchor `#…` tanpa target, `getElementById`/`querySelector('#…')` tanpa id di HTML.
2. **JS parse check**: 62 skrip inline diekstrak dan dicek `node --check` (`.mjs` bila ada `import`/`export`).
3. **Sampling baca manual**: demo tertipis (maxxkit-16-modul, premium-3d-website-recordmee, simone-canc-ai-influencer-workflow, recreate-animation-page-astra), semua slug dengan hit gradien/glow/dot-grid/bento (taste-skill-leonxlnx, cult-ui, magic-ui, 21st-dev, figma-motion-plugin), semua slug fixed-width/grid-px (antigravity-nano-banana-3, astra-gallery, enterprise-skills-lounchpad, remotion-for-codex), badge 1:1 (game-studio-plugin, remotion, shap-e), dan 13 slug tanpa disclaimer terdeteksi (footer/title dicek satu per satu).

Batas metode: statis + sampling, tanpa render browser/screenshot (sesuai tugas). Overflow yang hanya muncul dari konten dinamis JS atau font eksternal tidak tertangkap; lihat sisa risiko.

## Hitungan (sebelum perbaikan)

| Cek | Hasil |
|---|---|
| Lorem ipsum / dummy / TODO / TBD / coming soon | **0 file** |
| Percakapan/frasa template AI (ID+EN) | **0 file** (frasa generik EN hanya di contoh "sebelum" taste + label UI asli apps-sdk/openai-fm) |
| JS parse error | **0 / 62 skrip** |
| Id duplikat asli | **0** (2 hit awal false positive: `data-id=` figma-motion-plugin, id di dalam `<pre>` ter-escape hyperframes) |
| Referensi lokal rusak / anchor mati / getElementById hilang | **0** (1 hit `${p.img}` adalah template literal) |
| `href="#"`, `alert(`, gambar tanpa alt, tanpa viewport/title/lang-id | **0** |
| Overflow mobile jelas dari CSS | **0** (lihat per-slug: semua fixed-width/grid punya overflow-auto, media collapse, atau disembunyikan ≤600px) |
| Font <10px | 1 file (remotion, `clamp(9px,…)` ×2) → **diperbaiki** |
| Animasi tanpa `prefers-reduced-motion` | 1 file (sora-sample-app) → **diperbaiki** |
| Font tepat 10px | 16 file, semuanya label mono uppercase/badge/inisial avatar — bukan body text |
| Kata "placeholder" | 14 file, semuanya atribut `placeholder=` input atau kalimat anti-placeholder (codex-cli, hist-skill-prompt-tuner) |
| Klaim "1:1" | 11 file: 3 badge "1:1 dengan deviasi tercatat" + catatan deviasi, sisanya rasio gambar/aspek, kutipan aturan, atau sintaks filtergraph (ffmpeg) |
| Gradien violet | 3 file: taste (lapisan "sebelum" yang dilabeli melanggar), cult-ui & 21st-dev (komponen gradien memang produknya) |
| Dot-grid | 2 file: figma-motion-plugin (kanvas Figma), magic-ui (komponen DotPattern) — keduanya subjek demo |
| Glow blur ≥24px | 0 file (3 hit awal false positive regex) |
| `bento` | 3 file: hist-wahadesk-spot-v1-v2 (layout spot asli), hist-skill-motion-design-studio & taste (disebut sebagai slop yang dilarang) |
| `backdrop-filter` | 9 file, glass pada UI produk yang direkreasi (dock/dialog/sidebar), bukan dekorasi hero |
| Tanpa `:focus` kustom | 25 file — outline bawaan browser tetap ada (tidak ada `outline:none` di file-file ini; 9 file ber-`outline:none` semuanya punya pengganti `:focus`) |
| Tanpa disclaimer terdeteksi regex | 13 file — sampling: title/footer tetap menandai demo/histori/sumber (mis. "demo deep dive", "Parameter dari docs"), hanya redaksinya beda |
| Tanpa `@media` | 1 file (whisper) — layout fluid `auto-fit minmax(150px,1fr)` + flex-wrap, aman di 390px |
| CDN eksternal | 10 file — disengaja per keputusan deep dive (stack/material asli) |
| Gambar eksternal | 2 file recordmee (ikon SVG jsdelivr, `alt=""` dekoratif di samping label teks) |

## Temuan per slug

Hanya slug dengan hit yang perlu penjelasan; slug lain bersih di semua cek di atas.

- **21st-dev** — conic-gradient violet + backdrop-filter: komponen katalog (dock/shader) memang subjeknya. `100vw` hanya `calc(100vw - 32px)` dialog/toast. Bukan slop.
- **3d-website-dev-recordmee / premium-3d-website-recordmee** — 4 ikon eksternal jsdelivr per file, alt kosong dekoratif. Risiko: offline ikon hilang, label teks tetap ada.
- **antigravity-nano-banana-3** — `.pipe{min-width:760px}` di dalam `.canvas{overflow-x:auto}`: scroll horizontal disengaja untuk diagram pipa. Ikon emoji per node (💡🖼🎬✂️🚀) — ringan, tapi diagramnya spesifik dan jujur soal repo yang belum terverifikasi.
- **apps-sdk-examples** — "Learn more" label kartu asli; "1:1" = terjemahan kelas Tailwind + rasio gambar. `min-width:640px` hanya breakpoint `@media`.
- **astra-gallery** — `.mosaic{width:420px}` disembunyikan `@media(max-width:600px)`. Aman.
- **codex-cli / codex-plugins / astra-gallery / demon-ugc-kit / fern-style-kit / linus-scales-video-workflow / magic-ui / maxxkit-16-modul / shadcn-ui / simone-canc-ai-influencer-workflow / sora-sample-app / speech-skill / hist-skill-prompt-tuner** — "placeholder" = atribut input berlabel aria atau penegasan anti-placeholder. Bukan teks pengisi.
- **cult-ui** — 17 gradien + violet + glass: pustaka komponen efek, memang produknya; parameter preset spesifik.
- **enterprise-skills-lounchpad** — grid `210px 1fr 300px` collapse 1 kolom ≤1020px; kolom tabel disembunyikan ≤560px.
- **ffmpeg** — `<pre>` perintah `pre-wrap + break-all`. Klaim 1:1 dibatasi eksplisit ke sintaks filtergraph.
- **figma-motion-plugin** — dot-grid kanvas Figma; grid `230px 1fr 380px` collapse ≤1080px; "id duplikat" false positive `data-id`.
- **game-studio-plugin / remotion / shap-e** — badge "1:1 dengan deviasi tercatat" + catatan deviasi/atribusi di halaman. Jujur, tapi redaksi "1:1 dengan deviasi" kontradiktif secara harfiah — lihat sisa risiko.
- **hist-prompt-maringai-v1** — "1:1/sama persis" adalah kutipan aturan kerja pengguna sendiri.
- **hist-skill-motion-design-studio / taste-skill-leonxlnx** — bento/glow/dot-grid/violet/"Elevate Your Coffee Experience ✨"/"Learn More" tampil sebagai contoh buruk berlabel ("sebelum", "slop"), lengkap dengan versi sesudah yang spesifik (jam, harga, jumlah kursi). Ini anti-slop yang benar, jangan dihapus.
- **hist-wahadesk-spot-v1-v2** — `.bento` layout spot video asli, bukan bento generik.
- **hyperframes** — id "duplikat" hanya di contoh kode `<pre>` ter-escape.
- **lottiefiles-motion-design-skill** — `<table>` 2 kolom `width:100%`, aman mobile.
- **magic-ui** — 15 gradien + dot pattern: komponen yang didemokan.
- **openai-fm** — "welcome to" di naskah suara contoh; `min-width` besar hanya breakpoint. **openai-fm-repo** — tanpa disclaimer regex, tapi title "Peta Arsitektur Repo" + snippet asli.
- **react-bits / animate-ui / three-js / speech-skill / impeccable / codex-plugins / hist-*** (13 slug tanpa disclaimer regex) — sampling footer/title: semua menandai diri demo/histori/sumber; tidak ada yang mengaku produk resmi.
- **recreate-animation-page-astra** — canvas `max-width:none` di dalam `.clip{overflow:hidden}`: teknik comparison slider yang benar.
- **remotion** — **diperbaiki**: label stage `clamp(9px,1.1vw,12px)` ×2 → minimum 10px.
- **remotion-for-codex** — grid `250px 1fr 330px` → 2 kolom ≤1020px → 1 kolom ≤680px.
- **shadcn-ui** — `100vw` hanya `min(356px,calc(100vw - …))` toast.
- **sora-sample-app** — **diperbaiki**: satu-satunya file beranimasi CSS (spinner + transisi) tanpa `prefers-reduced-motion`. UI Inggris ("Your generations") adalah rekreasi UI aplikasi aslinya.
- **uizze** — "implementasi 1:1" adalah deskripsi kategori direktori, bukan klaim demo ini.
- **whisper** — tanpa `@media` tapi fluid penuh; `<pre>` `pre-wrap`.
- **Bersih total tanpa hit** (antara lain): gpt-astra-motion-studio-course, gsap, hatch-pet-skill, hist-blender-*, hist-kulkas-video, hist-sam-ai-ugc-test, hist-skill-d3motion-pro, hist-skill-operator-briefing, hist-skill-trading-bot-observers, hist-vandanar-recreate, hist-wahadesk-spot-v3-desain, imagegen-skill, motion-motiondivision, outclass, thinkui, dan slug lain yang tidak disebut di atas.

## Yang diperbaiki (2 file)

1. `demos/sora-sample-app/index.html` — tambah `@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}` mengikuti pola file lain.
2. `demos/remotion/index.html` — `clamp(9px,1.1vw,12px)` → `clamp(10px,1.1vw,12px)` pada `.stage .meta` dan `#angka span` (satu-satunya teks <10px di korpus).

Verifikasi ulang setelah perbaikan: scan yang sama → font <10px = 0, animasi tanpa reduced-motion = 0, JS parse error tetap 0/62, id duplikat asli tetap 0. Tidak ada perubahan catalog/screenshot/git.

## Sisa risiko

- **Tanpa render nyata**: overflow dari konten dinamis (judul panjang hasil JS, tabel data), font CDN yang gagal muat, dan kontras warna tidak terverifikasi visual di audit ini. Screenshot per demo sudah ada dari gelombang sebelumnya, tapi QA ini tidak membukanya (sesuai tugas).
- **Redaksi badge "1:1 dengan deviasi tercatat"** (game-studio-plugin, remotion, shap-e): isinya jujur dan deviasi dicatat, tapi frasanya bisa dibaca sebagai klaim 1:1. Keputusan mengganti taksonomi badge ada di pemilik deep dive, bukan diubah sepihak di sini.
- **Label 10px** di 16 file: terbaca sebagai kicker/badge mono, tapi di layar kecil + kontras muted bisa terasa mungil. Menaikkan semuanya menyentuh 16 file untuk cacat yang belum terbukti — ditahan.
- **25 file tanpa `:focus` kustom**: bergantung outline bawaan browser; fungsional, tidak konsisten secara visual.
- **Ketergantungan CDN** (10 file) dan ikon eksternal recordmee: offline = demo terdegradasi. Ini konsekuensi keputusan "material/stack asli", dicatat bukan diperbaiki.
- **Emoji ikon** di antigravity-nano-banana-3 (dan contoh "sebelum" taste yang memang sengaja): satu-satunya sisa rasa generik, dampaknya kecil karena konten di sekitarnya spesifik.
