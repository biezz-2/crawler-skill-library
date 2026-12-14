# Dossier: remotion-for-codex

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(workflow studio/caption/render direkreasi interaktif di browser dari isi
skill persis; bukan Remotion Studio asli dan tidak merender MP4 — render
disimulasikan per frame; screenshot perbandingan di luar cakupan tugas ini).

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
