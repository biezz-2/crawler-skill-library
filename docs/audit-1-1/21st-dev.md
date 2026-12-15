# Audit 1:1 — 21st-dev

Tanggal audit: 2026-12-15. Slug ini saja; `data/catalog.json` tidak disentuh,
tidak commit, tidak beli/daftar/gated/salin komponen kreator.

## Bukti yang benar-benar diperiksa

- `research/21st-dev.md`, `skills/21st-dev/SKILL.md`, `example.svg`,
  `demos/21st-dev/index.html` dibaca penuh.
- Sumber sah: https://21st.dev/ dibuka via fetch teks dan screenshot
  headless publik. H1 "Just copy-paste real designs.", sub persis,
  nav Library/Product/Pricing + Search ⌘K + Log in + Get 21st free
  (CTA biru), frame aplikasi sidebar Explore (Components, Themes,
  Templates, Apps, Icons, Video, Bookmarks, Publish) + "Top today",
  12.000+, builders **5.194.947** saat audit, FAQ Free 2 copy/hari +
  5 Design Bug Bot, Copy prompt ke Claude Code/Cursor/Codex/Lovable,
  shadcn CLI, Number Ticker 12.4k + 454 bookmark, 25.431 installs
  minggu ini, contoh `shimmer-button.tsx`.
- Fetch teks https://21st.dev/pricing gagal 429 dan tidak diulang;
  harga di demo tetap mengacu dossier hari yang sama (Free 2/hari,
  Builder $6/bln tahunan, Builder+AI $15, Team $7.50) dan dilabeli
  tanggalnya. Homepage FAQ mengonfirmasi $6 + batas Free.
- Screenshot `docs/screenshots/audit-1-1/`: `21st-dev-sumber.png`,
  `21st-dev-hasil-sebelum.png`, `21st-dev-hasil.png`,
  `21st-dev-hasil-galeri.png`, `21st-dev-hasil-mobile.png` (390x844).

## Perbedaan ditemukan

1. **Angka basi/salah atribusi**: demo memajang 5.174.794 builders
   (sudah 5.194.947 saat audit); Shimmer Button diberi 25,4 rb install
   padahal 25.431 adalah installs minggu ini di homepage; Number
   Ticker menghitung ke 25.431 padahal kartu homepage 12.4k.
2. **Bug visual/HTML**: pratinjau kartu adalah `<button>` berisi
   `<button>`/input (invalid); browser memindahkan Shimmer Button jadi
   pill raksasa di dasar kartu (terlihat di screenshot sebelum).
3. **Perintah install palsu yang terlihat nyata**:
   `https://21st.dev/r/contoh-ravi/shimmer-button` bisa disalin dan
   dijalankan, padahal slug kreator karangan. Bertentangan dengan
   aturan skill sendiri (salin persis dari halaman komponen).
4. **Kuota terbakar walau copy gagal**: penghitung 2/hari naik sebelum
   clipboard berhasil.
5. Visual lama bersih tapi generik: nav Komponen/Template/Tema/Harga +
   Upgrade hitam, tanpa frame aplikasi/CTA biru identitas sumber.
   Dossier juga salah hitung 9 kartu (demo 10). Nav mobile rusak
   (kuota membungkus, header tinggi) setelah frame ditambah.

## Perbaikan dilakukan

- Identitas sumber ditiru: latar off-white `#faf9f5`, CTA biru elektrik,
  nav Library/Product/Pricing + Search ⌘K (berfungsi, Ctrl/Cmd+K juga),
  H1 + sub persis homepage, CTA Get 21st free/Browse components, frame
  aplikasi rounded besar berisi sidebar Explore + Top today + galeri.
  Sidebar jujur: Home/Components mereset filter, Bookmarks melaporkan
  list lokal, sisanya toast bahwa demo hanya 10 kartu contoh.
- Angka builders diperbarui + dilabeli live berubah; Shimmer installs
  jadi "contoh"; ticker menghitung ke 12.400 berlabel contoh homepage;
  footer menyatakan angka install kartu adalah contoh kecuali itu.
- Pratinjau kartu jadi `div role=button` keyboard-accessible; tidak ada
  lagi button bersarang (terverifikasi headless: 10 kartu, 0 nested).
- Perintah install memakai placeholder `<kreator-asli>` + peringatan
  ganti slug persis dari halaman komponen. Kuota simulasi hanya naik
  setelah clipboard berhasil (tes headless: clipboard ditolak, kuota
  tetap 0/2, dialog detail terbuka dengan perintah placeholder).
- Dossier dikoreksi (builders, 10 kartu, screenshot dibandingkan).
  `example.svg` diganti cover identitas 21ST. Screenshot katalog
  diregenerasi. JS `node --check` lolos, validator 0 error, 22 test lolos.

## Deviasi tersisa (tercatat, jujur)

- Katalog live 12.000+ tidak direplikasi; 10 kartu contoh orisinal
  berlabel `@contoh-…`, prompt ditulis sendiri, lisensi per kreator
  tetap belum terverifikasi menyeluruh.
- Harga detail belum diverifikasi ulang hari audit (429 di atas);
  mengacu dossier 2026-12-15 + konfirmasi FAQ homepage.
- Kuota/bookmark simulasi sesi lokal, bukan akun.

## Vonis

**1:1 dengan deviasi tercatat** — identitas, alur Copy prompt/install,
batas Free, dan struktur homepage/frame aplikasi cocok; isi katalog
contoh orisinal. Bukan terverifikasi penuh. Saran katalog (tidak diedit
di sini): tidak ada perubahan wajib.
