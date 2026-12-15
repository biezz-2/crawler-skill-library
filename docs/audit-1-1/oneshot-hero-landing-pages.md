# Audit 1:1 — oneshot-hero-landing-pages

Tanggal audit: 2026-12-15. Slug ini saja; `data/catalog.json` tidak disentuh,
tidak commit, tidak beli/daftar/gated, tidak generate video berbayar.

## Bukti yang benar-benar diperiksa

- `research/oneshot-hero-landing-pages.md`,
  `skills/oneshot-hero-landing-pages/SKILL.md`, `example.svg`,
  `demos/oneshot-hero-landing-pages/index.html` dibaca penuh.
- Sumber sah: clone `nroadley/Creating-Oneshot-Hero-Landing-Pages` @
  `83a1abeb7fd8de76682e2b3f228231d59813884b` (MIT, 5 commit, 139 bintang
  saat audit, 12 fork), README + SKILL.md dibaca penuh dari clone,
  halaman GitHub dibuka + screenshot. Pipeline 4 langkah, generator
  Omni, scaffold scrub, pedoman desain diverifikasi dari teks repo.
- Screenshot/frame `docs/screenshots/audit-1-1/`:
  `oneshot-hero-landing-pages-sumber.png` (GitHub repo),
  `-hasil-sebelum.png`, `-hasil.png` (progres 0,12),
  `-hasil-fase1.png` (0,45), `-hasil-fase2.png` (0,80),
  `-hasil-mobile.png` (390x844, progres 0,12).
- Timing parallax diukur headless pada progres
  0 / 0,025 / 0,05 / 0,24 / 0,45 / 0,7 / 0,94 / 1 (di bawah).

## Perbedaan ditemukan

1. **Tinggi scrub 320vh**, scaffold repo 400vh (deviasi lama tercatat
   tapi tidak perlu).
2. **Opacity fase 0 salah timing**: demo memaksa opacity 1 sejak
   progres 0; scaffold `calcOpacity(p,0,0.05,...)` memberi 0 di
   progres 0 dan 0,5 di 0,025. Tidak tercatat sebagai deviasi.
3. **Pointer-parallax kursor + hint "GULIR ↓ SCRUB 10 DETIK"** tidak ada
   di scaffold; hint adalah HUD di atas media yang dilarang pedoman repo.
4. Font demo jatuh ke Georgia/system (tidak memuat Cormorant Garamond +
   Plus Jakarta Sans scaffold); gradien 62/32% vs scaffold 60/30%;
   posisi fase dan padding nav scrolled meleset sedikit.
5. Dossier salah fakta: SKILL.md disebut 509 baris (asli 285), bintang
   137 (audit 139). Skill kami tidak menyebut bahwa opacity/translate
   memakai progres target sedangkan lerp 0,15 hanya untuk seek video.

## Perbaikan dilakukan

- Hero kini 400vh sticky 100vh; opacity tiga fase persis scaffold
  (0–0,05/0,20–0,28, 0,28–0,38/0,55–0,65, 0,65–0,75/0,90–0,98),
  translateY -40p / (0,45-p)*30 / (0,80-p)*30 dari progres target,
  lapisan di-lerp 0,15 per frame rAF meniru seek video, nav blur
  `rgba(8,9,13,.85)` setelah scrollY > 80 dengan padding 16px,
  gradien hitam 60% bawah/30% atas, palet `#08090d`/`#f7f5f0`,
  Google Fonts Cormorant Garamond + Plus Jakarta Sans dimuat.
- Pointer-parallax dan hint HUD dihapus. Adegan SVG diperkaya (sinar,
  rosette gitar, vignette, grain) tanpa mengubah identitas Lumina;
  preset Lumina/Nomad Foils/Kyoto tetap contoh README, teks orisinal.
- Pengukuran headless setelah perbaikan (opacity fase 0/1/2):
  p=0 → 0/0/0; 0,025 → 0,5/0/0; 0,05 → 1/0/0; 0,24 → 0,5/0/0;
  0,45 → 0/1/0; 0,7 → 0/0/0,5; 0,94 → 0/0/0,5; 1 → 0/0/0.
  Tinggi hero terukur 3200px pada viewport 800px = 400vh.
- Dossier dikoreksi (285 baris, 139 bintang, deviasi 320vh dicabut);
  skill mencatat target-vs-lerp + fase 0 mulai opacity 0. Screenshot
  katalog diregenerasi dari frame progres 0,12 (frame atas persis
  scaffold memang tanpa headline). JS `node --check` lolos,
  validator 0 error, 22 unit test lolos; preset Kyoto teruji headless.

## Deviasi tersisa (tercatat, jujur)

- Medium hero lapisan SVG prosedural, bukan `<video id="hero-video">`
  Omni 10 detik 16:9 seperti diwajibkan repo; tidak ada generate
  Nano Banana/Omni (butuh Antigravity + GEMINI_API_KEY + kuota).
  Panel prompt hanya mengganti teks lokal, dilabeli simulasi.
- Nama/ketersediaan model preview tidak diverifikasi ke Google.
- `prefers-reduced-motion` mematikan lerp lapisan (tambahan aksesibilitas
  di luar scaffold).

## Vonis

**1:1 dengan deviasi tercatat** — pipeline, pedoman desain, dan seluruh
angka scrub/timing terukur sama dengan scaffold repo @ 83a1abe; medium
video diganti SVG berlabel. Bukan terverifikasi penuh. Saran katalog
(tidak diedit di sini): deskripsi katalog masih menyebut demo 320vh,
perlu diperbarui jadi 400vh oleh pemilik katalog.
