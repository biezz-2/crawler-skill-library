# Awesome Nano Banana Pro Prompts (YouMind-OpenLab) — dossier

## Sumber yang benar-benar dibuka (2026-12-15)
- https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts — clone `--depth 1 --filter=blob:none --no-checkout` ke /tmp, HEAD `72dfb0a` (2026-11-28, "docs: auto-update README [skip ci]"); README.md (325.549 byte), LICENSE, struktur 40 berkas dibaca dari clone itu.
- Pencarian web pendukung (ringkasan pihak ketiga) hanya untuk konteks; angka di bawah dari README repo sendiri.

## Bahan persis + bukti
- Koleksi prompt untuk model gambar Google Nano Banana Pro, dikurasi YouMind OpenLab dari kiriman komunitas. README: "A curated collection of creative prompts for Google's Nano Banana Pro" + peringatan hak cipta: prompt dikumpulkan dari komunitas untuk edukasi, keberatan lewat issue.
- Statistik README: total **15.866 prompt**, 9 unggulan, terakhir diperbarui Sabtu 28 Nov 2026 16:01 UTC. Klaim "10.000+" di deskripsi repo. **Keduanya klaim penulis** — tidak dihitung ulang; README GitHub sendiri hanya memuat 129 entri (9 unggulan "Featured" + 120 "All Prompts", dihitung dari heading `### No.`).
- Galeri web youmind.com/nano-banana-pro-prompts (tidak dibuka interaktif): tabel README membedakan galeri (masonry grid, pencarian full-text + filter, generate satu klik, kategori) vs README (daftar linear, Ctrl+F).
- Kategori asli (41): Kasus guna 10 (Profile/Avatar, Social Media Post, Infographic/Edu Visual, YouTube Thumbnail, Comic/Storyboard, Product Marketing, E-commerce Main Image, Game Asset, Poster/Flyer, App/Web Design); Gaya 16 (Photography … Minimalism); Subjek 15 (Portrait/Selfie … Abstract/Background). Daftar lengkap ada di demo.
- Format entri README: judul bernomor, badge bahasa/unggulan/Raycast, Description, Prompt (blok kode), Generated Images (hosting cms-assets.youmind.com), Details (Author, Source X, Published, Languages).
- Argumen dinamis Raycast: sintaks `{argument name="quote" default="…"}` pada sebagian prompt (badge 🚀 Raycast Friendly); contoh unggulan No. 1 kartu kutipan, penulis Nicolechan (@stark_nico99), terbit 21 Nov 2025.
- 16 berkas README bahasa (en, zh, zh-TW, ja, ko, th, vi, hi, es, es-419, de, fr, it, pt-BR, pt-PT, tr). Struktur: scripts/generate-readme.ts + sync CMS, docs/CONTRIBUTING+FAQ, workflow update-readme — README dihasilkan otomatis dari CMS YouMind.

## Parameter terukur
- README 325.549 byte; 129 entri tampil; gambar contoh lebar 700px di README; kategori 10+16+15.
- Demo kami: 12 kartu sampel (judul asli), filter 3 grup kategori + cari, pratinjau SVG prosedural per kartu, panel detail; palet kertas #f6efdd / tinta #241d0e / kuning pisang #ffd94d (keputusan kami, bukan token galeri asli — galeri tidak dibuka).

## Lisensi
LICENSE repo: **CC BY 4.0**, © 2025 YouMind OpenLab. Tetapi prompt individual berasal dari komunitas/X dan README sendiri memberi peringatan hak cipta + jalur penghapusan — jadi demo hanya menampilkan satu kutipan prompt pendek berkredit (unggulan No. 1, dipotong) dan judul+ringkasan kata sendiri untuk sisanya; gambar hasil mereka tidak disalin.

## Tidak terverifikasi
- Jumlah 15.866 dan "terbesar di dunia" (klaim penulis; isi galeri/CMS tidak dihitung).
- Kualitas/keberhasilan prompt di model Nano Banana Pro (tidak ada generate yang dijalankan; berbayar/akun).
- Tampilan galeri youmind.com (tidak dibuka; hanya tabel perbandingan README).
- Status hak tiap prompt komunitas di luar lisensi repo.

## Deviasi dari 1:1 + alasan
- Bukan galeri masonry 15.866 entri: hanya 12 kartu sampel judul asli + struktur kategori persis, karena menyalin koleksi prompt mereka dilarang tugas ini dan gambar hasil milik penulis komunitas.
- Pratinjau prosedural menggantikan gambar hasil; prompt penuh tidak ditampilkan kecuali satu sampel pendek berkredit.

## Fidelitas
**1:1 dengan deviasi tercatat** — struktur kategori, format entri, statistik, dan mekanisme Raycast sesuai README yang dibuka; isi koleksi sengaja tidak direproduksi.

## Audit ulang gelombang 1 (2026-12-16)

### Sumber yang dibuka ulang
- Clone dangkal `https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts` ke /tmp: HEAD tetap `72dfb0a` (2026-11-28), README 325.549 byte, LICENSE CC BY 4.0 © 2025 YouMind OpenLab. Dihitung ulang dari teks README: 129 entri tampil (9 Featured + 120 All), 56 dari 129 berbadge Raycast Friendly, 267 rujukan gambar cms-assets.youmind.com, 16 berkas README bahasa.
- Distribusi 120 entri All menurut awalan judul: YouTube Thumbnail 20, Profile/Avatar 19, Comic/Storyboard 18, E-commerce Main Image 16, Infographic/Edu Visual 15, Product Marketing 15, Social Media Post 9, Game Asset 8. Poster/Flyer dan App/Web Design tidak muncul di 120 pertama README (hanya ada sebagai kategori galeri).
- Permukaan galeri `https://youmind.com/en-US/nano-banana-pro-prompts` dibaca 2026-12-16 (HTML + teks ter-render; screenshot langsung gagal karena Chrome headless tanpa proxy terautentikasi, jadi tidak ada tangkapan piksel sumber): judul "Nano Banana Pro Prompts: 10,000+ Free Examples", kotak generator (placeholder "Describe the image you want to generate…", Aspect Ratio Auto/1:1/16:9/9:16, tombol Generate), "30,000+ Free Image & Video Prompts", Trending Prompts, kartu berisi gambar + badge Featured + "BY @penulis" + tanggal + "View full prompt & copy" + cuplikan prompt + tombol "Generate image", bagian "All Prompts TOTAL: 15866" dengan chip kategori kasus guna + Sort + Filter, dan "Browse by Category" tiga sumbu (Use Cases/Styles/Subjects) yang isinya persis 41 kategori README. Palet terukur dari HTML galeri: tinta `#211d16`, kuning pisang `#ffe66d`, krem `#fffef0`, muted `#4e463c`, aksen ungu `#9b72cb`.

### Vonis demo lama
Bukan slop kosong: angka, taksonomi 41, dan 12 judul sampelnya akurat dan berlabel jujur. Tetapi permukaannya tidak mengikuti sumber sama sekali — editorial serif kertas #f6efdd buatan sendiri, panel 41 chip mendominasi layar pertama sebelum satu pun kartu terlihat, kartu seragam satu rasio (bukan masonry), tanpa penulis/tanggal/badge unggulan/Raycast per kartu, tanpa kotak generator. Sebagai penjelajah taksonomi ia bekerja; sebagai rekreasi galeri ia gagal. Karena itu dibangun ulang, bukan ditambal.

### Demo baru (2026-12-16)
`demos/awesome-nano-banana-pro-prompts/index.html` mengikuti permukaan galeri: topbar + badge rekreasi, hero, kotak generator (rasio Otomatis/1:1/16:9/9:16; tombol jujur bahwa generate berjalan di youmind.com, tidak memanggil model), strip statistik, "Semua Prompt TOTAL 15.866 (klaim galeri; sampel 18)", chip kasus guna Semua+10, cari, urut (unggulan/terbaru/judul), panel Filter 41 kategori tiga sumbu, masonry 18 kartu (9 unggulan utuh + 9 dari All: avatar clay, wajah kaca, iklan kereta, thumbnail balerina, galaksi kristal, komik gagak, kopi, kit resin, voxel) dengan judul/penulis/tanggal/bahasa/badge persis README, pratinjau SVG prosedural beda rasio per kartu, dialog detail (deskripsi ringkasan kami, cuplikan prompt pendek verbatim berkredit untuk 8 kartu unggulan, ringkasan bertanda untuk sisanya, salin cuplikan+kredit, tautan repo/galeri), dan playground argumen Raycast interaktif pada Unggulan No. 1. Screenshot banding: `docs/screenshots/referensi-gelombang1/awesome-nano-banana-pro-prompts/` (lama-desktop, baru-desktop, baru-mobile, baru-penuh, baru-detail). Cacat yang ditemukan dari screenshot sendiri lalu diperbaiki: teks papan kapur tertimpa badge Unggulan, kutip ter-escape `\\"` di dialog, kepala boneka clay melayang dari badan.

### Deviasi yang tetap ada
- 18 kartu sampel, bukan 15.866: menyalin koleksi prompt/gambar komunitas dilarang dan haknya di penulis; angka total tetap dilabeli klaim.
- Pratinjau prosedural menggantikan gambar hasil; urutan masonry kolom CSS tidak sama dengan urutan galeri asli.
- Kotak generator dan tombol "Hasilkan gambar" tidak men-generate; keduanya mengarahkan ke galeri asli dengan penjelasan.
- Kategori per kartu (gaya/subjek) adalah pemetaan kami dari judul/deskripsi; README tidak mencantumkan kategori per entri.
- Fidelitas usulan tetap **1:1 dengan deviasi tercatat** — kini permukaan, palet, struktur kartu, dan taksonomi mengikuti galeri+README yang benar-benar dibaca; isi koleksi sengaja tidak direproduksi.
