# Audit 1:1 — visual-skills-smixs

Tanggal audit: 2026-12-15. Vonis usulan: **deviasi-tercatat**.

## Bukti sumber dibuka

- `https://github.com/smixs/visual-skills` dibuka ulang via fetch teks
  2026-12-15 08:56 UTC [VERIFIED]: commit
  `df65a20f68f46ec36314a0b77fbf446da86b1f23` — **sama** dengan HEAD
  dossier; lisensi CC-BY-4.0; README memuat contoh sosis persis
  (emosi lapar-sebagai-kesepian, objek sosis terakhir, gambar akhir
  cahaya kulkas mati; shot 0,0–1,6 wide 24mm statis, cut 1,6–3,4
  medium 50mm push-in, cut 3,4–5,0 makro 100mm), kata terlarang
  (cinematic, epic, stunning, masterpiece, beautiful lighting, dynamic
  camera, "he is sad"), tujuh hukum termasuk rumus adegan, hukum tiga
  detail, Rule of Six 51/23/10/7/5/4, tiga tugas shot, blocking/
  Fincher, tangga ritme, kartu shot 14 kolom + lima jangkar, urutan
  baca dramaturgy → universal-rules → satu berkas model → modul tugas
  → cek, dan klaim model (Seedance s.d. 2.5, Kling s.d. 3.0
  Turbo/Omni, Veo 3/3.1, Nano Banana 3, GPT Image 2.6 — klaim penulis).
- Dibaca: `research/visual-skills-smixs.md`,
  `demos/visual-skills-smixs/index.html` + `screenshot.png` yang sudah
  ada, `skills/visual-skills-smixs/SKILL.md`. Entri `data/catalog.json`
  slug ini tidak terbaca langsung (exec terhalang, lihat blocker).
  Berkas referensi seedance/kling/universal-rules/image tetap belum
  dibaca isinya (fetch lanjutan kena rate-limit 429, tidak diulang).

## Perbandingan nyata (README sumber vs demo)

Cocok: rumus adegan lima unsur, timing/lensa tiga shot, kata terlarang
ditampilkan, Rule of Six persis angka, kredit Serge Shima CC BY 4.0 di
footer demo + skill, contoh diringkas kata sendiri.

Perbedaan ditemukan:

1. **Cut vs gerak halus**: sumber menegaskan *cut* di 1,6 dan 3,4 dtk;
   demo menganimasikan kamera+aktor berpindah 900ms easing kubik
   antar-shot. Timing pemicu benar, bahasa geraknya berlawanan dengan
   montage sumber. Usulan: lompat instan (cut) pada 1,6/3,4, gerak
   hanya push-in di dalam shot 2.
2. **Pembangun Veo kehilangan slot gaya**: urutan repo subjek →
   lingkungan → kamera → cahaya → **gaya** → audio → durasi; demo
   melompat cahaya → dialog → audio. Usulan: tambah field gaya.
3. Deteksi kata terlarang demo tidak mencakup "he is sad".
4. Cakupan: skill `image`, Seedance/Kling, retention, Style Roulette
   hanya diringkas teks; denah blocking + pembangun prompt alat buatan
   demo, palet `#0d0d10/#e8b13c` keputusan demo (dossier mengakuinya).
Semua usulan **belum diterapkan** (blocker di bawah).

## Blocker screenshot + perbaikan file

Hasil listing repo via exec memicu peringatan keamanan eksekusi sistem:
isi repo tidak boleh dijalankan/diedit tanpa persetujuan eksplisit.
Audit read-only: tidak ada screenshot sumber/hasil baru viewport sama
atau frame berurutan montage di `docs/screenshots/audit-1-1/`;
perbandingan memakai README sumber commit yang sama, kode demo, dan
`screenshot.png` demo yang sudah ada. Pembuka: persetujuan eksplisit
menjalankan headless screenshot/frame demo + mengedit demo slug ini.

## Vonis

**deviasi-tercatat** — hukum, contoh, timing shot, dan atribusi persis
repo pada commit yang sama; tetapi transisi montage demo melanggar cut
sumber, slot gaya Veo hilang, dan cakupan dipersempit ke satu adegan +
satu model. Bukan terverifikasi-1-1.

## Standar visual tambahan Maringai (2026-12-15)

Contoh visual harus sangat keren dan layak pajang landing/katalog,
memakai skill UI/motion terpasang, tetap setia identitas sumber:
dramaturgi film, bukan dashboard generik. Peningkatan wajib saat
perbaikan diizinkan — denah blocking jadi panggung sinematik dengan
kerucut kamera, kulkas, dan jam terbaca dalam satu frame; montage
memakai cut keras 1,6/3,4 dtk sesuai sumber (push-in hanya di shot
2); Rule of Six dan tiga kartu shot tetap presisi angka; screenshot
akhir menangkap shot 2/3 yang hidup, bukan denah kosong.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- Montage kini **cut keras** di 1,6 dan 3,4 detik (kamera+aktor
  melompat); satu-satunya gerak halus adalah push-in kamera di dalam
  shot 2. Linimasa film di bawah panggung menandai CUT 1,6 / CUT 3,4
  dengan proporsi 32/36/32% dan lensa 24/50/100mm persis sumber.
- Panggung blocking ditingkatkan: lantai ubin, jendela malam, busur
  pintu, jam dinding berjarum, sosis terakhir di rak kulkas, kerucut
  cahaya kulkas menyala di shot 2 dan mati di gambar akhir shot 3.
  Montage berputar otomatis sekali (kecuali reduced-motion).
- Pembangun Veo: field **gaya** ditambah; urutan prompt kini
  subjek → lingkungan → kamera → cahaya → gaya → dialog → audio →
  durasi (terverifikasi headless). Deteksi kata terlarang mencakup
  "he is sad" (terverifikasi: peringatan menyebut cinematic + he is sad).
- Screenshot shot 2 hidup (cahaya kulkas menyala):
  `demos/visual-skills-smixs/screenshot.png` +
  `docs/screenshots/audit-1-1/visual-skills-smixs-hasil.png` dan
  `-hasil-shot2.png`; gambar akhir shot 3: `-hasil-shot3.png`.
- Vonis tetap **deviasi-tercatat** (cakupan satu adegan + satu model);
  tiga perbedaan yang ditemukan audit sudah beres. `catalog.json`
  tidak diubah.
