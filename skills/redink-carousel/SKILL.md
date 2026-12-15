---
name: redink-carousel
description: Ubah satu kalimat topik jadi pos carousel gambar+teks gaya Xiaohongshu (RED) utuh - outline per halaman yang bisa diedit, sampul, halaman isi massal bergaya konsisten dengan teks terbaca, generate ulang per halaman, plus copywriting judul/isi/tag. Ringkasan kata sendiri clean-room dari HisMax/RedInk (CC BY-NC-SA 4.0); dossier research/redink-carousel.md.
---

# RedInk Carousel

Satu kalimat masuk, satu set carousel keluar. Kuncinya bukan gambar tunggal
yang bagus, melainkan outline yang disetujui dulu, lalu sampul dan halaman
isi di-generate dengan konteks yang sama supaya gaya, warna, dan tipografi
konsisten di seluruh set — masalah klasik carousel AI.

## Kapan dipakai

Pos carousel edukasi/tips/cerita merek untuk Xiaohongshu atau format
carousel sejenis: sampul penarik klik + 4–14 halaman isi + caption + tag.
Bukan untuk satu gambar lepas atau dokumen panjang.

## Input yang dibutuhkan

- Satu kalimat topik (boleh sebut jumlah halaman; default outline 5 halaman
  sejak v1.4.3 repo).
- Demo library: outline tiap halaman bisa diedit (judul/isi/deskripsi
  visual), jumlah halaman 3–15, unduh set sebagai Markdown; kartu tetap
  prosedural clean-room, bukan gambar Nano Banana Pro.
- Gaya visual pribadi bila ada (referensi sampul lama).
- Kunci API teks + gambar: Gemini (teks Gemini 3, gambar Nano Banana Pro
  `gemini-3-pro-image-preview`) atau provider kompatibel OpenAI, diatur di
  halaman Settings atau `text_providers.yaml`/`image_providers.yaml`.
- Jalankan sendiri: Docker port 12398 (volume history/output) atau lokal
  Flask 12398 + Vue/Vite 5173. Setujui kuota API sebelum generate massal.

## Alur kerja

1. **Outline dulu (15–30 detik).** Ketik satu kalimat; model teks menyusun
   outline per halaman. Edit isi tiap halaman, tambahkan deskripsi visual
   kustom per halaman (sangat dianjurkan repo — ini yang mengendalikan
   gambar), urutan boleh diubah tapi tidak dianjurkan. Jangan generate
   sebelum outline benar: semua halaman mewarisinya.
2. **Sampul.** Generate sampul dari outline + gaya: judul besar terbaca,
   komposisi penarik, palet yang akan jadi acuan seluruh set. Sampul yang
   meleset diperbaiki sekarang, bukan setelah 14 halaman jadi.
3. **Halaman isi massal.** Generate semua halaman dengan konteks sampul +
   outline + input awal agar konsisten. Konkurensi mati = satu per satu
   (aman untuk API terbatas/trial); nyala = paralel s.d. 15 (cepat, rawan
   rate limit). Halaman yang kurang bagus di-generate ulang sendiri tanpa
   mengulang set; riwayat tersimpan dan pemulihan per record mencegah
   kuota terbakar ulang saat refresh/retry.
4. **Copywriting.** Ambil judul, isi caption, dan tag yang di-generate
   otomatis; sunting nada dan klaimnya sebelum pos — jangan pos klaim yang
   tidak bisa dipertanggungjawabkan hanya karena ditulis model.
5. **Unduh set.** Simpan sampul + halaman isi berurutan dari history/output;
   periksa urutan, ejaan teks di gambar, dan konsistensi palet di layar
   ponsel sebelum unggah.

## Parameter acuan (README repo)

- Outline 15–30 detik; default 5 halaman; konkurensi s.d. 15.
- Backend Python 3.11+ Flask + uv; frontend Vue 3 + TypeScript + Vite +
  Pinia; simpan otomatis edit debounce 300 ms.
- Rasio kartu tidak disebut eksplisit di README yang dibaca; pakai rasio
  target platformmu (demo library memakai 3:4) dan kunci sejak sampul.

## Output

- Set gambar carousel berurutan (sampul + isi), judul + caption + tag,
  record history yang bisa dimuat/diperbaiki lagi.

## QA / verifikasi

- Ejaan semua teks di gambar, terutama judul sampul dan angka.
- Palet/tipografi/karakter konsisten sampul → halaman terakhir.
- Outline vs hasil: tiap halaman menyampaikan poin outline-nya, tidak ada
  halaman duplikat atau lompat logika.
- Klaim di caption/tag sesuai isi dan fakta.

## Jebakan umum

- Melewati penyuntingan outline/deskripsi per halaman lalu menyalahkan
  model gambar atas hasil generik.
- Konkurensi 15 di akun trial/terbatas: rate limit dan generate gagal.
- Generate ulang halaman tanpa konteks sampul: gaya drift dari set.
- Lisensi repo CC BY-NC-SA 4.0: pemakaian komersial/SaaS butuh lisensi
  komersial penulis; jangan jual layanan berbasis kode ini begitu saja.

## Lisensi bahan

Repo CC BY-NC-SA 4.0 (personal/nonkomersial), komersial terpisah dari
HisMax. Ringkasan ini kata sendiri clean-room, tanpa kode/teks/gambar repo.
Dossier: `research/redink-carousel.md`. Fidelitas: 1:1 dengan deviasi tercatat.
