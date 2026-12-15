# Audit 1:1 — demon-ugc-kit

Tanggal: 2026-12-15 (WIB). Vonis: **partial-terhalang** (situs sumber mati;
tidak ada yang bisa diklaim 1:1 terhadap isi kit).

## Bukti sumber vs hasil

- Sumber: `curl -i https://demonugckit.netlify.app/` 2026-12-15 16:03 WIB
  menjawab **HTTP 503**, `Server: Netlify`, body
  `{"error":"usage_exceeded","message":"Usage exceeded"}` [VERIFIED].
  Ini titik bukti ketiga: fetch teks terbaca → cek live browser
  "Site not available" (02:32–02:38 WIB) → 503 usage_exceeded (16:03 WIB).
- Screenshot: `docs/screenshots/audit-1-1/demon-ugc-kit-sumber.png`
  (respons JSON asli dirender lokal; browser headless subagen tidak bisa
  menembus proxy egress, jadi bukan tangkapan live) dan
  `demon-ugc-kit-hasil.png` + `demon-ugc-kit-hasil-catatan.png`
  (viewport sama 1280×800).
- Perbandingan layout/tipografi/warna/teks/interaksi terhadap halaman kit
  asli: **tidak mungkin** — halamannya tidak ada. Teks historis dari fetch
  2026-12-15 (badge FREE, gerbang 3 langkah) tetap satu-satunya catatan isi.

## Perbedaan yang ditemukan + perbaikan

1. Demo lama berhenti di bukti 02:32 WIB. Diperbarui: kartu terminal
   menampilkan respons 503 persis, garis waktu ditambah titik 16:03 WIB,
   teks "terakhir terverifikasi" diperbarui.
2. Visual lemah/generik → judul diperbesar (72px), latar gradien teal
   lembut, kartu terminal gelap ber bayangan, siluet wireframe halaman lama
   berlabel eksplisit "bukan tangkapan layar" agar tidak dikira desain sumber.
3. Interaksi diuji headless: tombol catatan membuka panel historis,
   tombol cek-lagi simulasi berlabel; 0 error console, mobile 390px
   overflow-x 0.

## Deviasi + sebab

- Demo adalah catatan jujur situs mati, bukan rekreasi kit — sebab: sumber
  mati, isi kit tidak pernah diunduh, mengarangnya = slop.
- Warna/font/spacing halaman asli tidak terukur dan tidak diklaim.
- Pembuka: situs hidup lagi atau arsip resmi penulis; lalu audit gerbang
  (tempel tautan + follow hanya dengan izin Maringai) dan isi kit.

## Vonis

**partial-terhalang.** Fidelitas katalog tidak diubah (partial terhalang
sudah benar).
