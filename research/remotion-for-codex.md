# Dossier: remotion-for-codex

Tanggal riset: 2026-12-15, dibangun ulang gelombang 1 video 2026-12-16.
Status fidelitas: **1:1 dengan deviasi tercatat** (workflow Codex→Studio
direkreasi interaktif dari isi skill persis + MP4 contoh lokal dari frame
yang sama; bukan Codex/Remotion Studio asli, tidak menjalankan Node).
Bukti: `docs/screenshots/video-gelombang1/remotion-for-codex/`.

## Sumber yang benar-benar dibuka

- Clone dangkal+sparse `https://github.com/openai/plugins` ke `/tmp/plugins`
  pada 2026-12-15, commit `89a096c0a8e28ea159dac28ce1d2313b2045a5fa`
  (2026-12-14), sparse-checkout `plugins/remotion` + `plugins/hyperframes`
  [VERIFIED].
- `plugins/remotion/.codex-plugin/plugin.json`, `README.md`, dan ke-12
  `skills/*/SKILL.md` dibaca; `remotion-markup`, `remotion-captions`
  (+`display-captions.md`), `remotion-create` (+`video-layout.md`),
  `remotion-interactivity`, `remotion-studio`, `remotion-render` dibaca
  lebih dalam [VERIFIED].
- URL katalog: https://github.com/openai/plugins/tree/main/plugins/remotion

## Bahan persis + bukti

Manifest plugin [VERIFIED dari plugin.json]: nama `remotion`, versi `1.0.7`,
penulis Remotion (`hi@remotion.dev`, https://remotion.dev), lisensi `MIT`,
brandColor `#0B84F3` / dark `#0C85F4`, kategori Creativity, kapabilitas
Read+Write, shortDescription "Make videos agentically", defaultPrompt:
"Create an animated chart with 5 bars", "Make an animated call-to-action
subscribe button for our YouTube channel", "Use Remotion to add captions
and audio to a video composition." README plugin hanya: "@remotion/codex-plugin
— This is an internal package and has no documentation." [VERIFIED].

12 skill, semuanya `version: 4.0.506` di frontmatter [VERIFIED]:

| Skill | Deskripsi frontmatter | Isi kunci terverifikasi |
|---|---|---|
| remotion-best-practices | Router for all Remotion skills | Router: petakan niat → skill lain; troubleshooting Codex: `npx remotion studio --no-open`, fallback `--webpack-poll 1000` bila EMFILE |
| remotion-create | Create a new Remotion video | Scaffold `npx create-video@latest --yes --blank --no-tailwind my-video` lalu `npm i`; preview studio default; render hanya bila user eksplisit minta |
| remotion-markup | Content, animation and effects best practices | Animasi via `useCurrentFrame()` + `interpolate()` inline di style; CSS transition/animation & Tailwind animation TIDAK render benar; `Easing.bezier/spring`; properti `scale/translate/rotate` bukan `transform`; aset di `public/` + `staticFile()`; `<Video>/<Audio>` dari `@remotion/media`; 26 file referensi (3d, audio, transitions, lottie, sfx, voiceover, dll.) |
| remotion-captions | Transcribing, displaying and animating captions | Caption wajib JSON tipe `Caption {text,startMs,endMs,timestampMs,confidence}` dari `@remotion/captions`; transkrip/display/import SRT terpisah |
| remotion-interactivity | Structure Remotion markup for interactivity | `Interactive.*` + prop `name` deskriptif, teks inline, style inline polos (tanpa spread/konstanta/math), `interpolate()` inline → Studio bisa select/drag/resize/edit keyframe & tulis balik ke kode |
| remotion-maps | Remotion Map animation knowledge | Pilih tepat satu teknik: static map (`<Img>` satelit), Mapbox (butuh key, globe+3D), MapLibre (gratis tanpa key), MapTiler, CesiumJS (flythrough terrain) |
| remotion-multimedia | Interacting with Mediabunny | Mediabunny di browser: durasi audio, dimensi & durasi video |
| remotion-render | Export a Remotion video | `npx remotion render`, still `npx remotion still`, video transparan |
| remotion-saas | Build an app with Remotion | Template/framework, `<Player>`, render Lambda/Vercel/Cloudflare/Express/client-side, Vue/Angular/Svelte |
| remotion-studio | Preview a Remotion video | `npx remotion studio --no-open`; flag `--log`, `--port`, `--force-new`; URL komposisi `/[composition-id]` |
| remotion-docs | Search Remotion documentation | Cari via Algolia, ambil halaman docs sebagai Markdown dengan sufiks `.md`; implementasi dari docs terkini, bukan hafalan API |
| remotion-upgrade | Upgrade Remotion, and related packages | `npx remotion upgrade` bila `@remotion/cli` ada; manual: samakan semua `remotion`/`@remotion/*` ke satu versi + Mediabunny kompatibel; `npx skills update … --yes` |

Catatan struktur [VERIFIED]: `remotion-best-practices/` juga memuat salinan
subfolder 11 skill lain sebagai `REFERENCE.md` (router menaut ke sana);
folder skill tingkat atas adalah salinan mandiri. Isi keduanya nyaris sama,
tidak identik byte-per-byte (mis. display-captions.md berbeda).

## Parameter terukur

- Caption gaya TikTok [VERIFIED display-captions.md]: `createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1200})` — 1200 ms = contoh `SWITCH_CAPTIONS_EVERY_MS`; tiap page jadi `<Sequence from={(startMs/1000)*fps} durationInFrames>`; highlight kata aktif contoh `HIGHLIGHT_COLOR = "#39E508"`, fontSize contoh 80 bold, `whiteSpace:"pre"` (spasi di awal token dipertahankan), fetch JSON ditahan `useDelayRender()`.
- Contoh markup [VERIFIED]: fade `interpolate(frame,[0,2*fps],[0,1],{extrapolateLeft/Right:"clamp",easing:Easing.bezier(0.16,1,0.3,1)})`; spring `Easing.spring({damping:200})`, scale pakai `output:'perceptual-scale'`; contoh scene Title fontSize 88, Subtitle 32, timing 1–2 dtk masuk, 8–10 dtk keluar.
- Layout video [VERIFIED video-layout.md]: komposisi lebar 1080px → teks kunci ≥80px dari sisi, ≥100px atas/bawah; headline utama ≥84px, teks pendukung penting ≥44px; skala mengikuti lebar komposisi. Satu fokus per scene, tanpa elemen redundan.
- `from` / `durationInFrames` / `trimBefore` dalam frame (mis. `from={1*fps}`) [VERIFIED markup].

## Lisensi

- plugin.json menyatakan `license: "MIT"` untuk plugin ini [VERIFIED];
  repo openai/plugins secara keseluruhan tidak punya file LICENSE di root
  pada sparse-checkout ini [VERIFIED sebatas yang ter-checkout].
- Lisensi Remotion itu sendiri terpisah dari skill/plugin — syaratnya di
  https://www.remotion.dev/terms (ditaut dari plugin.json); tidak dibaca
  penuh dalam riset ini, jangan klaim bebas untuk semua pemakaian komersial
  [LIKELY perlu lisensi perusahaan untuk tim besar — belum diverifikasi].
- Demo ini tidak menyalin aset logo/ikon plugin; hanya nama, warna brand
  `#0B84F3`, perintah CLI, dan parameter di atas dengan atribusi.

## Yang tidak terverifikasi

- Perilaku Remotion Studio asli (UI persis, panel) tidak dibuka — demo
  adalah rekonstruksi workflow dari teks skill, bukan salinan UI Studio.
- 26 referensi markup + teknik maps tidak dibaca satu per satu; hanya
  daftar + SKILL.md induknya.
- Harga/lisensi komersial Remotion saat ini.

## Deviasi dari 1:1 + alasan

1. Tidak ada React/Remotion asli di demo (satu file HTML): komposisi
   digambar ulang dengan JS frame-driven yang meniru kontrak
   `useCurrentFrame`+`interpolate`+bezier(0.16,1,0.3,1) persis, scrubber
   frame 0–179 @30fps. Alasan: demo harus jalan offline tanpa build.
2. Render disimulasikan (progres per frame + log perintah persis), tidak
   menghasilkan MP4. Alasan: tanpa Node/Chromium render di halaman statis.
3. Caption memakai data `Caption[]` contoh buatan sendiri (Indonesia),
   digrouping 1200 ms dan highlight `#39E508` sesuai contoh skill.
4. Teks UI Bahasa Indonesia; nama skill/perintah/defaultPrompt tetap asli.

## Atribusi

Plugin Remotion untuk Codex oleh Remotion — https://remotion.dev —
sumber: https://github.com/openai/plugins/tree/main/plugins/remotion

## Gelombang 1 video (2026-12-16): bangun ulang demo

### Sumber dibuka ulang

- Clone sparse `openai/plugins` commit `b81fd9eb0c96f5cfa06cab4479560bdec4c52592`
  (2026-12-14) [VERIFIED]; `plugin.json` v1.0.7, README persis sama,
  `remotion-best-practices/create/studio/render/markup` +
  `remotion-captions/display-captions.md` + `video-layout.md` dibaca ulang
  sebagai teks (clone terflag execution-risk: tidak ada kode/git yang
  dijalankan di dalamnya).
- `github.com/openai/plugins/tree/main/plugins/remotion` dan
  `remotion.dev/docs/agents/codex-plugin` dibuka via fetch [VERIFIED]:
  plugin Codex di ChatGPT desktop app, pakai `$remotion` di prompt.
- Screenshot situs langsung terhalang `ERR_TUNNEL_CONNECTION_FAILED` di
  Chromium headless VM; bukti sumber = panel teks terverifikasi
  `sumber-panel.png` (dinyatakan di panel), bukan screenshot situs.

### Vonis demo lama: AI slop sebagian

Isi/parameter akurat (frame-driven, caption 1200 ms/#39E508, 12 skill),
tetapi permukaannya dashboard generik 3 kartu: gradien panggung, pill
komposisi, emoji lonceng, tanpa thread/composer Codex, tanpa editor/diff,
render pura-pura. Cacat visual: pill caption menimpa label bulan Jan–Apr
dan label safe-area (`demo-lama.png`).

### Demo baru (`demos/remotion-for-codex/index.html`)

Dua permukaan workflow persis sumber: (1) thread Codex — kartu plugin
(nama/shortDescription/brand/kapabilitas dari plugin.json), 3 defaultPrompt
verbatim dengan `$remotion`, daftar 12 skill yang bisa diklik (deskripsi +
perintah persis SKILL.md), composer bebas; klik prompt menjalankan urutan
agen: muat router → scaffold `create-video --yes --blank --no-tailwind` →
edit `src/Root.tsx` + file komposisi (diff +/−) → `npx remotion studio
--no-open` → URL `localhost:3000/[composition-id]` dibuka di browser
bawaan. (2) Remotion Studio — sidebar Compositions (3 komposisi dari 3
defaultPrompt, 1280×720·30fps·180f), kanvas frame-driven
(`interpolate`+bezier(0.16,1,0.3,1), stagger batang 12 frame, caption page
1200 ms highlight #39E508, safe area 80/100px @1080), timeline
Scene/Captions/Audio + playhead, transport spasi/←/→/scrub, tab Code
(markup `Interactive.Div name="Title"` persis pola skill, judul bisa diedit
dan tulis-balik ke kanvas), klik judul = seleksi elemen Interactive.
Render hanya lewat follow-up eksplisit "Render it to MP4" → progres per
frame `npx remotion render` → kartu hasil memutar `example.mp4` lokal.
Still: `npx remotion still [id] --scale=0.25 --frame=30`.

### MP4 contoh lokal

`demos/remotion-for-codex/example.mp4` (+`poster.jpg`): 1280×720, 30 fps,
180 frame, 6,0 dtk, H.264, 104.798 byte [VERIFIED ffprobe]. Dirender
ffmpeg dari frame PIL dengan parameter animasi/caption yang sama persis
dengan komposisi demo — dinyatakan di halaman bukan output Remotion asli.
Frame 90 diperiksa visual (`frame-mp4-90.png`): batang/label/caption
tidak saling menimpa.

### Verifikasi

- Screenshot desktop 1440×900 (awal, workflow caption selesai, Studio
  frame 120, CaptionedVideo f60, SubscribeCTA f90, Code, render) +
  mobile 390×844 (thread + Studio) di folder bukti; lembar `banding.png`
  (sumber vs demo lama vs hasil vs frame MP4).
- Overflow horizontal 0 [VERIFIED via `?test=1`]: desktop, mobile thread,
  mobile Studio.
- JS `node --check` lolos; workflow diuji end-to-end via `?auto=caption`
  (tool row selesai, Studio terbuka, autoplay).
- `scripts/validate.py` OK 0 error (16 peringatan lama); 22 unit test OK.
- `demos/remotion-for-codex/screenshot.png` diperbarui via
  `demo_screenshots.py`. `data/catalog.json` tidak diubah (saran di bawah),
  tidak push/deploy.

### Deviasi tersisa + saran fidelitas

1. Bukan Codex/Studio asli: tidak ada Node, scaffold/render disimulasikan
   urutannya; MP4 dari ffmpeg, bukan `remotion render`. Naik kelas hanya
   bila proyek Remotion asli dijalankan dan frame-nya dibandingkan.
2. Logo/ikon plugin tidak disalin (huruf R di kotak brand #0B84F3);
   aset ada di `.codex-plugin/assets/` sumber bila lisensi pemakaian
   ikon diputuskan boleh.
3. Data grafik/caption contoh buatan sendiri (Indonesia); parameter
   timing/highlight persis skill.
4. Saran katalog (tidak diterapkan): `example_video` →
   `demos/remotion-for-codex/example.mp4`; `license` bisa diperjelas
   "MIT (plugin, menurut plugin.json); lisensi Remotion terpisah";
   fidelitas tetap "1:1 dengan deviasi tercatat".
