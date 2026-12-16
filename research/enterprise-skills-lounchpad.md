# Dossier: enterprise-skills-lounchpad

Status fidelitas: `1:1 dengan deviasi tercatat` — katalog publik dan dinding
akses dari pengamatan browser live 2026-12-15; isi skill di balik dinding
masuk tidak teramati. **Per 2026-12-16 deployment sumber sedang paused**
(lihat Gelombang 2 di bawah), jadi demo adalah permukaan historis
2026-12-15, bukan cermin situs live saat ini.

## Sumber yang benar-benar dibuka

- [VERIFIED] Browser live Maringai 2026-12-15 02:32–02:39 WIB (hanya baca):
  `skill.lounchpad.com` → `lounchpad.com`. Katalog premium AI skills
  enterprise; “Request Access” berhenti di dinding masuk Google; tidak ada
  harga publik.
- [VERIFIED] Alat baca teks 2026-12-15: judul “Skill Engineer: Free Design
  Tool With One-Click Prompts and Designs”, isi SPA tidak terekstrak — celah
  visual kini tertutup pengamatan live.
- [VERIFIED] Perhatian ejaan: domainnya `lounchpad.com`; pos kurator pernah
  menulis `skill.launchpad.com` (domain berbeda).

## Bahan persis + bukti (live 2026-12-15)

- Klaim 300+ skills dan revenue besar — **klaim pemasaran situs, belum
  terverifikasi**; angka revenue tidak dikutip.
- 38 kartu tampil, masing-masing dengan angka unduhan (**klaim situs, belum
  terverifikasi**; nilai persis tidak tercatat) + tombol “Connect Now”
  berikon Claude.
- Nama + versi tercatat persis (12 dari 38): Skill Engineer V39,
  Motion Magic M12, Graphic Designer VD28, Animation Studio A15,
  UI Component UI7, Icon Generator I5, Motion Templates M11,
  Color Palette D7, Typography Master D6, 3D Design 3D4,
  DesignFlow HF21, ComputeMax HS18. Sisanya tidak tercatat — tidak dikarang.
- Stack disebut: Claude, React Native/Flutter, AWS/GCP/Azure,
  Docker/Kubernetes, CI/CD.
- Akses tertutup: Request Access/Connect berhenti di dinding masuk Google;
  tidak ada harga publik, tidak ada isi skill yang terbaca publik.

## Parameter desain teramati

- Hitam pekat, hero besar di tengah, grid 3 kolom kartu skill gelap.
- Aksen biru dan oranye-coral.
- Reveal blur: baris kartu bawah muncul dari blur saat scroll.
- Hex/font persis tidak terukur; demo memakai token setara visual (deviasi).

## Lisensi

- Belum terverifikasi: ketentuan pakai skill di balik dinding masuk tidak
  terbaca. Skill pihak ketiga adalah instruksi yang dijalankan agenmu —
  baca isinya baris demi baris sebelum dipasang, bila akses diberikan.

## Deviasi dari 1:1 + alasan

- Demo menampilkan 38 kartu: 12 bernama persis + 26 generik berlabel
  “kartu lain di katalog situs” (jumlah sama dengan tampilan live tanpa
  mengarang 26 nama sisanya).
- Angka unduhan tidak dikarang: kartu demo berlabel “angka klaim situs”.
- Deskripsi singkat kartu adalah ringkasan demo dari namanya, bukan teks situs.
- Dinding masuk Google ditiru sebagai modal; tidak ada login sungguhan.
- Reveal blur saat scroll direproduksi dengan IntersectionObserver;
  pencarian kartu adalah tambahan demo.

## Yang tidak terverifikasi

- Isi/format skill sebenarnya, harga, lisensi, kebenaran klaim 300+ skills,
  angka unduhan dan revenue, 26 nama kartu sisanya.

## Gelombang 2 — pemeriksaan ulang 2026-12-16

- [VERIFIED] `https://lounchpad.com/` dan `https://skill.lounchpad.com/`
  sama-sama HTTP 402 `DEPLOYMENT_DISABLED` (Vercel, body "Payment required /
  DEPLOYMENT_DISABLED"), terverifikasi dari VM Muse dan dari host biezz
  (curl header + Chrome headless). Screenshot sumber 1440x900:
  `docs/screenshots/webui-gelombang2/enterprise-skills-lounchpad/source-1440x900.png`
  — isinya halaman Vercel "This deployment is temporarily paused", bukan
  katalog. Alat baca teks masih mengembalikan crawl lama 2026-12-15
  (judul "Skill Engineer: Free Design Tool…", isi SPA kosong); itu bukan
  bukti situs masih hidup. Tidak ada pendaftaran/login/bypass Request Access.
- Akibatnya material asli (font/hex/aset/26 nama kartu) tidak bisa diukur
  ulang; demo mempertahankan permukaan teramati live 2026-12-15 dan kini
  memasang banner status paused di atas hero + teks modal/footer bertanggal,
  supaya tidak menyajikan situs mati sebagai live.
- Perbaikan demo gelombang 2: banner status sumber; baris meta kartu tidak
  lagi membungkus tombol Connect Now ke baris kedua (label dipendekkan
  "↓ angka klaim situs"); glyph kartu gradien diganti tile datar gelap
  berhuruf coral/biru (anti slop, tetap aproksimasi berlabel); hitungan
  katalog "38 kartu · 12 tercatat · 26 generik" di toolbar dan ikut berubah
  saat pencarian; mode screenshot `?katalog` deterministik (transisi reveal
  dimatikan) setelah screenshot tall sempat menangkap kartu tak terlihat.
- Bukti hasil: `result-1440x900.png`, `result-modal-1440x900.png`,
  `result-mobile-390x844.png`, `compare-source-vs-result.png` di folder
  screenshot gelombang 2 yang sama; `demos/enterprise-skills-lounchpad/screenshot.png`
  diperbarui 1280x1750 (hero + katalog). Dump DOM headless: 38 elemen kartu.
  Semua screenshot dilihat visual.
- Fidelitas usulan tetap `1:1 dengan deviasi tercatat` (deviasi lama di
  atas + banner status adalah tambahan demo yang disengaja). Jangan naikkan
  ke terverifikasi penuh: tidak ada perbandingan pixel terhadap katalog
  asli, dan sumbernya kini paused. Bila deployment hidup lagi, ukur ulang
  token/nama kartu sebelum mengubah status.
