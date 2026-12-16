# Banding — awesome-nanobanana-pro (ZeroLu)

Tanggal: 2026-12-16 · Sumber dibaca: clone dangkal repo asli, README 100.511 byte / 1.780 baris, HEAD `b421b7c` (2026-12-15, "chore: update README timestamp"). Isi repo hanya 6 berkas: README, LICENSE, 3 aset sponsor, 1 workflow timestamp.

## Vonis demo lama

**Slop permukaan, bukan slop isi.** Demo lama (galeri gelap `#14100a`/emas, carousel prompt-kiri hasil-kanan, chip kategori, tombol prev/next) mengarang permukaan yang tidak ada di sumber: repo asli adalah satu README GitHub terang yang dibaca linear dari atas ke bawah. Isinya sendiri spesifik dan jujur (8 entri nyata berkredit), tetapi 8 sampel itu hanya mewakili 8 dari 10 kategori, urutan entri sumber (gambar dulu, baru prompt) dibalik, dan tidak ada TOC/indeks 70 judul. Karena itu demo dibangun ulang, bukan ditambal.

## Sumber vs demo baru

| Aspek sumber | Demo baru | Status |
|---|---|---|
| Satu README markdown terang, kolom dokumen GitHub | Dokumen terang max-896px, heading bergaris bawah, blockquote, blok kode `#f6f8fa` | Sesuai permukaan |
| Baris "Last updated on …" + judul + badge awesome/CC BY/stars | Baris timestamp, judul sama, badge digambar ulang (awesome, License CC BY 4.0) + badge hitungan kami 70/10 | Sesuai + tambahan berlabel |
| Blok sponsor APIMart + Cyberbara + klaim 20.000 pengunjung/hari | Tidak direproduksi; kotak peringatan menyebut keberadaannya | Deviasi disengaja (iklan/klaim tak terverifikasi) |
| Table of Contents 12 butir | TOC 12 butir beranchor + jumlah entri per kategori | Sesuai + hitungan kami |
| 10 kategori, 70 entri (17/30/3/4/3/3/1/2/2/5) | Diagram batang distribusi + indeks lengkap 70 judul (judul saja) | Sesuai |
| Format entri: `### N.M.` judul, deskripsi miring, gambar 400px, **Prompt:** blok kode, *Source:* | Format sama persis, 10 sampel satu per kategori (1.2, 2.13, 3.3, 4.3, 5.2, 6.2, 7.1, 8.1, 9.1, 10.1) | Sesuai format, isi dipersempit |
| Prompt penuh (9–4.697 karakter, median ±685; 9 blok JSON, 61 teks) | Kutipan verbatim pendek per sampel + panjang asli + ringkasan struktur kata kami | Deviasi lisensi (prompt milik penulis X/WeChat) |
| Gambar hasil generate (GitHub user-attachments/pbs.twimg, lebar 100–400) | SVG prosedural sendiri lebar 400, detail spesifik ditiru (bichon + 3 monitor di 2.13) | Deviasi lisensi |
| Resources (3 tautan) + Contributing (PR + wajib Source) + Star History | Resources + Contributing diringkas; Star History tidak direproduksi | Sebagian |
| Navigasi Ctrl+F saja | Anchor TOC + tombol salin kutipan | Tambahan kecil |

## Beda dari entri YouMind (awesome-nano-banana-pro-prompts)

ZeroLu: 70 entri kurasi tangan, satu README linear, 10 kategori bernomor, lisensi tertulis ganda (LICENSE MIT vs badge CC BY 4.0). YouMind: klaim 15.866 prompt (README menampilkan 129), galeri web masonry dengan pencarian/filter/generate satu klik, 41 kategori, CC BY 4.0 dengan peringatan hak cipta komunitas, argumen dinamis Raycast. Tabel banding ini juga tampil di demo.

## Screenshot

- `demo-desktop.png` — 1200×900, kepala dokumen + TOC.
- `demo-entri-1-2.png` — crop 1200×1100 entri 1.2 + awal kategori 2 (format entri utuh).
- `demo-mobile.png` — 390×844 kepala dokumen.
- `demo-mobile-entri.png` — crop mobile blok prompt + Source.
- `demos/awesome-nanobanana-pro/screenshot.png` — 1200×800 via `scripts/demo_screenshots.py`.

Diperiksa visual: tidak ada overflow horizontal desktop/mobile, teks tidak tenggelam, badge terbaca. Anchor `#katN` di headless-shell menghasilkan tangkapan blank (quirk renderer), jadi tangkapan entri diambil dari render tinggi lalu di-crop; anchor di browser biasa bekerja (id ada, tanpa smooth-scroll).

## Fidelitas usulan

**1:1 dengan deviasi tercatat** — permukaan, urutan, format entri, TOC, dan hitungan sesuai README yang dibuka; isi dipersempit ke 10 sampel kutipan pendek + gambar prosedural, sponsor/star-history dihilangkan. Bukan 1:1 penuh karena 60 prompt penuh + gambar hasil penulis asli sengaja tidak disalin.
