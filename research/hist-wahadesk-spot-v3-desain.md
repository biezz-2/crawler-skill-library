# Dossier: Spot WahaDesk v3 desain + render

Sumber dibuka 2026-12-15: design_v3/DESAIN_V3.md, README.md bagian V3, storyboard + stills, MP4 visual & final di-ffprobe+sha256. Referensi grammar: x.com/fuckscales/status/2132183300810899641 (file lokal reference/, tidak dipakai sebagai aset, brand tidak disalin).

## Bahan persis
- Grammar referensi: kertas #F2F1EE, tinta #161616, satu aksen hijau jenuh #12B860 (bukan hijau resmi WhatsApp), pastel #B9C9FF/#C5F98A hanya kartu Local/Remote, headline grotesk besar tracking rapat "Ringan. Native.", satu kartu produk bubble chrome prosedural (production/sculpture.py) berubah peran kartu→fan→panel unduh Rp0→struk Bukti kirim stempel TERKIRIM→25 MB→end card. Renderer skia skill asli diadaptasi+retime 15 dtk (production/render.py, wahadesk.json).
- VO ±30 kata Bahasa Indonesia, arahan intonasi Gemini tertulis di DESAIN_V3.md (model gemini/gemini-2.5-flash-preview-tts via 9router, voice Puck kandidat/Kore cadangan). SFX kontak sintetis, tanpa musik bed.
- Beat: 0-2,5 hero; 2,5-4,5 fan; 4,5-7 panel+klik; 7-10 struk+stempel; 10-12,5 "25 MB."; 12,5-15 end card.

## Parameter terukur
Visual production/wahadesk_v3_visual.mp4 5.265.235 byte, 1920x1080 60fps 15,000 dtk, tanpa audio, SHA awalan `4d22bff4`. Final wahadesk_15s_v3.mp4 5.694.562 byte, 900 frame, AAC 48kHz, -16,2 LUFS, TP -1,3 dBTP, SHA-256 `0e7b4d41...8e0a`. Storyboard 1920x1740, 571.207 byte.

## Lisensi
Milik Maringai; grammar ditiru, brand/aset referensi tidak disalin. Mark asterisk sementara, bukan logo resmi.

## Tidak terverifikasi / deviasi
DESAIN_V3.md basi ("belum ada render"). Rute VO Gemini/OpenAI/Edge via 9Router timeout 502/524 malam itu (resp_*.json 0 byte); VO final memakai suara Indonesia bawaan Muse — deviasi tercatat, prompt Gemini tersimpan untuk render ulang. V4 kemudian memperlambat transisi + mengganti struk jadi UI chat atas kritik Maringai.
Status fidelitas: 1:1 dengan deviasi tercatat (storyboard asli di demo).

## Gelombang 2 (2026-12-16) — demo dibangun ulang

Artefak diverifikasi ulang: final `wahadesk_15s_v3.mp4` 5.694.562 byte,
1920×1080@60, 900 frame, 15,000 dtk, SHA-256 `0e7b4d41…8e0a` cocok dossier;
visual SHA awalan `4d22bff4`. Storyboard + contact stills diperiksa visual:
bersih tanpa nama/nomor WhatsApp. `production/wahadesk_ui_asli.png` dijauhi
(provenance belum terbukti), file referensi grammar tidak dipakai sebagai
aset. Demo lama divonis template krem generik salah palet/font, adegan statis
tanpa panggung waktu/caption/tabel sinkron/strip pembanding/kritik v4. Demo
baru: panggung canvas 16:9 fungsi murni t 0–15 (hero/fan Local-Remote/panel
Rp0+klik/struk Bukti kirim+stempel TERKIRIM/"25 MB."/end card, satu kartu
hijau terlacak, palet #F2F1EE/#161616/#12B860/#B9C9FF/#C5F98A), play/pause/
scrub/readout frame @60/deep-link ?t=/tombol beat, caption VO karaoke ±30
kata, tabel sinkron visual/VO/SFX sorot baris aktif, strip 8 frame asli MP4
final klik-lompat, kritik v4 jujur (transisi terlalu cepat, struk diganti UI
chat v4, VO final bukan Gemini karena 9Router timeout 502/524). Terverifikasi
CDP klik penuh + screenshot desktop/mobile; banding lengkap di
`docs/screenshots/histori-gelombang2/hist-wahadesk-spot-v3-desain/BANDING.md`.
Deviasi: rekonstruksi canvas (chrome/font disederhanakan, timing intra-beat
dari stills), demo tanpa audio. Fidelitas tetap 1:1 dengan deviasi tercatat,
tidak dinaikkan.
