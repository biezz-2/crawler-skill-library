---
name: awesome-nano-banana-pro-prompts
description: Jelajahi koleksi prompt Nano Banana Pro YouMind-OpenLab (klaim 15.866 prompt, CC BY 4.0) lewat taksonomi aslinya — 10 kasus guna, 16 gaya, 15 subjek — saring kandidat dari README/galeri, lalu adaptasi satu prompt terpilih (termasuk argumen dinamis Raycast) untuk kebutuhan gambar. Ringkasan kata sendiri; dossier research/awesome-nano-banana-pro-prompts.md.
---

# Awesome Nano Banana Pro Prompts

Perpustakaan prompt gambar komunitas untuk model Nano Banana Pro (Google
Gemini), dikurasi YouMind OpenLab. README GitHub menampilkan 9 unggulan +
120 entri pertama (56 dari 129 berbadge Raycast; 120 All hanya mencakup
8 kasus guna — Poster/Flyer dan App/Web Design absen di README); koleksi
penuh (klaim penulis 15.866) ada di galeri youmind.com: kotak generator
(rasio Auto/1:1/16:9/9:16), kartu masonry badge Featured + BY @penulis +
tanggal + cuplikan prompt + tombol Generate, "All Prompts TOTAL 15866"
dengan chip kasus guna + Sort + Filter tiga sumbu. Demo lokal
`demos/awesome-nano-banana-pro-prompts/` merekreasi permukaan itu dengan
18 kartu sampel (9 unggulan + 9 All) berpenulis/tanggal asli, pratinjau
prosedural, dan playground argumen Raycast; generate-nya sendiri tetap di
galeri asli.

## Kapan dipakai

Butuh prompt gambar yang sudah terbukti bentuknya — avatar, infografik,
thumbnail, poster, aset game — dan ingin mulai dari contoh nyata, bukan
dari halaman kosong. Untuk pencarian oleh agen atas kebutuhan lisan, pakai
skill pendamping nano-banana-prompt-recommend-skill.

## Taksonomi asli (41 kategori, 3 sumbu)

- **Kasus guna (10):** Profile/Avatar, Social Media Post, Infographic/Edu
  Visual, YouTube Thumbnail, Comic/Storyboard, Product Marketing,
  E-commerce Main Image, Game Asset, Poster/Flyer, App/Web Design.
- **Gaya (16):** Photography, Cinematic/Film Still, Anime/Manga,
  Illustration, Sketch/Line Art, Comic/Graphic Novel, 3D Render,
  Chibi/Q-Style, Isometric, Pixel Art, Oil Painting, Watercolor,
  Ink/Chinese Style, Retro/Vintage, Cyberpunk/Sci-Fi, Minimalism.
- **Subjek (15):** Portrait/Selfie, Influencer/Model, Character,
  Group/Couple, Product, Food/Drink, Fashion Item, Animal/Creature,
  Vehicle, Architecture/Interior, Landscape/Nature, Cityscape/Street,
  Diagram/Chart, Text/Typography, Abstract/Background.

## Alur kerja

1. Tentukan satu kategori dari tiap sumbu (guna × gaya × subjek) sebelum
   mencari; itu cara galeri aslinya menyaring.
2. Saring di galeri youmind.com (full-text + filter) atau Ctrl+F di README
   untuk 129 entri yang tampil di GitHub.
3. Baca entri utuh: Description, Prompt, gambar hasil, Details
   (penulis/sumber/tanggal/bahasa). Gambar hasil adalah bukti bentuknya —
   jangan menilai prompt dari teksnya saja.
4. Periksa badge Raycast: prompt berargumen `{argument name="…" default="…"}`
   memang dirancang untuk diganti isinya (kutipan, penulis, topik).
5. Adaptasi: ganti subjek/teks/rasio, pertahankan struktur yang membuat
   prompt itu bekerja (urutan deskripsi, penyebutan cahaya, larangan).
6. Kreditkan penulis asli + tautan sumber bila prompt dipakai/dipublikasikan
   ulang; lisensi repo CC BY 4.0, tetapi prompt berasal dari komunitas.

## Jebakan umum

- Menganggap angka 15.866 terverifikasi: itu statistik README penulis,
  README GitHub hanya memuat 129 entri.
- Menyalin gambar hasil atau prompt panjang ke repo publik: haknya di
  penulis komunitas; README menyediakan jalur penghapusan.
- Prompt berbahasa zh/en campuran: periksa badge bahasa sebelum memakai.
- Hasil model tidak dijamin sama; prompt yang sama di model/versi lain
  berubah bentuknya.

## Lisensi bahan

Repo CC BY 4.0 © 2025 YouMind OpenLab; prompt individual milik kontributor
komunitas. Dossier: `research/awesome-nano-banana-pro-prompts.md`.
Fidelitas: 1:1 dengan deviasi tercatat.
