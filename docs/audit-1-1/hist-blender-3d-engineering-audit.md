# Audit 1:1 — hist-blender-3d-engineering-audit

Tanggal audit: 2026-12-15. Status: **audit baca-saja selesai; screenshot baru,
perbaikan kode, dan peningkatan visual TERHALANG** (lihat Vonis). Fidelitas
tetap **1:1 dengan deviasi tercatat**, bukan terverifikasi penuh.

## Bukti yang benar-benar diperiksa

- `research/hist-blender-3d-engineering-audit.md`,
  `skills/hist-blender-3d-engineering-audit/SKILL.md`, `example.svg`,
  `demos/hist-blender-3d-engineering-audit/index.html` dibaca teks penuh.
- Sumber asli dibaca teks (tanpa menjalankan kode apa pun):
  `~/workspace/blender-3d-engineering-video/AUDIT_SKILL.md`,
  `ENV_CHECK.md`, `PLAN_OPTIONS.md` (bagian awal s.d. opsi/skrip kulkas).
- `demos/hist-blender-3d-engineering-audit/screenshot.png` yang sudah ada
  dilihat: header kertas, pipeline 6 tahap adaptasi, 4 kartu temuan tertutup.
- Sumbernya dokumen teks + kit, bukan halaman visual; tidak ada frame
  sumber visual yang bisa dibandingkan 1:1. Tidak ada screenshot baru di
  `docs/screenshots/audit-1-1/` pada audit ini (terhalang, lihat Vonis).

## Yang cocok

- Format inti benar: vertikal 1080×1920/30fps, 60–75 detik, adegan Blender
  dari kode, narasi AI, caption kata-per-kata.
- Temuan blokir benar: Higgsfield tidak ada di OmniGate/tidak ada kredit
  disetujui; VM Muse tanpa bpy/Python 3.13; jalur lokal biezz-pc
  Blender 5.3 + RTX 3050 + Eevee; topik baru kulkas dipilih.
- Dossier akurat terhadap sumber: kit v1.1.0, Cycles+OptiX 64spp+denoise,
  L40S 71 kredit/jam, ElevenLabs v4 Cillian/Marcus ±0,47 kredit/100
  karakter, faster-whisper `words.json`, caption Baloo 2/Inter di 67–70%
  tinggi, H.264 BT.709 −14 LUFS, tanpa musik/SFX, gerbang batas ±1,6×
  estimasi, tiga contoh septic 66 dtk/48,09 — kolam 68,4/148,95 —
  CR-V 75,9/117,34 kredit, GPL v3 di folder skill.

## Perbedaan / cacat ditemukan

1. **Demo menampilkan pipeline adaptasi, bukan pipeline asli, tanpa label
   tegas di UI.** Enam tahap demo (Skrip → Model CC0 → Narasi Gemini →
   Eevee → Render lokal → Caption) adalah jalur kulkas hasil adaptasi.
   Pipeline asli sumber hilang dari demo: setup `bpy==5.3.0`/selftest,
   gerbang persetujuan kredit, ElevenLabs + `words.json`, preview still
   berlapis/contact sheet/motion strip/`scene_check.py`, render Cycles
   L40S sewaan, scan frame, encode −14 LUFS, clean master, laporan kredit
   vs batas. Dossier mengakuinya; halaman demo tidak.
2. **Angka demo tanpa sumber di dossier/skill slug ini**: "0,941
   detik/frame", "2.108 frame", "37 menit 31 detik", "15 baris" adalah
   angka job kulkas (entri lain), tampil sebagai fakta audit tanpa atribusi
   sumber. Kontaminasi antar-entri.
3. **Temuan demo hanya 4 kartu**; temuan sumber lain hilang: risiko
   keamanan kode zip (`exec(open(...))`, pipe-to-shell di box sewaan,
   URL presigned rahasia), tiga contoh + kreditnya, dua gaya caption,
   deliverable clean master/production record, opsi A/B/C rencana.
4. **SKILL.md slug ini tipis** dibanding dossier: kit v1.1.0, angka kredit,
   contoh, GPL, dan deviasi Eevee≠Cycles hanya disinggung sebaris; pembaca
   skill saja tidak mendapat bahan persis.
5. **Visual generik/lemah**: kertas krem + Georgia + hijau adalah template
   histori umum, bukan identitas sumber (video vertikal 9:16, caption
   67–70%, cutaway engineering, gerbang kredit). Cover `example.svg`
   merah-muda gelap generik berlabel HISTORI, tidak menyerupai demo/sumber.
   Screenshot pajangan datar: kartu temuan tertutup, tidak ada frame
   vertikal/caption/pipeline asli yang terlihat.

## Visual: vonis + peningkatan wajib (syarat Maringai 2026-12-15)

Contoh visual slug ini **wajib ditingkatkan**; sekarang generik dan belum
layak pajang. Arah yang tetap 1:1 identitas sumber, anti-slop:

1. Objek hero = frame vertikal 9:16 (1080×1920) dengan zona caption
   67–70% dan subjek 15–60% digambar sebagai diagram terukur, label
   cutaway engineering; bukan dekorasi 3D karangan.
2. Dua jalur berdampingan/bertab: pipeline asli Higgsfield/Cycles vs
   adaptasi lokal Eevee, gerbang kredit ±1,6× sebagai titik berhenti visual.
3. Tabel tiga contoh + kredit persis sumber; angka kulkas dilabeli entri
   kulkas atau dibuang dari slug audit.
4. Cover + screenshot pajangan memakai identitas frame vertikal di atas,
   bukan template histori generik. Motion hanya untuk alur tahap/kata
   caption, dengan reduced-motion aman.

## Perbaikan

Belum diterapkan (terhalang, lihat Vonis). Siap diterapkan hanya pada slug
ini setelah izin: label adaptasi vs asli, pipeline asli + gerbang kredit +
contoh/kredit, atribusi/buang angka kulkas, perkaya SKILL.md dari dossier,
visual + cover + screenshot baru di atas.

## Deviasi yang tetap sah

- Eevee lokal ≠ Cycles sewaan (material transparansi/bayangan beda),
  harga kredit Nov 2026 belum dicek ulang, video besar tidak disalin ke
  repo, kit GPL tidak diredistribusi dari repo ini.

## Vonis

**Tetap 1:1 dengan deviasi tercatat; jangan naikkan ke terverifikasi penuh.**
Tidak ada perbandingan frame sumber-vs-hasil (sumbernya dokumen) dan tidak
ada screenshot baru pada audit ini. Alasan terhalang: hasil exec pertama
atas repo ini ditandai sistem gagal cek risiko eksekusi, dengan instruksi
tidak menjalankan isi repo dan tidak membukanya di editor tanpa persetujuan
pengguna. Edit visual/demo dan screenshot termasuk tindakan itu. Perlu izin
eksplisit Maringai. `data/catalog.json` tidak disentuh; tidak ada commit.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- Demo dibangun ulang identitas sumber: hero frame vertikal 9:16
  terukur (subjek 15–60%, caption 67–70%), dua jalur berdampingan
  asli Higgsfield/Cycles vs adaptasi lokal Eevee, gerbang kredit
  ±1,6× sebagai titik berhenti visual.
- Tab pipeline asli (setup bpy==5.3.0/selftest → gerbang → ElevenLabs
  + words.json → preview/contact sheet/motion strip/scene_check.py →
  Cycles L40S → scan/encode −14 LUFS → clean master/laporan) vs
  adaptasi lokal berlabel tegas.
- Tabel tiga contoh persis sumber (septic 66/48,09, kolam 68,4/148,95,
  CR-V 75,9/117,34). Angka job kulkas (0,941 dtk/frame, 2.108 frame,
  37m31d, 15 baris) dibuang dari slug audit; dirujuk ke entri
  hist-kulkas-video.
- Temuan diperluas: keamanan zip (exec(open(...)), pipe-to-shell, URL
  presigned), dua gaya caption Baloo 2/Inter, deliverable clean
  master/production record, opsi A/B/C.
- SKILL.md diperkaya bahan persis dossier (kit v1.1.0, kredit, contoh,
  GPL v3, Eevee≠Cycles); cover example.svg diganti identitas frame
  vertikal + gerbang kredit.
- Screenshot baru 1200x800: `demos/hist-blender-3d-engineering-audit/screenshot.png`
  = `docs/screenshots/audit-1-1/hist-blender-3d-engineering-audit-hasil.png`
  (dilihat). Fidelitas tetap **1:1 dengan deviasi tercatat** (sumber
  dokumen, tanpa perbandingan frame); catalog.json tidak diubah.
