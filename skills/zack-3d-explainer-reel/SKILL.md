---
name: zack-3d-explainer-reel
description: Buat reel penjelasan 3D gaya Zack D Films (±60 detik, 1080×1920) dari satu topik "bagaimana kalau…": cerita ber-beat tetap, narasi dengan timing kata, cast sheet + ref per karakter, 15–20 still penampang 3D, klip per shot, lalu edit berkode (whip blur, caption kata, musik prosedural) lengkap dengan kuotasi sebelum belanja dan receipt sesudahnya. Ringkasan kata sendiri dari kit explainer3d-reel unggahan Maringai; dossier research/zack-3d-explainer-reel.md.
---

# Zack 3D Explainer Reel

Formatnya: narator tenang menceritakan skenario "bagaimana kalau…" di atas
adegan kartun 3D bersih, mayoritas penampang (tanah dipotong seperti kue,
rumah dibuka, pipa dibelah). Caption putih 2–5 kata sekali tampil, whip
blur cepat di tiap potongan, tetangga yang menertawakan rencana, satu fakta
nyata "itulah sebabnya…" menjelang akhir, twist di kalimat terakhir.
Target 55–75 detik, keluaran 1080×1920 30 fps dengan suara + cover.

## Kapan dipakai

Topik apa pun yang aneh tapi masuk akal setelah dijelaskan: teknik, hewan,
tubuh, makanan, pekerjaan lama, aturan ganjil. Contoh: "kubur kontainer
jadi bunker", "kolam di atap rumah", "kenapa kapal duduk di atas balok di
galangan kering". Opsional: satu aplikasi/produk untuk pill CTA di akhir.

Jangan dipakai bila faktanya tidak bisa diverifikasi (beat "itulah
sebabnya" wajib benar), atau bila yang dibutuhkan video panjang — format
ini hidup dari kepadatan ±3,4 kata/detik.

## Input yang dibutuhkan

- Satu topik atau kalimat "bagaimana kalau…" (kit menyediakan 24 ide siap tulis).
- Opsional: teks CTA akhir (format asli tanpa CTA).
- ffmpeg, Python 3 + Pillow + numpy.
- Kunci API VidLab (`VIDLAB_API_KEY`) untuk still + klip, dan ElevenLabs
  (`ELEVENLABS_API_KEY`) untuk narasi. Jangan tulis kunci ke folder run
  atau mencetaknya. Posting komersial butuh paket ElevenLabs berbayar.
- Anggaran disetujui sebelum panggilan berbayar pertama; kuotasi dicetak dulu.

## Alur kerja

Satu folder per video (`runs/<nama>/`), salin format rencana kit ke
`plan.json`. Tiap panggilan berbayar menambah baris ledger.

1. **Cerita.** Beat tetap: hook satu kalimat (hal aneh → hasil mengejutkan)
   → rencana dijalankan, orang kedua → tetangga menertawakan, satu kalimat
   kutipan → masalah pertama yang terlihat → penjelasan dengan perbandingan
   sehari-hari → perbaikan, masalah kedua, perbaikan kedua → fakta nyata
   yang dijelaskan → twist penutup, berhenti di kalimat itu. 180–220 kata
   untuk 55–65 detik, kosakata sederhana, angka dieja, tiap kalimat harus
   bisa divisualkan. Simpan `script.txt`, satu-dua kalimat per baris.
2. **Narasi.** ElevenLabs `eleven_multilingual_v2`, suara tenang bawaan kit
   (Eric) atau pilihan lain. Simpan audio + timing awal/akhir tiap kata;
   timing inilah yang mengunci potongan dan caption. Tempo ±1,08 di edit
   menaikkan kecepatan tanpa rekam ulang.
3. **Shot list.** Isi `plan.json`: blok gaya render yang sama di semua
   prompt (diakhiri larangan teks/huruf/angka), blok kata penampang, cast
   (tokoh/prop/setting; pisahkan manusia, prop yang tidak boleh muncul
   tanpa diminta, dan kalimat penegas ketiadaannya), lalu shot per 1,5–5
   detik narasi. Tiap shot: potongan naskah persis, deskripsi still,
   deskripsi gerak, daftar yang tampil. ±60% shot penampang; analogi
   ditampilkan harfiah; tinggi kamera konsisten antar-shot berurutan.
   Jalankan kuotasi gratis dan sampaikan totalnya sebelum belanja.
4. **Cast sheet → ref per karakter.** Generate satu lembar cast (gpt-image-2,
   2k, 9:16), periksa, lalu potong jadi satu ref bersih per karakter.
   **Jangan pernah memakai lembar utuh sebagai referensi** — tata letaknya
   bocor: tokoh ganda, tetangga muncul di hampir semua shot, prop berdiri
   di tempat salah. Shot hanya menerima ref yang tampil di shot itu,
   ditambah penegasan "hanya X yang tampil, masing-masing sekali".
5. **Stills.** Generate paralel, periksa contact sheet. Ulangi shot bila ada
   tokoh berlebih/ganda, benda terkubur muncul di permukaan, ada huruf,
   atau gambar tidak menunjukkan kalimatnya.
6. **Klips.** Uji 2 klip dulu, periksa, baru sisanya (Seedance 1.0 Pro Fast
   720p dari frame pertama; panjang = rentang narasi dibulatkan, min 2
   detik). Untuk pendaratan gambar persis, model ber-frame-akhir
   (wan/gemini-omni) tersedia 1,7–2,3× harga. Ulangi klip bila wajah
   meleleh, teks muncul, atau yang harus bergerak diam.
7. **Edit berkode.** Pratinjau setengah ukuran dulu untuk timing, baru
   render penuh: klip diregangkan ke rentang persis, upscale 1080×1920,
   gerak kamera lambat bergiliran, whip motion-blur 3 frame tiap potongan
   (tiap ketiga vertikal), punch-in tengah shot >3,8 detik. Caption Arimo
   80 px putih ber bayangan, tengah ±69% tinggi, maks 2 baris, beat
   dipotong di koma/titik, tidak berakhir kata lemah, tidak menutupi wajah.
   Suara: narasi + bed pluck/pad ±22 dB di bawahnya + whoosh tiap potongan,
   prosedural. Pill CTA opsional detik terakhir.
8. **Receipt + side-by-side.** Rangkum ledger jadi `cost.json`. Bila perlu,
   video berdampingan dengan aslinya memakai angka nyata dibulatkan ke
   bawah dan belanja persis dari receipt; watermark asli diburamkan/ditutup.

## Parameter acuan (contoh kit, terbaca dari berkasnya)

- Contoh kontainer bunker: 19 shot, 59,8 detik, naskah 202 kata/17 baris,
  52 beat caption, tempo suara 1,08, 4 entri cast.
- Biaya tercatat contoh **$2,61** (klaim kit): cast sheet $0,03 + 29 still
  termasuk 10 ulangan $0,87 + 58 detik klip $1,74; edit/caption/musik/
  whoosh/cover/side-by-side $0 karena berkode. Still $0,03, klip 720p
  $0,03/detik; anggaran aman $3 per video ±60 detik. Narasi memakai kuota
  karakter ElevenLabs terpisah (README ±1.050/menit; `cost.json` contoh
  mencatat 2.050 — selisih tak dijelaskan kit, catat apa adanya).
- Harga model berubah; kuotasi ulang wajib, jangan pakai angka ini sebagai janji.

## Output

- `video.mp4` 1080×1920 30 fps bersuara, `cover.jpg`, `captions.json`,
  `cost.json` (+ ledger), opsional `side_by_side.mp4`.
- Folder run utuh: `plan.json`, `script.txt`, prompt per shot, ref cast,
  contact sheet still/klip/video — cukup untuk mengulang satu shot saja.

## QA / verifikasi

- Contact sheet di tiga tahap (still, klip, video jadi) diperiksa mata.
- Gabungan teks `say` semua shot = naskah persis = daftar kata narasi.
- Tidak ada huruf/angka lahir dari gambar; semua kata digambar tahap edit.
- Caption di atas gambar, tidak menutupi wajah; beat tidak berakhir kata lemah.
- Fakta "itulah sebabnya" dicek sumbernya sebelum generate, bukan sesudah.
- Receipt cocok dengan ledger; angka side-by-side nyata, dibulatkan ke bawah.

## Jebakan umum

- Ref cast utuh membocorkan tata letak; selalu potong per karakter.
- Posisi semua orang disebut di tiap shot, atau tokoh tak terdaftar muncul.
- Benda terkubur ditegaskan hanya di bawah tanah, kalau tidak ia berdiri
  di halaman sebelah lubang.
- Redaksi "ubah gambar ini" menyalin framing ref; minta shot baru dengan
  sudut kamera sendiri.
- Shot <2 detik tetap ditagih 2 detik; gabungkan kalimat kecil ke tetangga.
- Meniru gaya kanal pihak ketiga ≠ hak atas aset/suara/mereknya; periksa
  syarat VidLab/ElevenLabs dan lisensi suara untuk pemakaian komersial.

## Lisensi bahan

Font kit: Inter SIL Open Font License 1.1, Arimo Apache License 2.0.
Kit sendiri tanpa berkas lisensi di paket yang dibaca — ringkasan ini kata
sendiri, tanpa prompt/gambar contoh kit. Dossier lengkap:
`research/zack-3d-explainer-reel.md`. Fidelitas: 1:1 dengan deviasi tercatat.
