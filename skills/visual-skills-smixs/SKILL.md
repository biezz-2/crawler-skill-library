---
name: visual-skills-smixs
description: Tulis prompt video AI seperti sutradara film — dramaturgi dulu (rumus adegan, hukum tiga detail, Rule of Six Murch, blocking, alasan kamera), baru sintaks persis model tujuan (Veo/Seedance/Kling) — dan prompt gambar seperti art director (Nano Banana/GPT Image). Ringkasan kata sendiri dari visual-skills karya Serge Shima (CC BY 4.0); dossier research/visual-skills-smixs.md.
---

# Visual Skills — Sutradara Film AI

Dua skill: `video` dan `image`. Inti yang membedakannya dari kumpulan
template prompt: sintaks model tidak ada harganya sebelum dramaturginya ada.
Setiap baris prompt adalah fakta fisik yang bisa direkam kamera — alasan
gerak, tubuh yang membawa emosi, bunyi, objek, akhir.

## Hukum dramaturgi (video/references/dramaturgy.md)

1. **Rumus adegan:** keinginan tokoh + rintangan + geometri ruang +
   tatapan terkendali + ritme edit. Satu hilang, adegan jadi dekorasi.
   Sebut kelimanya satu kalimat sebelum menulis prompt.
2. **Hukum detail:** tiap shot tiga fakta fisik — tekanan lingkungan
   (cahaya kulkas dingin, aspal basah), mikro-aksi tubuh (rahang mengeras,
   buku jari memutih), jangkar suara/motif. Nol detail = filler.
3. **Tiga tugas shot:** ubah emosi, majukan aksi, atau naikkan tekanan.
   Tidak satu pun → hapus shot-nya.
4. **Rule of Six (Murch):** emosi 51% > cerita 23% > ritme 10% >
   jejak mata 7% > bidang 2D 5% > ruang 3D 4%.
5. **Blocking = koreografi keinginan:** siapa mendekat/menjauh/menjepit
   siapa; posisi berdiri/duduk, ambang pintu, bayangan, ruang negatif
   menyatakan kuasa sebelum dialog.
6. **Kamera harus punya alasan:** gerak menjawab "apa yang berubah?";
   tidak ada yang berubah → kamera statis.
7. **Gambar akhir dinamai** sejak awal; motif kembali di sana.

Kata terlarang: cinematic, epic, stunning, masterpiece, beautiful
lighting, dynamic camera, "he is sad" — penanda detail yang gagal diciptakan.

## Alur kerja video

1. Baca dramaturgy, lalu universal-rules (12 aturan semua model), lalu
   **satu** berkas model tujuan, lalu modul tugas yang relevan
   (storyboard, retention untuk >15 dtk/multi-klip, kosakata kamera-cahaya).
2. Tulis beat → fungsi shot → ritme (storyboard tiga lapis); kartu shot
   per shot sebelum prompt final.
3. Terjemahkan ke sintaks model. Contoh Veo (veo.md): urutan
   subjek/aksi → lingkungan → kamera/lensa → cahaya → gaya → audio →
   durasi; 50–200 kata; klip 4/6/8 detik; dialog kata kerja pengantar +
   kutip ganda (`He whispers: "One left."`), modifier suara sebelum kata
   kerja; JSON prompt tersedia untuk kontrol terstruktur.
4. Cek sebelum kirim: cek dramaturgi, audit tiga detail per shot, cek
   retention. Gagal cek yang berlaku = tidak dikirim.

Output bisa: prompt tunggal, sekuens multi-klip berkesinambungan, tabel
storyboard, audit prompt ("apa yang rusak, apa yang hilang, di mana
penonton pergi"), treatment sutradara, atau Veo JSON.

## Skill image (ringkas)

Art direction still: editorial/produk, poster, UI, infografik, cutout
transparan, dekomposisi layer, karakter konsisten, keyframe untuk pipeline
video. Dua jalan memilih gaya: `random` (Style Roulette: medium + bahasa
visual + palet, skrip Python lokal) dan `extract` (ekstrak gaya referensi
jadi panduan + prompt yang bisa dipakai ulang).

## Contoh bentuk hasil (README repo, diringkas)

Emosi: lapar sebagai kesepian. Objek: sosis terakhir. Gambar akhir:
cahaya kulkas mati di wajah. Shot 1 wide 24mm statis 0,0–1,6 dtk (tangan
di pintu, hanya jam bergerak) → cut medium 50mm push-in 1,6–3,4 (push
mulai saat rak kosong terlihat) → cut makro 100mm 3,4–5,0 (dua jari
menjepit sosis, pintu menutup).

## Jebakan umum

- Menulis sintaks model sebelum adegannya punya keinginan+rintangan.
- Emosi disebut, tubuh tidak bergerak ("he is sad").
- Gerak kamera tanpa perubahan yang memicunya.
- Klaim versi/sintaks model berubah cepat; verifikasi ke dokumen vendor
  sebelum produksi berbayar.

## Lisensi bahan

CC BY 4.0 © 2026 Serge Shima — kredit wajib: Serge Shima,
github.com/smixs/visual-skills. Dossier: `research/visual-skills-smixs.md`.
Fidelitas: 1:1 dengan deviasi tercatat.
