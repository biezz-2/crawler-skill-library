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
