# Dossier: Skill Video Code Studio (`hist-skill-video-code-studio`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/video_code_studio/`
(SKILL.md, LICENSE, NOTICE, README kepala, katalog JSON dihitung programatis,
query_skills.py dijalankan --stats, argumen kedua script), katalog library, wrapper + demo lama.

## Bahan persis (terverifikasi di disk)

23 file / 852.758 byte (cocok katalog). SHA256 SKILL.md:
`92dbe695d2a33d1db233b7974cfe5dd6999e2c1182dc54f267dc3a1f08842918`.
Isi: SKILL.md 2.203; skill.yaml 297; LICENSE 1.056; NOTICE 1.004; README.md 15.227;
references/00-13 (14 file kategori/metode, 4.523-38.511 byte) + source-SKILL.md 11.544;
resources/skills_catalog.json 544.720; scripts/query_skills.py 5.710;
scripts/reverse_video_probe.py 16.961.

Katalog JSON terverifikasi programatis: 662 entri, snapshot 2026-12-11,
sumber https://github.com/zhuyansen/awesome-claude-video-skills +
https://agentskillshub.top/best/claude-video-skills/; security safe 640 / caution 22;
10 kategori: general 122, promo 123, explainer 116, editing 76, shorts 93, avatar 11,
story 44, motion 45, craft 10, music 22; tested 15 entri bertanda true di JSON
(README/NOTICE menyebut 16 benchmark; selisih 1 tidak dijelaskan di folder);
lisensi entri terbanyak MIT 456, NOASSERTION 93, tanpa lisensi 61, Apache-2.0 37,
AGPL-3.0 11. query_skills.py --stats jalan dan cocok angka di atas.

## Aturan kunci

- Tiga mode: (1) routing katalog via query_skills.py, rekomendasikan shortlist SAFE
  beralasan; (2) bedah referensi via reverse_video_probe.py, inspeksi storyboard dengan
  mata sendiri, pisahkan bukti teramati vs inferensi; (3) produksi code-only: kunci
  kontrak delivery, stack deterministik, storyboard tiap beat, cek 8-12 keyframe sebelum
  render penuh, audio selaras edit, verifikasi ffprobe.
- Entri CAUTION = tidak tepercaya sampai direview; jangan auto-run install/remote script
  tanpa persetujuan eksplisit pengguna.
- LICENSE + NOTICE wajib menyertai skill. Baca source-SKILL.md lalu hanya referensi
  kategori yang dibutuhkan (progressive disclosure), jangan baca semua manual.

## Parameter terukur

query_skills.py: --stats, -c kategori (10 id di atas), -q kata kunci AND dwibahasa,
--min-stars, --lang, --safe-only, --caution-only, --tested, --opus, -n limit (default 20),
--format table/detail/json.
reverse_video_probe.py: video posisional, -o out-dir (default out/video_reverse),
--scene-threshold 0,30 (rentang 0,15-0,45), --min-shot 0,35 dtk, --tiles-start/end,
--tiles-every 0,1 dtk. Keluaran menurut README: metadata, storyboard.jpg,
shots/shot_XXX.jpg triptych, deteksi loudness/senyap, kerangka VIDEO.md.
Taksonomi referensi 11-13: 11 kelas gambar, 7 deteksi olahan AI, 12 pasangan mirip,
10 transisi (klaim README, tidak diaudit baris per baris di sini).

## Lisensi / aset

LICENSE: MIT, Copyright (c) 2026 (tanpa nama). NOTICE: metodologi reverse + taksonomi +
template VIDEO.md + desain probe diadaptasi dari rea-video
(https://github.com/JuneYaooo/rea-video, Apache-2.0); katalog 662 + taksonomi 10 kategori
+ grade keamanan + benchmark dikurasi dari awesome-claude-video-skills +
Agent Skills Hub. Angka stars/grade adalah snapshot 2026-12-11, bukan live.

## Tidak terverifikasi

- reverse_video_probe.py tidak dijalankan ke video nyata di deep dive ini.
- Grade SAFE/CAUTION dan benchmark warisan kurasi hulu, tidak diaudit ulang per entri.
- Selisih tested 15 (JSON) vs 16 benchmark (README/NOTICE).

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Demo lama: 12 kartu "teknik" karangan (tipografi kinetik, wipe diagonal, dst) dengan
  kategori karangan; tidak satu pun entri katalog asli, tidak menunjukkan routing,
  grade keamanan, atau perintah query. Itu tidak mencerminkan skill. -> Diperbaiki:
  kartu = entri katalog asli terverifikasi dari JSON (id repo, kategori asli, stars
  snapshot, lisensi, grade SAFE, tanda tested), filter = kategori asli, contoh perintah
  query_skills.py + reverse_video_probe.py persis, peringatan CAUTION 22 entri.
- Demo menampilkan subset 16 dari 662 (sejak perbaikan audit 2026-12-15: 10/10 kategori
  terwakili, entri avatar/story/craft/music diambil dari katalog JSON asli teratas SAFE);
  katalog penuh tetap di folder skill. Tab Routing/Bedah/Produksi, storyboard 8 keyframe
  prosedural + garis loudness/senyap contoh generik, kartu peringatan CAUTION tanpa
  memuat entri CAUTION, chip snapshot (bukan "verified"), catatan tested 15 vs 16,
  pasangan Motion Design Studio + D3 Motion Pro ditampilkan.

Status fidelitas: `1:1 dengan deviasi tercatat`.

## Bangun ulang histori gelombang 1 (2026-12-16)

Demo dibangun ulang dari material asli, bukan subset: katalog 662 tertanam
penuh dengan semantik filter `query_skills.py` persis (paritas 8 kasus vs CLI
asli cocok semua), entri CAUTION 22 terlihat tapi terkunci sampai dinyatakan
direview manual dan tidak bisa masuk shortlist SAFE. `reverse_video_probe.py`
asli dijalankan ke video referensi sintetis orisinal 12,0 dtk (6 shot, flash
1 frame, dissolve 0,5 dtk, senyap 1,2 dtk): pada 0,30/0,35 probe melaporkan
6 shot tetapi flash 6,0 jadi potongan palsu dan dissolve 9,6 terlewat
(score maks 0,038); segmentasi interaktif memakai scene score ffmpeg asli +
algoritma `detect_cuts` yang sama. Produksi mini: kontrak -> beat -> cek
8-12 keyframe mengunci render -> WebM terverifikasi (859 KiB, 5,97 dtk).
Selisih tested 15 vs 16 terlacak: `digitalsamba/claude-code-video-toolkit`
tidak ada di katalog, `calesthio/OpenMontage` tampil sebagai
`OpenMontageInc/OpenMontage`; 3 dari 15 tested bergrade CAUTION.
Bukti: `docs/screenshots/histori-gelombang1/hist-skill-video-code-studio/`
(BANDING.md + 10 screenshot + keluaran probe asli). Status tetap
`1:1 dengan deviasi tercatat`.
