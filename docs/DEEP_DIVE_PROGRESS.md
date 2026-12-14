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
