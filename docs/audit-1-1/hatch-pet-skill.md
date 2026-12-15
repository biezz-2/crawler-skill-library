# Audit 1:1 — hatch-pet-skill

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (kontrak
atlas/timing persis dan kini terhitung bersih; visual prosedural menggantikan
generasi $imagegen).

## Bukti yang diperiksa

- Dossier `research/hatch-pet-skill.md`, skill `skills/hatch-pet-skill/SKILL.md`,
  demo `demos/hatch-pet-skill/index.html`.
- Sumber resmi: skill hatch-pet di repo openai/skills (Apache-2.0). Pembukaan
  halaman repo sesi ini terhalang HTTP 429 dan tidak diulang; parameter sumber
  dari clone terverifikasi dossier (HEAD `49f948f`, SKILL.md + references
  dibaca penuh). Panel parameter:
  `docs/screenshots/audit-1-1/hatch-pet-skill-sumber.png` (bukan screenshot repo).
- Screenshot: `hatch-pet-skill-hasil-awal.png`, `-hasil.png`, `-hasil-mobile.png`,
  `-banding.png`, frame video `hatch-pet-skill-frame-video.png`
  (example.mp4 ffprobe 960x540@30, 6,0 dtk, 180 frame; state
  running-right/jumping/waving/review berganti sesuai label).

## Timing animasi terukur

Loop per baris dari tabel durasi demo (= animation-rows.md dossier), dihitung
dari konstanta demo: idle 1100 ms/6f, running-right 1060/8, running-left
1060/8, waving 700/4, jumping 840/5, failed 1220/8, waiting 1010/6,
running 820/6, review 1030/6. Total 57 sel terpakai, 15 kosong.
Preview memakai rantai setTimeout dengan delay = durasi frame yang sedang
ditahan (dievaluasi saat penjadwalan), jadi tahan per frame persis tabel;
redraw atlas penuh tiap frame adalah biaya render, bukan pengubah jadwal.

## Perbedaan ditemukan + perbaikan (hanya slug ini)

1. **Kontaminasi sel kosong (cacat kontrak nyata).** Validasi alpha terhitung
   yang ditambahkan audit ini menunjukkan awalnya hanya 13/15 sel tak terpakai
   bersih: daun/telinga pet baris running-right (bob -7) bocor ke sel idle
   kolom 6-7, dan lompatan jumping bob -42 bocor ke baris di atasnya.
   Diperbaiki: pet atlas diskala 0,92 dan digeser turun (cy +22), bob jumping
   dilunakkan ke [7,-12,-26,-12,5], dan tiap sel di-clip persis rect selnya
   saat menggambar atlas. Hasil terhitung ulang: **15/15 sel kosong alpha
   maks 0, 57/57 sel terpakai non-kosong** (sampling tiap 4 px; clip menjamin
   seluruh piksel). Checklist validasi di demo kini menampilkan angka
   terhitung ini, bukan klaim statis.
2. **Nama berkas unduhan tidak cocok pet.json.** Tombol mengunduh
   `spritesheet.png` sedangkan pet.json menunjuk `spritesheet.webp`.
   Diperbaiki: ekspor `spritesheet.webp` (canvas toBlob image/webp, fallback
   PNG bila browser tidak mendukung), label tombol diperbarui.
3. Label baris "1100 ms/loop" patah dua baris di screenshot; diperbaiki
   font 10px + nowrap.

## Deviasi tersisa

- Visual kucing prosedural (gaya stiker, salah satu preset sah) menggantikan
  generasi $imagegen per strip + pipeline Python; demo adalah demonstrasi
  kontrak, bukan pet produksi. Tanpa brand discovery, layout guide, chroma
  key, worker, repair flow.
- Atlas pet diskala 0,92 di dalam sel (margin aman), preview besar tetap
  skala penuh; running-left cermin per-frame saat render (setara semantik
  derive script, urutan/timing dipertahankan).
- Screenshot repo sumber langsung belum ada (429); banding memakai panel
  parameter dossier.

## Verifikasi

- `node --check` lolos; dump-dom headless menampilkan validasi 15/15 + 57/57;
  screenshot akhir dirender ulang; validate.py OK 0 error. catalog.json tidak
  diubah, tidak commit.
