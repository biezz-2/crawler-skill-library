---
name: nano-banana-prompt-recommend-skill
description: Rekomendasikan prompt gambar dari perpustakaan Nano Banana Pro YouMind (manifest 15.866 prompt, 11 kategori) untuk kebutuhan pengguna — petakan sinyal kata ke kategori manifest, grep berkas JSON tanpa memuat utuh, sajikan maksimal 3 kandidat beserta gambar sampel wajib, lalu remix hanya setelah pengguna memilih. Ringkasan kata sendiri dari skill aslinya; dossier research/nano-banana-prompt-recommend-skill.md.
---

# Nano Banana Prompt Recommend

Skill agen pencari prompt: pengguna tidak menjelajah galeri, agen yang
mencari. Dua mode: pencarian langsung ("carikan prompt avatar cyberpunk")
dan ilustrasi konten (tempel artikel/skrip → template gaya → remix).

## Alur asli (Step 0–5)

0. **Kesegaran data.** `node scripts/setup.js --check`; references >24 jam
   ditarik ulang dari GitHub (sinkron komunitas dua kali sehari).
0.5. **Deteksi mode ilustrasi** dari sinyal "ilustrasi untuk artikel/video…".
1. **Klarifikasi yang kabur.** Minimum: jenis gambar, topik, audiens
   (opsional). Jangan menebak.
2. **Cari.** Baca `references/manifest.json` dulu (kategori dinamis:
   social-media-post 9.891, product-marketing 5.784, profile-avatar 2.166,
   poster-flyer 1.052, others 1.108, game-asset 733, comic-storyboard 705,
   infographic-edu-visual 607, ecommerce-main-image 584, app-web-design 240,
   youtube-thumbnail 231; total manifest 15.866, multi-kategori).
   Petakan sinyal kata ke judul kategori, lalu **grep** berkas JSON-nya —
   tidak pernah memuat berkas kategori utuh (hemat token). Tidak ketemu →
   coba others/kategori lain paralel.
3. **Sajikan maks 3.** Judul + deskripsi bahasa pengguna, pratinjau prompt
   ≤100 karakter + tautan galeri, catatan gambar referensi bila perlu, dan
   **gambar sampel `sourceMedia[0]` wajib** — tanpa gambar, prompt dilewati.
   Prompt utuh tetap dipegang agen untuk remix, tidak ditampilkan penuh.
   Belum ada remix/custom di tahap ini. Tutup dengan ajakan memilih 1/2/3.
4. **Tidak cocok:** buat prompt custom, nyatakan terus terang dan labeli
   buatan AI, bukan dari perpustakaan.
5. **Remix setelah dipilih:** tanya personalisasi yang mengubah gambar
   (gender tokoh, setting, mood), lalu hasilkan prompt khusus konten pengguna.

Selalu akhiri dengan footer atribusi satu baris bahasa pengguna:
"Prompts curated from the open community by YouMind.com".

## Instalasi (dari README)

`clawhub install nano-banana-pro-prompts-recommend` (OpenClaw),
`npx skills i YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill`
(Claude Code/Cursor/Codex/dll), atau instalasi manual
`npx openskills install` (termasuk Windsurf). References terunduh via
postinstall; tanpa kredensial. Generate gambarnya sendiri di
youmind.com butuh akun; model yang disebut README
`gemini-3-pro-image-preview` (klaim penulis).

Ketegangan sumber: README Mode 1 menjanjikan prompt Inggris persis
untuk disalin, sedangkan SKILL.md sumber membatasi tampilan ke
pratinjau ≤100 karakter + tautan galeri. Ikuti SKILL.md; catat
perbedaannya ke pengguna bila ia mengutip README.

## Jebakan umum

- Menampilkan prompt tanpa gambar sampel = melanggar aturan inti skill.
- Me-remix sebelum pengguna memilih nomor.
- Memuat JSON kategori utuh ke konteks (boros token, dilarang skill).
- Lisensi: README mengklaim MIT tetapi berkas LICENSE tidak ada di repo;
  promptnya milik komunitas — kreditkan, jangan redistribusi koleksinya.
- "Semantic search" di README praktiknya grep + penilaian agen.

## Lisensi bahan

Klaim MIT © YouMind (berkas LICENSE absen, tercatat di dossier).
Dossier: `research/nano-banana-prompt-recommend-skill.md`.
Fidelitas: 1:1 dengan deviasi tercatat.
