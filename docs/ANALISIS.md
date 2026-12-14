# Analisis: Astra Gallery, 3 kategori tautan, histori, dan prioritas

Tanggal: 2026-12-15 WIB. Label: [VERIFIED] terbukti dari fetch/file,
[LIKELY] inferensi kuat, [GUESS] dugaan — jangan jadikan dasar keputusan.

## 1. Astra Gallery (referensi) — https://gpt6-3-library.vercel.app/

[VERIFIED] HTTP 200 di Vercel; bukan SPA framework — HTML statis 23.320 byte
dengan CSS/JS inline, data runtime `data.json` (346.357 byte) + `av.json`
avatar base64 (954.345 byte). Isi terukur: 528 item per 2026-12-13, 366
penulis; Motion 269, Games 165, Ads 47, Other 42, Web 5; 12 tag (Blender 68,
Three.js 53 teratas). Hanya 35/528 item (6,6%) yang punya prompt — janji
"copy prompt" jauh lebih besar dari kelengkapannya. Footer situs menyatakan
galeri unofficial, konten milik penulis X. Klaim model "GPT-6.3 Astra" dan
angka views tidak diverifikasi.

Pola kuat yang diadopsi (pola, bukan rupa):
- Header ringkas + hero berisi statistik bermakna + search besar ber-shortcut `/`.
- Chip facet kategori/tag berhitungan, sort, grid kartu, klik kartu -> detail.
- Kotak copy berlabel provenance; deep-link detail; empty state yang jelas.

Kelemahan yang sengaja dihindari di platform ini:
- Tanpa lisensi/status verifikasi per item -> di sini setiap entri punya
  `verification` + `license` eksplisit, partial ditandai, bukan disembunyikan.
- Judul tidak tampil di kartu -> kartu di sini berjudul + deskripsi + badge.
- Filter/search/sort tidak masuk URL -> di sini tercermin di hash.
- Sort default views (bias viral) -> sort di sini terverifikasi-dulu/judul/kategori.
- `av.json` 954 KB + autoplay preview massal, reduced-motion tidak menghentikan
  preview -> di sini cover SVG ringan, tanpa autoplay, reduced-motion dihormati.
- Desain tidak disalin: platform ini editorial kertas terang, serif besar,
  aksen per kategori, bahasa Indonesia — bukan gradien lavendel-biru Astra.

## 2. Tiga kategori tautan user (43 unik, bukan 40)

Selisih hitungan: user menyebut 40; per tautan unik ada 43 karena baris
openai.fm berisi 2 tautan dan baris Codex berisi 3. Semua 43 ter-resolve;
42 URL tujuan HTTP 200 pada link-check terakhir, openai.fm 429 (checkpoint
Vercel, partial), Apps SDK Examples 403 bot-block tetapi repo + lisensi MIT
terverifikasi via GitHub API.

### Video (15) — 8 verified, 7 partial
Tulang punggung produksi yang sudah terbukti lisensinya: FFmpeg (LGPL/GPL),
Whisper (MIT), Sora Sample App (MIT), openai-fm repo (MIT), speech skill
(Apache-2.0), HyperFrames (Apache-2.0 upstream). Remotion lisensi dua tingkat
(periksa syarat komersial). Yang partial adalah kit gerbang unduhan
(Fern/Linus/MaxxKit/Demon/Simone — isi ZIP/modul di balik gerbang belum
diaudit) dan utas Antigravity (daftar 16 repo terpotong, tidak dikarang).

### Motion/3D (10) — 8 verified, 2 partial
GSAP gratis termasuk komersial tetapi bukan MIT (lisensi standar no-charge);
Motion, Shap-E, LottieFiles motion-design-skill, Game Studio MIT; imagegen +
hatch-pet Apache-2.0; Figma Motion ternyata plugin Figma (beta, syarat Figma),
bukan produk mandiri. Dua artikel X Astra partial: judul meta terbaca, isi
artikel tidak terbaca via fetch publik.

### Web/UI (18) — 11 verified, 7 partial
three.js MIT, Codex CLI Apache-2.0, Apps SDK Examples MIT terverifikasi;
mayoritas pustaka komponen (React Bits, Animate UI, Magic UI, Cult UI, 21st,
shadcn/ui) halamannya hidup tetapi lisensi per komponen belum terverifikasi di
sini — periksa sebelum menyalin komponen ke proyek komersial. Recordmee x2 dan
Lounchpad redirect ke root (halaman spesifik tidak tertahan); Taste Skill
tautannya hanya profil Leonxlnx, repo skill spesifik belum teridentifikasi.

## 3. Histori workspace (17 entri, semua verified dari file)

Yang sudah jadi dan bisa langsung dipakai ulang: 7 custom skill
(motion_design_studio, d3motion_pro, video_code_studio 662 katalog,
operator_briefing, mission_lead, prompt_tuner, trading_bot_observers), spot
WahaDesk v1/v2/v3 final, video kulkas Blender final + master bersih, recreate
Vandana, prompt Maringai v1. Proof: motion-design-studio proof render, Sam AI
UGC test. Parsial: MMG (final hanya di biezz-pc, tidak di VM ini).
Video besar tidak disalin ke repo; entri histori menyimpan metadata + path
lokal + cover SVG. Peringatan privasi tercatat: folder recreate Vandana
mengandung data kontak publik situs asli di dokumen risetnya — tidak masuk
katalog/repo ini.

## 4. Rekomendasi prioritas pemakaian

1. **Video otomatis**: FFmpeg + Whisper + speech/openai-fm sebagai pipa dasar
   (sudah terbukti di video kulkas), lalu Remotion/HyperFrames untuk render
   terprogram; kit UGC (MaxxKit/Demon/Simone) hanya setelah isi gerbangnya diaudit.
2. **Motion**: skill histori sendiri dulu (motion_design_studio + d3motion_pro,
   sudah teruji render), GSAP untuk web/video HTML, LottieFiles skill untuk
   koreografi; Motion untuk React spring/gesture.
3. **Web**: shadcn/ui sebagai fondasi + satu pustaka animasi (Magic UI/React
   Bits/Animate UI) setelah cek lisensi komponennya; three.js/Game Studio
   untuk 3D; Taste/Impeccable/ThinkUI sebagai penajaman selera, bukan fondasi.
4. **Agen**: Codex CLI/Plugins + operator_briefing/mission_lead/prompt_tuner
   histori untuk menjalankan semuanya; Astra Gallery cukup sebagai referensi
   pola galeri, bukan sumber kebenaran klaim model.

## 5. Batas analisis ini

- Isi di balik gerbang unduhan dan artikel X panjang belum diaudit (partial).
- Lisensi pustaka komponen web mayoritas belum terverifikasi per komponen.
- Interaksi live Astra Gallery tidak dijalankan di browser; perilaku runtime
  disimpulkan dari kode [LIKELY].


## 6. Demo hidup per entri (upgrade 2026-12-15)

[VERIFIED] Ke-61 entri kini punya demo hidup orisinal satu file di
`demos/<slug>/index.html` (inline CSS/JS, tanpa CDN/aset eksternal, jalan
offline dan di GitHub Pages) + `screenshot.png` 1200x800, terintegrasi ke
halaman detail sebagai iframe lazy-load dan cover kartu. Standar per kategori:
motion-3d = animasi interaktif (timeline/easing GSAP, spring Motion,
spritesheet 8x9 hatch-pet, awan titik Shap-E, platformer Game Studio);
web-ui = desain web mini hidup (scene 3D three.js, galeri komponen
React Bits/Animate UI/Magic UI/Cult UI/21st, component system shadcn/ui,
landing 3D Recordmee, terminal Codex); video = UI workflow (scrubber frame
Remotion, pipeline FFmpeg, waveform+caption Whisper, storyboard kit UGC);
histori = artefak asli sejauh aman (frame proof, still kulkas, character
sheet Sam, storyboard WahaDesk v3) atau rekonstruksi UI/flow-nya;
referensi = mock galeri Astra dengan filter + copy prompt.

QA: screenshot massal via `scripts/demo_screenshots.py`, contact sheet 61 sel
diperiksa visual; cacat yang ditemukan dan diperbaiki sebelum rilis antara
lain canvas hatch-pet kosong pada frame pertama, kartu Astra Gallery pudar
karena animasi masuk, dan terminal mock (Linus/Codex) yang kini berjalan
otomatis saat dibuka. Batas jujur: demo adalah konsep orisinal peniru
fungsi/gaya, bukan produk aslinya; 16 entri partial tetap partial dan isi
kit/artikel yang belum diaudit tidak dikarang di demonya.
