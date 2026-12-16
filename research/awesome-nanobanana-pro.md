# Awesome NanoBanana Pro (ZeroLu) — dossier

## Sumber yang benar-benar dibuka (2026-12-15)
- https://github.com/ZeroLu/awesome-nanobanana-pro — clone `--depth 1 --filter=blob:none --no-checkout`, HEAD `67425e7` (2026-12-14, "chore: update README timestamp"); README.md (100.511 byte) + LICENSE dibaca dari clone itu. Repo hanya 6 berkas: README, LICENSE, 3 aset sponsor, 1 workflow timestamp.

## Bahan persis + bukti
- Satu README kurasi: "best Nano Banana prompts … sourced from X (Twitter), WeChat, Replicate, and top prompt engineers"; fokus prompt fidelitas tinggi (potret fotorealistik, estetika bergaya, eksperimen kompleks).
- **70 entri bernomor** (dihitung dari heading `### N.M.`) dalam 10 kategori: 1 Photorealism & Aesthetics (17), 2 Creative Experiments (30), 3 Education & Knowledge (3), 4 E-commerce & Virtual Studio (4), 5 Workplace & Productivity (3), 6 Photo Editing & Restoration (3), 7 Interior Design (1), 8 Social Media & Marketing (2), 9 Daily Life & Translation (2), 10 Social Networking & Avatars (5); lalu Resources, Contributing, Star History.
- Format entri persis: judul bernomor, satu baris miring deskripsi, gambar hasil (github user-attachments, lebar 300–400), **Prompt:** blok teks/JSON penuh, baris *Source:* penulis X/WeChat + tautan post.
- Contoh terverifikasi dari teks: 1.1 Hyper-Realistic Crowd Composition (sumber @SebJefferies), 1.2 2000s Mirror Selfie prompt JSON terstruktur subject/accessories/photography/background (@ZaraIrahh), 1.10 Chalkboard Anime (Emily @IamEmily2050), 2.13 Isometric Home Office + 4.3 Chibi Brand Store (宝玉 @dotey), 3.3 Sankey (饼干哥哥AGI @bggg_ai), 6.2/10.1 dari artikel WeChat.
- Ada blok sponsor di atas (APIMart, Cyberbara) dan klaim trafik "20.000 pengunjung/hari" — klaim penulis, tidak diverifikasi; tidak direproduksi di demo.

## Parameter terukur
- README 100.511 byte, 70 entri, 10 kategori; gambar contoh 300–400px; prompt berkisar satu paragraf sampai JSON ±40 baris (1.2).
- Demo kami: 8 pasangan prompt(ringkas)–pratinjau prosedural, chip 8 kategori terwakili, navigasi prev/next + tombol panah; palet gelap #14100a/#ffd94d keputusan kami.

## Lisensi
**Selisih tercatat:** berkas LICENSE = **MIT** © 2025 ZeroLu, tetapi badge README menyatakan **CC BY 4.0**. Keduanya tidak bisa sama-sama mengatur prompt pihak ketiga dari X/WeChat; demo memperlakukan prompt+gambar sebagai milik penulis asalnya — hanya ringkasan pendek kata sendiri + kredit sumber per entri, gambar hasil tidak disalin.

## Tidak terverifikasi
- Bahwa prompt benar menghasilkan gambar di sampingnya (tidak ada generate ulang; gambar dari penulis).
- Klaim trafik dan klaim sponsor (harga API dsb.).
- Lisensi mana yang dimaksud penulis untuk isi kurasi (MIT vs badge CC BY).

## Deviasi dari 1:1 + alasan
- 8 dari 70 entri, prompt diringkas (bukan blok penuh), gambar hasil diganti pratinjau prosedural — menyalin koleksi + aset penulis X/WeChat dilarang tugas ini.
- Blok sponsor dan star history tidak direproduksi.

## Fidelitas
**1:1 dengan deviasi tercatat** — format pasangan prompt–hasil, penomoran, kategori, dan kredit sumber sesuai README yang dibuka; isi dipersempit jadi sampel ringkas.

## Revisi 2026-12-16 (gelombang referensi 1)

- Repo dibaca ulang dari clone dangkal baru: HEAD `b421b7c` (2026-12-15), README tetap 100.511 byte / 1.780 baris, 70 entri, distribusi 17/30/3/4/3/3/1/2/2/5 terkonfirmasi hitung heading. Tambahan terukur: 70 blok prompt (9 JSON: 1.2, 1.9, 1.10, 1.11, 2.22, 2.25, 2.27, 2.28, 2.29; 61 teks), panjang prompt 9–4.697 karakter median ±685, 89 tag gambar lebar 100–400, tiap entri punya gambar (11 entri bergambar >1), sponsor kini APIMart + Cyberbara (Seedance), Resources 3 tautan, Contributing mewajibkan Source.
- **Vonis demo lama: slop permukaan.** Galeri gelap carousel prompt-kiri/hasil-kanan mengarang permukaan; sumbernya README GitHub terang linear, urutan entri gambar→prompt→source. Isi lama spesifik, tapi hanya 8/10 kategori terwakili.
- Demo dibangun ulang mengikuti permukaan README: dokumen terang, badge, blockquote pembuka, TOC 12 butir beranchor + hitungan, diagram distribusi kategori, indeks lengkap 70 judul (judul saja), 10 sampel satu per kategori (1.2/2.13/3.3/4.3/5.2/6.2/7.1/8.1/9.1/10.1) format entri persis sumber, kutipan prompt verbatim pendek berkredit + ringkasan struktur, SVG prosedural lebar 400. Sponsor + star history tidak direproduksi (disebut di kotak peringatan). Tabel beda vs YouMind ditambahkan di demo.
- Screenshot + banding: `docs/screenshots/referensi-gelombang1/awesome-nanobanana-pro/` (desktop, entri 1.2, mobile, mobile entri, BANDING.md). Fidelitas tetap **1:1 dengan deviasi tercatat**.
