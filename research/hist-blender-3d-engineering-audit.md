# Dossier: Audit skill 3D Engineering Video

Sumber dibuka 2026-12-15: AUDIT_SKILL.md (13.356 B), ENV_CHECK.md (8.688 B), PLAN_OPTIONS.md (19.622 B), 3d-engineering-video/SKILL.md + LICENSE di `~/workspace/blender-3d-engineering-video/`. Zip unggahan Maringai, audit read-only tanpa menjalankan kode zip.

## Bahan persis (skill asli)
Kit v1.1.0 (23 Nov 2026): vertikal 1080x1920 30fps 60-75 dtk saja; Blender code scene (bpy==5.3.0, Python 3.13, pillow, numpy), Cycles+OptiX 64spp+denoise di GPU sewaan Higgsfield L40S (71 kredit/jam), suara ElevenLabs v4 (Cillian EN/Marcus ID, ±0,47 kredit/100 karakter), faster-whisper words.json, caption cards Baloo 2 / phrases Inter di 67-70% tinggi, encode H.264 BT.709 -14 LUFS, tanpa musik/SFX. Estimasi video ±70 dtk: 72-84 kredit GPU + 6-12 suara; gerbang persetujuan batas kredit ±1,6x estimasi wajib. Tiga contoh: septic 66 dtk/48,09 kredit, kolam 68,4 dtk/148,95, CR-V 75,9 dtk/117,34.

## Temuan lingkungan (2026-12-13)
Higgsfield TIDAK ada di OmniGate (search kosong); VM Muse tanpa bpy/Python 3.13; biezz-pc Blender 5.3 + RTX 3050 tersedia; 9router::audio_speech ada. Rencana terpilih: topik baru kulkas, render lokal Eevee per segmen + benchmark dulu, narasi Gemini via 9Router, nol kredit (diekseskusi di entri hist-kulkas-video).

## Lisensi
LICENSE di folder skill adalah GNU GPL v3 (teks lisensi umum); hak atas kit mengikuti pengirimnya — jangan redistribusi kit dari repo ini. Dokumen audit milik Maringai.

## Tidak terverifikasi / deviasi
Harga kredit angka Nov 2026, bisa berubah, tidak dicek ulang (tool gratisnya tidak ada). Eevee ≠ Cycles: material transparansi/bayangan beda, itu deviasi sadar jalur lokal. Demo merekonstruksi pipeline hasil adaptasi, bukan pipeline asli Higgsfield.
Status fidelitas: 1:1 dengan deviasi tercatat.

## Bangun ulang demo histori gelombang 2 (2026-12-16)

Sumber dibaca ulang utuh: AUDIT_SKILL.md (13.356 B, SHA256 `2994f76ad3e02c8b43beb3acff859423776f6af9000dfe9ff5fd7ab6abad7e15`), ENV_CHECK.md (8.688 B, `0491b50f0c7cfe28e6eff6170261f612f63e8fdcd2138ee1e9db142c747f2b3b`), PLAN_OPTIONS.md (19.622 B, `132e509fe28fb67a5db9d22f2c7da848ae7aab7228712ee64286bd2020b92be4`) — ukuran cocok katalog. Artefak job adaptasi di `jobs/kulkas/` (folder total 164M): still preview bersih `preview/stills_v2_jpg/S01–S15.jpg` 540×960, atribusi `assets/ATTRIBUTION_PRODUKSI.md`.

Vonis demo lama (12.202 B): sudah interaktif (tab pipeline, kartu temuan), tetapi hero-nya kotak diagram kosong bertuliskan "SUBJEK 3D" — placeholder, bukan frame asli — label ruler 67–70% tertimpa pill caption, gerbang kredit hanya banner teks tanpa hitungan/penegakan, tabel contoh statis, temuan keamanan tanpa file:baris, cek lingkungan dan checklist keputusan PLAN §3 tidak ditampilkan sebagai alur.

Demo baru (`demos/hist-blender-3d-engineering-audit/index.html` + `frames/S01–S15.jpg`, total frame 688K):
1. Scrubber still asli S01–S15 job kulkas (opsi B) dengan baris skrip + label persis PLAN_OPTIONS.md §2 dan overlay zona terukur kit (subjek 15–60%, caption 67–70%) yang bisa dimatikan. Still adalah master bersih tanpa caption terbakar, dilabeli begitu; zona adalah target kit, bukan klaim frame lolos. Model hero Kenney Furniture/Food Kit CC0 (kredit sukarela Kenney/kenney.nl, bukti License.txt di arsip lokal job); kode hanya pipa/label/caption. Angka hasil job kulkas tidak diklaim sebagai fakta slug audit — frame dilabeli milik entri hist-kulkas-video.
2. Kalkulator gerbang kredit rumus kit persis (menit box = frame÷fps÷60+15; L40S 71 kredit/jam; suara 0,47/100 karakter/take; batas ±1,6×) dengan preset opsi A/B/C dan penegakan: tombol produksi berbayar nonaktif selama Higgsfield tidak terhubung (keadaan nyata cek 2026-12-13) atau batas belum disetujui. Opsi B: 2.010 frame, 60,3 mnt box, GPU 71,32 + suara 11,30 = 82,62 kredit, batas 132,19 — cocok hitungan independen Python.
3. Tabel tiga contoh dengan rasio estimasi-rumus vs kredit nyata dihitung langsung: septic 74,89 vs 48,09 (0,64×), kolam 89,10 vs 148,95 (1,67× — melewati gerbang 1,6× karena rework), CR-V 99,04 vs 117,34 (1,18×, fps 0,60 bake). Estimasi = GPU rumus + suara nyata contoh, dilabeli bukan angka dokumen.
4. Matriks cek lingkungan ENV_CHECK bisa disaring per status (terblokir/belum terbukti/lolos) dengan bukti ceknya, termasuk timeout Blender live ±47 dtk yang tidak di-retry.
5. Pipeline asli vs adaptasi dipertahankan dan diperdalam (cue `T('S06','Pompa')`, still berlapis 270×480@4spp→540×960@12spp, bottleneck CPU box).
6. Temuan keamanan zip sebagai tabel file:baris (`pool_video.py:12-13`, `setup.sh:8`, `up.sh:3`, dll.) + kematangan/lisensi GPL-3.0-or-later © 2026 David Alfa Sunarna.
7. Checklist keputusan PLAN §3 (9 poin) dengan progres dan ringkasan keputusan tersusun otomatis yang bisa disalin; opsi mengikuti preset kalkulator.

Deviasi: (a) frame still milik job kulkas hilir, bukan artefak audit itu sendiri — audit tidak menghasilkan render; (b) karakter preset opsi A (1.277) turunan dari ±6 kredit/take di PLAN, opsi C contoh tengah rentang, keduanya dilabeli; (c) gerbang "lolos" hanya simulasi centang — di histori nyata tidak ada kredit Higgsfield dibelanjakan dan biezz-pc tidak disentuh gelombang ini; (d) harga kredit Nov 2026 tetap belum dicek ulang. Screenshot katalog diperbarui 1200×800; banding di `docs/screenshots/histori-gelombang2/hist-blender-3d-engineering-audit/BANDING.md`. `data/catalog.json` tidak diedit.
Status fidelitas tetap: 1:1 dengan deviasi tercatat.
