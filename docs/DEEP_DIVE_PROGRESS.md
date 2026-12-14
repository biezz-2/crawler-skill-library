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
| G5 | histori + Astra | menunggu | - |
| G6 | entri baru temuan | menunggu | - |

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
| fern-style-kit | video | partial | partial terhalang | G1 |
| linus-scales-video-workflow | video | partial | partial terhalang | G1 |
| maxxkit-16-modul | video | partial | partial terhalang | G1 |
| demon-ugc-kit | video | partial | partial terhalang | G1 |
| simone-canc-ai-influencer-workflow | video | partial | partial terhalang | G1 |
| antigravity-nano-banana-3 | video | partial | partial terhalang | G1 |
| gpt-astra-motion-studio-course | motion-3d | partial | partial terhalang | G1 |
| recreate-animation-page-astra | motion-3d | partial | partial terhalang | G1 |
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
| 3d-website-dev-recordmee | web-ui | partial | partial terhalang | G1 |
| premium-3d-website-recordmee | web-ui | partial | partial terhalang | G1 |
| enterprise-skills-lounchpad | web-ui | partial | partial terhalang | G1 |
| taste-skill-leonxlnx | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| thinkui | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| uizze | web-ui | verified | partial terhalang | G3/G4 |
| outclass | web-ui | verified | 1:1 dengan deviasi tercatat | G3/G4 |
| impeccable | web-ui | verified | belum deep dive | - |
| codex-cli | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| codex-plugins | web-ui | verified | belum deep dive | - |
| apps-sdk-examples | web-ui | partial | 1:1 dengan deviasi tercatat | G1 |
| astra-gallery | referensi | verified | belum deep dive | - |
| hist-skill-motion-design-studio | histori | verified | belum deep dive | - |
| hist-skill-d3motion-pro | histori | verified | belum deep dive | - |
| hist-skill-video-code-studio | histori | verified | belum deep dive | - |
| hist-skill-operator-briefing | histori | verified | belum deep dive | - |
| hist-skill-mission-lead | histori | verified | belum deep dive | - |
| hist-skill-prompt-tuner | histori | verified | belum deep dive | - |
| hist-skill-trading-bot-observers | histori | verified | belum deep dive | - |
| hist-motion-design-studio-proof | histori | verified | belum deep dive | - |
| hist-wahadesk-spot-v1-v2 | histori | verified | belum deep dive | - |
| hist-wahadesk-spot-v3-desain | histori | verified | belum deep dive | - |
| hist-blender-3d-engineering-audit | histori | verified | belum deep dive | - |
| hist-kulkas-video | histori | verified | belum deep dive | - |
| hist-sam-ai-ugc-test | histori | verified | belum deep dive | - |
| hist-vandanar-recreate | histori | verified | belum deep dive | - |
| hist-prompt-maringai-v1 | histori | verified | belum deep dive | - |
| hist-video-skill-extract-trading | histori | verified | belum deep dive | - |
| hist-blender-mmg-recreate | histori | verified | belum deep dive | - |
