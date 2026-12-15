# Deep Dive Progress

Mulai: 2026-12-15. Target: 61 entri, rekreasi 1:1 berbahan asli, push bertahap ke main.
Aturan: jangan klaim 1:1 bila sumber tidak dibuka; deviasi lisensi/akses dicatat; anti AI-slop; email operasional tidak pernah masuk repo/laporan.

## Alokasi 20 subagent
- Anak 1-6 (G1/G2): 16 partial + utas X (riset dossier, skill, bangun ulang bila sumber terbaca).
- Anak 7-11 (G3): motion-3d + video verified.
- Anak 12-15 (G4): web-ui verified.
- Anak 16-18 (G5): histori + Astra.
- Anak 19-20 (QA): cek 1:1/animasi/anti-slop terpisah dari pembuat, perbaikan akhir.
Koordinator: integrasi catalog/UI/validator/screenshot/push/Pages per gelombang.

## Gelombang
| Gelombang | Isi | Status | Commit |
|---|---|---|---|
| G0 | protokol, skema dossier, alokasi | selesai | - |
| G1/G2 | 16 partial + X | selesai: 5 deviasi tercatat, 11 partial terhalang | lihat commit gelombang |
| G3 | motion + video | selesai (deviasi tercatat) | lihat commit |
| G4 | web-ui | selesai sebagian: impeccable+codex-plugins menyusul G5 | lihat commit |
| G5 | histori + Astra + impeccable/codex-plugins | selesai | lihat commit |
| G6 | entri baru temuan | kandidat tercatat di research/astra-gallery.md, belum ditambah | - |

## Entri
| Slug | Kategori | Verifikasi awal | Fidelitas deep dive | Commit |
|---|---|---|---|---|
| remotion | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| remotion-for-codex | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| hyperframes | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| sora-sample-app | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| ffmpeg | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| whisper | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| speech-skill | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| openai-fm | video | partial | 1:1 dengan deviasi tercatat | G1 |
| openai-fm-repo | video | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| fern-style-kit | video | partial | 1:1 dengan deviasi tercatat | G1 |
| linus-scales-video-workflow | video | partial | 1:1 dengan deviasi tercatat | G1 |
| maxxkit-16-modul | video | partial | partial terhalang | G1 |
| demon-ugc-kit | video | partial | partial terhalang | G1 |
| simone-canc-ai-influencer-workflow | video | partial | partial terhalang | G1 |
| antigravity-nano-banana-3 | video | partial | 1:1 dengan deviasi tercatat | G1 |
| gpt-astra-motion-studio-course | motion-3d | partial | 1:1 dengan deviasi tercatat | G1 |
| recreate-animation-page-astra | motion-3d | partial | 1:1 dengan deviasi tercatat | G1 |
| lottiefiles-motion-design-skill | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| gsap | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| motion-motiondivision | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| figma-motion-plugin | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| imagegen-skill | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| hatch-pet-skill | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| shap-e | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| game-studio-plugin | motion-3d | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| three-js | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| react-bits | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| animate-ui | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| magic-ui | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| cult-ui | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| 21st-dev | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| shadcn-ui | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| 3d-website-dev-recordmee | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| premium-3d-website-recordmee | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| enterprise-skills-lounchpad | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| taste-skill-leonxlnx | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| thinkui | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| uizze | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| outclass | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| impeccable | web-ui | verified | 1:1 dengan deviasi tercatat | G5 |
| codex-cli | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| codex-plugins | web-ui | verified | 1:1 dengan deviasi tercatat | G5 |
| apps-sdk-examples | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| astra-gallery | referensi | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-motion-design-studio | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-d3motion-pro | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-video-code-studio | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-operator-briefing | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-mission-lead | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-prompt-tuner | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-skill-trading-bot-observers | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-motion-design-studio-proof | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-wahadesk-spot-v1-v2 | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-wahadesk-spot-v3-desain | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-blender-3d-engineering-audit | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-kulkas-video | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-sam-ai-ugc-test | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-vandanar-recreate | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-prompt-maringai-v1 | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-video-skill-extract-trading | histori | verified | 1:1 dengan deviasi tercatat | G5 |
| hist-blender-mmg-recreate | histori | verified | partial terhalang | G5 |
| zack-3d-explainer-reel | video | verified | 1:1 dengan deviasi tercatat | gelombang browser+kit |

## Ringkasan akhir gelombang 61 entri

{'1:1 dengan deviasi tercatat': 48, 'partial terhalang': 13}. Dossier: research/<slug>.md untuk 61 entri. MP4 contoh: remotion, hatch-pet-skill, lottiefiles-motion-design-skill, hyperframes, whisper. QA anti-slop: docs/QA_ANTI_SLOP.md. Terhalang utama: utas X + kit gerbang butuh live browser pemilik; tidak diklaim 1:1.

## Gelombang browser + kit asli (2026-12-15)

Live browser Maringai (hanya-baca) membuka 3 utas X, 5 gerbang kit, Recordmee x2, Lounchpad, Uizze. Follow @caesarscales + @linusscales selesai atas izin Maringai; Telegram Linus tidak bergabung (perlu akun) tetapi situs menandai DONE sehingga unduhan terbuka. Kit Fern (4,8 MB) dan Linus (hash identik unggahan Maringai) diaudit dan diringkas kata sendiri, tidak disalin/diunggah ke repo. Entri baru gelombang dua: zack-3d-explainer-reel dari kit unggahan. Dossier d3motion + Sam diperkaya dari file asli unggahan.

Hitungan baru: **62 entri** (video 16, motion-3d 10, web-ui 18, histori 17, referensi 1); fidelitas **58 '1:1 dengan deviasi tercatat', 4 'partial terhalang'** (maxxkit-16-modul, demon-ugc-kit, simone-canc-ai-influencer-workflow, hist-blender-mmg-recreate); verifikasi 54 verified, 8 partial. Tidak ada klaim 1:1 terverifikasi penuh tanpa perbandingan screenshot sumber.

Menunggu keputusan/input Maringai:
- MaxxKit: tautan postingan X spesifik @maxxmalist yang membawa ke situs (postingan terpin ditolak gerbang).
- Simone: tautan postingan spesifik @simonecanciello yang resource-nya sudah ditambahkan.
- Demon: situs Netlify mati; menunggu situs hidup atau arsip kit.
- hist-blender-mmg-recreate: file final ada di biezz-pc, tidak di VM ini.

## Gelombang dua: 16 repo Antigravity + kandidat Astra (2026-12-15)

Maringai menyetujui gelombang dua. 16 repo Antigravity dari pos Lunar diteliti dari repo aslinya (README/docs/lisensi/struktur dibaca; kode repo tidak dijalankan). Kandidat Astra Gallery: 6 layak ditambah (Suno MCP lirik, demoscene 64 KiB, video-understanding tulisan tangan, rekonstruksi arsitektur Blender, pola game Three.js one-shot, ilusi optik gerak); 2 ditolak: showcase thread sebagai format (nilai publikasi, bukan teknik) dan klaim waktu bangun sebagai data (metodologi klaim, bukan entri teknik). Tiga entri Astra terakhir jujur partial terhalang karena sumber galeri hanya metadata data.json, video/game penulis tidak ditonton/dimainkan.

Hitungan baru: **84 entri** (video 20, motion-3d 18, web-ui 21, histori 17, referensi 8); fidelitas **77 '1:1 dengan deviasi tercatat', 7 'partial terhalang'** (maxxkit-16-modul, demon-ugc-kit, simone-canc-ai-influencer-workflow, hist-blender-mmg-recreate, blender-lost-architecture, oneshot-threejs-browser-game, optical-illusion-motion); verifikasi 73 verified, 11 partial. Tidak ada klaim 1:1 terverifikasi penuh tanpa perbandingan screenshot sumber.

| Slug | Kategori | Verifikasi | Fidelitas | Gelombang |
|---|---|---|---|---|
| graphify | web-ui | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| agent-skills-addyosmani | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| ralph-gemini-cli | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| antigravity-skills-rominirani | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| nb3-pixel-character-craft | motion-3d | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| terrabanana | motion-3d | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| nano-banana-live2d-rig | motion-3d | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| nano-banana-render | motion-3d | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| nanobanana-ppt-skills | video | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| redink-carousel | web-ui | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| oneshot-hero-landing-pages | web-ui | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| storygen-atelier | video | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| awesome-nano-banana-pro-prompts | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| awesome-nanobanana-pro | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| nano-banana-prompt-recommend-skill | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| visual-skills-smixs | video | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| suno-mcp-lyric-video | video | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| demoscene-64kib-assembly | motion-3d | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| video-understanding-handwriting | referensi | verified | 1:1 dengan deviasi tercatat | gelombang dua |
| blender-lost-architecture | motion-3d | partial | partial terhalang | gelombang dua |
| oneshot-threejs-browser-game | motion-3d | partial | partial terhalang | gelombang dua |
| optical-illusion-motion | motion-3d | partial | partial terhalang | gelombang dua |

## Upgrade UI interaktif (2026-12-15)

Maringai meminta web lebih interaktif, modern, dan nyaman. Platform ditulis
ulang di `index.html` + `assets/app.css` + `assets/app.js` (tetap vanilla,
tanpa build step, tanpa CDN, katalog/demos/skills/research tidak diubah):
tema terang/gelap persisten + prefers-color-scheme, command palette Ctrl+K
(hasil terkelompok, keyboard penuh), pencarian instan ber-highlight, filter
chip kategori/fidelitas/favorit + tag/verifikasi/sortir yang bisa digabung
dan hidup di URL hash, grid/daftar toggle, favorit dan baru-dilihat di
localStorage, kartu hover zoom + tombol demo cepat + badge fidelitas,
skeleton loading, empty state berkonteks, detail dua kolom demo sticky +
tab Ringkasan/Flow/Bahan/Skill, breadcrumb, prev/next, entri terkait,
scroll restoration, back-to-top, render bertahap 24 kartu, aksesibilitas
aria/fokus/reduced-motion. Uji headless Playwright 25/25 lolos (pencarian,
highlight, hash, favorit persist+filter, palette keyboard, routing detail,
tab, copy clipboard, recent, tema persist, list view, filter fidelitas 7,
overflow desktop/mobile 390px, tanpa page error). Screenshot bukti di
`docs/screenshots/ui-v2/`.

## Landing page ala studio (2026-12-15)

Maringai meminta landing page di depan library mengikuti pola referensi
Kreatix (dianalisis visual, pola ditiru, copy/gambar/merek sendiri):
hero terpusat judul sangat besar dua baris + CTA pill hitam, kipas 7 kartu
screenshot demo bocor kedua tepi (fern-style-kit, terrabanana, hyperframes,
gpt-astra-motion-studio-course di tengah, oneshot-hero-landing-pages,
demoscene-64kib-assembly, linus-scales-video-workflow) dengan hover
meluruskan dan klik ke detail, eyebrow mono violet bernomor, 01 Kategori
(kartu masuk katalog terfilter), slider sebelum-sesudah contoh visual awal
vs screenshot demo hidup (4 pemilih: gpt-astra-motion-studio-course,
hyperframes, three-js, zack-3d-explainer-reel) + kartu prompt salin,
02 Galeri masonry kolom tengah turun (gsap, uizze, graphify,
nb3-pixel-character-craft, redink-carousel, storygen-atelier,
taste-skill-leonxlnx, hatch-pet-skill, suno-mcp-lyric-video) dengan modal
gelap blur prompt+salin+detail/demo, 03 Cara pakai menggantikan harga
(jelajah kebutuhan x kategori mengubah angka dari katalog runtime; tiga
kartu jalur Cari skill/Salin prompt gradien violet lebih tinggi/Buka demo
hitam), FAQ dua kolom 6 pertanyaan nyata, footer gradien pastel grain +
wordmark raksasa terpotong bawah. Rute: `#/` landing, `#/katalog` studio
(bookmark-able), `#/entry/<slug>` detail, hash filter lama `#/?...`
dialihkan ke `#/katalog?...`. Tema terang/gelap bekerja di landing.
Nama biezz-2 tampil sebagai tautan profil https://github.com/biezz-2 di nav, eyebrow hero, footer landing, dan colophon katalog (klik teruji membuka profil). Uji Playwright 28/28 lolos (kipas, slider, thumbnail, salin clipboard, tautan biezz-2,
kategori terfilter 20 video, hash lama, detail, modal+Esc, kalkulator
84->5->3, FAQ, tema persist, overflow desktop/mobile nol, tanpa page
error). Screenshot di `docs/screenshots/landing/`. Katalog/demos/skills/
research tidak diubah.

## Landing dinamis: stretch, carousel drag, 3D high-poly (2026-12-15)

Atas permintaan Maringai (persetujuan eksplisit setelah peringatan
keamanan repo): landing dibuat jauh lebih dinamis dan smooth.

- **Typography stretch**: Archivo Variable (SIL OFL 1.1, subset woff2
  69 KB di `assets/fonts/`, lisensi ikut) sumbu wdth 62-125 + wght
  100-900. Judul hero, judul seksi, dan wordmark footer dipecah per
  huruf (bungkus per kata agar tidak patah di tengah kata); huruf
  melebar/menebal mengikuti jarak cursor dengan lerp rAF dan
  `@property` per sumbu. Terukur Playwright: wdth maksimum
  100 -> 124,6 saat hover -> 100,05 setelah cursor pergi.
- **Carousel kipas drag**: 19 entri asli lintas kategori (screenshot
  demo + judul + kategori), pointer drag + velocity rolling window,
  momentum decay rAF, snap spring, rubber-band tepi, tengah besar
  tegak, tetangga miring/mengecil/meredup kontinu, klik tengah masuk
  detail, klik tetangga ke tengah, drag tidak membuka, keyboard
  panah, touch swipe, dot indikator + hitungan. Teruji: drag
  pos 9 -> 12 tanpa pindah halaman, klik tengah ke
  `#/entry/redink-carousel`, keyboard 9 -> 10 -> 9, touch 9 -> 10.
- **Objek 3D Three.js high-poly**: torus knot 460x80 segmen + inti
  icosahedron detail 40 + cincin + 14 satelit instanced + 950
  partikel, total **138.596 segitiga terukur** dari geometry.
  MeshPhysicalMaterial chrome-iridescent clearcoat, noise displacement
  vertex shader, PMREM RoomEnvironment, ACES, pointer damping,
  parallax scroll, pause offscreen/tab hidden, pixel ratio dibatasi,
  kualitas adaptif turun resolusi/partikel di perangkat lambat,
  fallback rapi bila WebGL/impor gagal (teruji jalur gagal-impor),
  reduced-motion render statis. three.js memakai salinan tervendor
  `demos/three-js/vendor` (0.187.0, MIT + NOTICE).
- **Dinamis lain**: scroll reveal bertahap, parallax hero, cursor
  glow, magnetic button, statistik count-up (84/77/84/5), transisi
  rute landing-katalog-detail. Frame median 16,7 ms tanpa 3D di
  headless; render 3D headless SwiftShader berat sehingga screenshot
  diambil via CDP, di GPU nyata jauh lebih ringan.
- Verifikasi: Playwright desktop terang/gelap/mobile 390 (overflow
  nol), katalog terfilter 20 video, hash lama teralihkan, tautan
  biezz-2 tetap 4 tempat, tanpa page error pada jalur 3D nyata.
  Screenshot `docs/screenshots/landing-fx/`. Validator 0 error,
  22 unit test lolos. Data katalog/demos/skills/research tidak diubah.

## Audit 1:1 menyeluruh + julianromli (2026-12-15 sore)
- 20 subagent paralel mengaudit 84 entri sumber-vs-hasil; laporan docs/audit-1-1/ (67 berkas), screenshot docs/screenshots/audit-1-1/ (171 berkas). Banyak cacat nyata diperbaiki dan visual contoh ditingkatkan. Sebagian kelompok terhalang gerbang risiko eksekusi/rate-limit: perbaikan slug tersebut belum diterapkan, menunggu persetujuan eksplisit Maringai setelah peringatan.
- 42 skill julianromli/ai-skills ditambahkan: katalog 126 entri, 117 deviasi tercatat, 9 partial, 0 terverifikasi 1:1 penuh.
- Antigravity CLI biezz agy 1.5.30 login, Gemini mingguan tersisa 10% sesudah satu tugas rencana kecil; keluaran hanya pembuka, tidak diandalkan.
- Playbook @beegnyc ditambahkan satu entri payung beegnyc-astra-playbook (video): permukaan publik direkreasi token visualnya, isi 12 prompt terkunci gerbang follow tidak di-bypass/disalin, status partial terhalang. Katalog 127 entri, 117 deviasi tercatat, 10 partial.
- Perbaikan audit terhalang diterapkan 2026-12-15 sore setelah persetujuan eksplisit Maringai: 15 slug (antigravity-nano-banana-3, codex-cli, enterprise-skills-lounchpad, ffmpeg, figma-motion-plugin, gpt-astra-motion-studio-course, graphify, hist-blender-3d-engineering-audit, hist-kulkas-video, hist-skill-video-code-studio, nano-banana-live2d-rig, nano-banana-prompt-recommend-skill, oneshot-threejs-browser-game, react-bits, visual-skills-smixs) diperbaiki sesuai laporan docs/audit-1-1/ + screenshot baru. Fidelitas tetap 117 deviasi tercatat, 10 partial, 0 terverifikasi penuh (tidak ada bukti pixel-per-pixel sumber untuk naik kelas).
