# Audit 1:1 — nanobanana-ppt-skills

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (struktur,
parameter, dan logika pemutar persis README; visual/transisi prosedural,
bukan hasil Nano Banana/Kling).

## Bukti
- Sumber sah dibuka: https://github.com/op7418/NanoBanana-PPT-Skills
  (README utuh, commit `0c18b9abde04ad42f4f62c7e9ead346b7bb39260`,
  v2.0.0, MIT 歸藏). Tidak daftar/beli/gated; tidak menjalankan kode repo,
  tidak memakai kunci Gemini/Kling berbayar.
- Dossier/demo/skill dibaca: `research/nanobanana-ppt-skills.md`,
  `demos/nanobanana-ppt-skills/index.html`,
  `skills/nanobanana-ppt-skills/SKILL.md`, entri katalog.
- Screenshot: [sumber](../screenshots/audit-1-1/nanobanana-ppt-skills-sumber.png) ·
  [hasil](../screenshots/audit-1-1/nanobanana-ppt-skills-hasil.png)
  (1280×900). Screenshot situs live gagal (Chromium headless VM:
  `ERR_TUNNEL_CONNECTION_FAILED`); berkas sumber kartu bukti berlabel jujur
  dari README resmi. Hasil juga disalin ke
  `demos/nanobanana-ppt-skills/screenshot.png`.
- Persis sumber [VERIFIED]: dokumen→`slides_plan.json`
  (cover/content/data)→gambar 16:9 Nano Banana Pro→transisi Kling→pemutar
  HTML→`full_ppt_video.mp4`; 2K 2752×1536, 4K 5504×3072, video
  1920×1080/24fps/H.264, statis 2 dtk, transisi 5 dtk, dua gaya
  gradient-glass/vector-illustration, contoh 5 slide 65%→92%.

## Perbedaan ditemukan
1. Dossier salah nama `prompts/transition_template.md` (benar
   `transition_base.md`) dan tidak mendaftar root `API_MANAGEMENT.md`,
   `ENV_SETUP.md`, `QUICKSTART.md`, `README_VIDEO_EXAMPLES.md`,
   `SECURITY.md`, `SETUP_COMPLETE.md`, `run.sh`.
2. Pemutar demo: ESC layar penuh belum ada; Spasi mengulang video utuh
   dari awal, bukan jeda/lanjut; End/thumbnail memakai transisi padahal
   logika repo hanya →/↓ yang bertransisi; statis slide terakhir kurang
   dari 2 dtk sesudah transisi.
3. Donut data berlabel “+27%” di atas cincin 92% (naik 27 poin, bukan
   donut 27%); `slides_plan.json` demo hanya berisi judul, bukan konten.
4. Visual: orb kaca menimpa teks subjudul sampul; gaya vector-illustration
   judul `margin-top:19%` mendorong kartu keluar slide (overflow);
   pill HUD wrap dua baris.
5. Skill belum memuat saran 20–25 halaman, PDF cetak browser, prompt
   transisi wajib Claude Code, pencarian `.env` naik ke `.git`/`.env`.

## Perbaikan (slug ini saja)
- Demo: ESC toggle layar penuh deck, Spasi/tombol jeda-lanjut sungguhan
  dengan sisa waktu, End/thumbnail lompat langsung, urutan video utuh
  pratinjau 2 dtk → (transisi demo 1,6 dtk + statis 2 dtk) termasuk slide
  terakhir, donut “92%” + catatan 27 poin, plan JSON berisi konten penuh
  parafrase contoh README, orb digeser/dikecilkan + teks di atasnya,
  margin judul vektor 10,5% + kartu lebih ringkas, pill HUD nowrap.
  Identitas gelap aurora + dua gaya bawaan dipertahankan.
- Skill + dossier diperbarui sesuai temuan. `data/catalog.json` tidak
  diedit, tidak commit.

## Deviasi tersisa
- Slide CSS/SVG prosedural, bukan gambar Nano Banana Pro; transisi animasi
  1,6 dtk, bukan klip Kling 5 dtk; tidak ada ekspor MP4/FFmpeg di demo.
  Kecepatan ~30/60 dtk per halaman dan kualitas teks gambar klaim README,
  belum teruji (butuh kunci berbayar). Isi SKILL.md/ARCHITECTURE/template
  repo tidak dibaca pada audit ini. Screenshot sumber live belum ada.

## Vonis
**1:1 dengan deviasi tercatat.** Visual layak pajang; jangan klaim
terverifikasi penuh sebelum generate gambar + transisi Kling sungguhan
dan screenshot sumber live dibandingkan frame-nya.
