# Dossier: Video kulkas memindahkan panas

Sumber dibuka 2026-12-15: jobs/kulkas/PRODUCTION_RECORD.md, assets/ATTRIBUTION_PRODUKSI.md, script.txt, final MP4 di-ffprobe+sha256, contact verify_frames.

## Bahan persis
- Model hero unduhan berlisensi: Kenney Furniture Kit 2.0 CC0 (kitchenFridgeLarge.glb 30.632 B + dapur, zip 5.130.729 B SHA e67652d0...) dan Kenney Food Kit 2.0 CC0 (33 GLB terpilih + colormap.png wajib menyertai, zip 4.606.270 B SHA cdad9085...). KayKit Restaurant Bits CC0 hanya cadangan, tidak dicampur. Poly Haven realistis ditolak (gaya bentrok), Quaternius ditolak (lisensi CC0 vs QAL ambigu).
- Komponen siklus (kompresor/kondensor/kapiler/evaporator) diagram berlabel buatan kode — model gratis berlisensi jelas tidak ditemukan. Kode hanya staging/animasi/kamera/diagram/label/caption.
- Narasi Gemini Kore via 9Router `gemini/gemini-2.5-flash-preview-tts`; vo_proc.wav 69,766 dtk (atempo 1,08+loudnorm 48kHz); words.json faster-whisper lokal 175/175 kata; skrip 15 baris fact-check (kapiler bukan expansion valve, sisi hangat tidak universal, dll).
- Caption cards 1-2 kata, kata kunci kuning #FFD23F, NotoSans-ExtraBold, pusat 68% tinggi.

## Parameter terukur
Render biezz-pc Blender 5.3.0 Eevee RTX 3050 6GB: benchmark 0,941 dtk/frame (1,517 saat GPU berbagi MMG), 2.108 frame 1080x1920@30 dalam 6 segmen 37m31d, QA scan diff 0 anomali, brightness 171,0-184,3. Encode libx264 medium CRF18 BT.709 faststart.
Final kulkas_final.mp4 36.612.530 B, 70,267 dtk, AAC 160kbps mono 48kHz, -15,58 LUFS TP -1,46, SHA-256 `34ff6898...255f`. Master bersih 33.502.154 B tanpa caption/suara, SHA `466c7c6c...cb05`. Hash sama di biezz-pc.

## Lisensi
CC0 Kenney (atribusi sukarela "Kenney kenney.nl"); video milik Maringai, jangan salin MP4 besar ke repo.

## Tidak terverifikasi / deviasi
Tanpa musik/SFX. Pelafalan "refrigeran" (ASR: referijaran ±6,66/16,24/30,52/39,62) dan "karet" (karat ±63,26) belum didengar Maringai — wajib tonton/dengar penuh sebelum publikasi. Cacat diterima: subjek kecil di shot lebar, interior satu rak, can terbaca panci oranye.
Status fidelitas: 1:1 dengan deviasi tercatat (frame still asli di demo, video tidak disalin).
