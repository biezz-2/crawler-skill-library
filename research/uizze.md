# Dossier: uizze

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **partial terhalang**
untuk visual/harga halaman utama (landing JS, teks yang terbaca sangat tipis;
halaman harga resmi tidak terbaca), **1:1 dengan deviasi tercatat** untuk
struktur kerja dari docs + repo resmi. Visual situs asli tidak terukur —
warna/font demo adalah keputusan editorial sendiri.

## Sumber yang benar-benar dibuka

- https://uizze.com/ — dibuka 2026-12-15 [VERIFIED terbatas]: judul "UI taste
  for agents", slogan "Show AI what good looks like", perbandingan
  Without/With Uizze memakai contoh layar cerita bergambar hutan
  ("The Boy and The Mountain Bear"), tab Agent/Mobile/Web, meta deskripsi
  "UI reference tools for AI coding agents with real screens, journeys, and
  licensed design materials", meta harga 9 USD. Selebihnya tidak terbaca
  dari teks (halaman JS) — dicatat terhalang, tidak ditebak.
- https://uizze.com/docs — dibuka 2026-12-15 [VERIFIED]: dua tool MCP,
  contoh tanya, alur bernomor 01 Connect, 02 Inspect, (03 Reference tidak
  berjudul di teks terbaca), 04 Materials, 05 Build, 06 Review.
- https://github.com/uizze/uizze — dibuka 2026-12-15 [VERIFIED]: repo publik,
  lisensi MIT, commit `63e3b0903250dcbefbd13dbcd212afadafc52850`, 407 star,
  README berisi 5 skill, perintah instal, koneksi MCP, contoh prompt, lisensi.
- Pencarian web 2026-12-15 (ulasan/direktori pihak ketiga) [LIKELY]: ukuran
  katalog, rincian harga, nama tool ketiga, gerbang anti-slop. Angka-angka
  itu tidak muncul di docs/repo yang dibuka, jadi tidak dikutip sebagai fakta.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| 5 skill gratis: `uizze-ui`, `ui-design`, `anti-ui-slop`, `image-to-ui`, `ui-radar` | Panduan desain yang bekerja di kode/komponen/aset proyek; tanpa akun/MCP | README repo [VERIFIED] |
| Instal: `npx skills@latest add uizze/uizze` (opsi `--skill`, `-a claude-code -a cursor -y`, `-g`) | Satu perintah dari root proyek; Claude Code/Cursor/Codex/Copilot | README repo [VERIFIED] |
| Skill terpisah `ui-taste` + `ios-design` dari `https://uizze.sh`; sumber `https://uizze.com` mendukung `anti-ui-slop`, `ui-design`, `ui-radar` | Distribusi alternatif | README repo [VERIFIED] |
| MCP hosted `https://uizze.com/mcp`, auth Bearer token dari dashboard berbayar atau MCP OAuth | Setup prompt disalin ke agen; token hanya di konfigurasi lokal/env, tidak di repo/URL/screenshot/log | Docs + README [VERIFIED] |
| `find_ui_references` | Sampai 3 layar terekam nyata per halaman + screenshot + teks/layout; tanpa kecocokan persis, hasil terdekat dilabeli apa adanya | Docs [VERIFIED] |
| `find_ui_materials` | Font, ikon, animasi terikat event, Web Pack untuk peran yang hilang; material bawaan membawa cakupan terverifikasi + tanda terima bertanda tangan; dependensi eksternal tetap ditandai eksternal | Docs [VERIFIED] |
| Pack → `DESIGN.md` | Untuk web UI baru tanpa fondasi: agen boleh mengusulkan sampai 3 Pack, menunggu pilihan; Pack terpilih jadi DESIGN.md proyek; file lama tidak pernah diganti diam-diam | Docs [VERIFIED] |
| Browsing referensi di web gratis tanpa akun; MCP butuh paket berbayar | Batas gratis/berbayar | README repo [VERIFIED] |
| Katalog 800.000+ layar web/iOS, 35.000 elemen, 14.000 design system, font berlisensi | Klaim ukuran | Hanya pihak ketiga [LIKELY] |
| Harga $9/bln, $85/thn, $199 lifetime (promo musiman lebih murah disebut) | Paket MCP | Meta situs 9 USD [VERIFIED]; rincian hanya pihak ketiga [LIKELY], halaman harga resmi tidak terbaca |

## Parameter terukur (dari teks/docs/repo)

- Alur 6 langkah persis docs: 01 Connect (satu endpoint + token/OAuth) →
  02 Inspect (komponen, gaya bersama, perilaku, layar tetangga; tugas utama
  pengguna diidentifikasi sebelum keputusan visual) → Reference (bukti untuk
  satu keputusan konkret; satu hasil kuat cukup; referensi adalah bukti,
  bukan templat) → 04 Materials (hanya peran yang hilang) → 05 Build
  (spesifik produk; kebutuhan produk, sistem yang ada, aksesibilitas,
  perilaku platform, dan maksud eksplisit pengguna tetap otoritatif) →
  06 Review (inspeksi hasil render lokal, perbaiki kerusakan terlihat,
  regresi, paparan privasi, bukti aksesibilitas, komposisi yang menghalangi
  tugas) [VERIFIED].
- Contoh prompt resmi (pendek, berkredit Uizze): "Use Uizze to find pricing
  page examples, then tell me what ours is missing." dan dari README:
  memperbaiki halaman billing settings sambil memakai ulang komponen/token,
  mencakup state loading/error, cek desktop+mobile [VERIFIED].
- Struktur landing yang terbaca: hero "UI taste for agents" → perbandingan
  Without/With (contoh cerita bergambar) → tab Agent/Mobile/Web [VERIFIED
  terbatas]; urutan seksi lain tidak terbaca.
- Warna hex/font/ukuran/easing situs asli: **tidak terukur**. Demo tidak
  mengklaimnya; hijau hutan demo terinspirasi contoh cerita di landing,
  bukan token terukur.

## Lisensi

- Kode/teks buatan Uizze di repo: MIT; playbook desain bawaan mempertahankan
  Apache-2.0 + notice pihak ketiga (peta lisensi `LICENSING.md`); konten
  layanan mengikuti ketentuan Uizze [VERIFIED README].
- Material MCP berlisensi dengan cakupan terverifikasi + tanda terima;
  dependensi eksternal tetap eksternal [VERIFIED docs]. Screenshot referensi
  adalah bukti belajar, bukan aset untuk dikirim ulang [LIKELY dari prinsip
  docs "evidence, not templates"].
- Demo tidak menyalin screenshot/teks panjang; contoh layar cerita digambar
  ulang sebagai mock SVG/CSS sendiri.

## Yang tidak terverifikasi

- Visual persis landing (warna, font, animasi, seksi di bawah hero).
- Halaman harga resmi dan angka katalog dari sumber resmi.
- Isi tiap SKILL.md di repo (hanya tabel README yang dibuka), termasuk
  rincian gerbang anti-slop/`count-finish.mjs` dari pihak ketiga.
- Kualitas hasil MCP nyata (tidak ada akun/token yang dipakai).

## Deviasi dari 1:1 + alasan

- Demo mengikuti struktur kerja terverifikasi, bukan meniru landing:
  perbandingan tanpa/dengan pada layar cerita (contoh resmi landing),
  pemilih 5 skill + perintah instal yang bisa disalin, alur 6 langkah yang
  bisa dijalankan sebagai checklist, dan gerbang selesai anti-slop yang
  harus lolos semua sebelum tombol "selesai" aktif. Teks Indonesia ditulis
  ulang; nama skill/tool/langkah persis sumber.
- Harga/ukuran katalog tidak ditampilkan sebagai fakta di demo karena
  sumber resminya tidak terbaca; demo menautkan ke uizze.com/docs.

## Status fidelitas

**partial terhalang** (landing + harga resmi tak terbaca penuh) dengan
struktur kerja **1:1 dengan deviasi tercatat** dari docs/repo resmi.
