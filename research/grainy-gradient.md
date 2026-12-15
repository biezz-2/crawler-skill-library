# Dossier: grainy-gradient

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/grainy-gradient — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/grainy-gradient/SKILL.md`
  (1002 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Grainy gradient (ElevenLabs-style covers); Why it looks premium; Build recipe (HTML + CSS + Canvas, no images, no libraries); Tuning that works (tested against the reference); Palettes from the post (top to bottom); Copy-paste prompt (from the post, translated); Adapt it; Check before delivery.
- Berkas di folder sumber (2): `SKILL.md`, `examples/index.html`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| HTML/CSS/Canvas tanpa library | bahan/alat skill | inventaris clone [VERIFIED] |
| Palet dari post asal | bahan/alat skill | inventaris clone [VERIFIED] |
| examples/index.html di sumber | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Latar/cover gradien lembut premium: blob warna ter-blur plus lapisan grain halus, pola garis putih tipis opsional, murni HTML/CSS/Canvas tanpa gambar. Palet dan tuning diuji terhadap referensi post asalnya. [VERIFIED frontmatter sumber]

Alur inti: Pilih palet dari daftar teruji → Gambar blob warna, blur besar → Tambahkan grain halus di atasnya → Pola garis putih tipis bila perlu → Cek hasil sebelum kirim: lembut, tidak banding.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `grainy-gradient` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/grainy-gradient/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Cover lembut ala ElevenLabs / wallpaper macOS" — Blob blur + grain · tanpa gambar. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/grainy-gradient/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menggambar ulang teknik blob+grain di canvas sendiri; geser slider untuk kekuatan grain.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.
