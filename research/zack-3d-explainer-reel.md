# Dossier: zack-3d-explainer-reel

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**.
Sumbernya kit unggahan Maringai sendiri (`explainer3d-reel`, diekstrak lokal),
dibaca penuh untuk struktur dan parameter. Tidak ada prompt, gambar contoh,
atau teks panjang kit yang disalin ke repo ini; semua ringkasan ditulis ulang
dengan kata sendiri dan demo digambar prosedural dari nol.

## Sumber yang benar-benar dibuka [VERIFIED]

Paket lokal `explainer3d-reel/` berisi:

- `README.md` + `SKILL.md` (±13,5 KB) — definisi format, biaya, delapan langkah.
- `prompts/ideas.md` (24 ide topik siap tulis) dan `prompts/story.md`
  (struktur beat + aturan naskah). Isinya diringkas, tidak dikutip.
- `scripts/` tujuh berkas Python: `build.py` (edit), `shots.py` (kuotasi,
  cast, still, klip, receipt), `vl.py` (klien VidLab + ledger), `voice.py`
  (narasi ElevenLabs + timing kata), `sound.py` (musik/whoosh prosedural),
  `sheet.py` (contact sheet), `side_by_side.py` (perbandingan dua video).
- `plan.example.json` — format rencana satu video.
- `examples/shipping-container-bunker/` — contoh jadi: `plan.json`,
  `script.txt`, 38 berkas prompt (19 still + 19 motion), 5 gambar referensi,
  tiga contact sheet (stills/klips/video), `captions.json`, `vo/words.json`,
  `ledger.jsonl`, `cost.json`.
- `assets/fonts/` — Inter + Arimo beserta berkas lisensinya.

## Format yang ditiru

Reel penjelasan 3D gaya Zack D Films: narator tenang menceritakan skenario
"bagaimana kalau…" di atas adegan kartun 3D bersih, mayoritas berupa
penampang (tanah dipotong seperti kue, rumah dibuka, pipa dibelah). Caption
putih pendek (2–5 kata sekali tampil), transisi whip blur cepat di tiap
potongan, tetangga yang menertawakan rencana sebagai tokoh foil, satu fakta
nyata "itulah sebabnya…" menjelang akhir, dan twist di kalimat terakhir.
Durasi target 55–75 detik, keluaran 1080×1920, 30 fps, dengan suara.

Klaim performa format di dalam kit (satu akun, 146 video/58 hari, ratusan
juta tayangan) adalah **klaim penulis kit**, bukan angka yang diverifikasi
di sini.

## Alur produksi (delapan langkah kit, diringkas)

1. **Cerita (Claude).** Beat tetap: hook satu kalimat ("kalau kamu melakukan
   hal aneh ini, kamu dapat hasil mengejutkan itu") → rencana dijalankan
   (orang kedua) → tetangga menertawakan dengan satu kalimat kutipan →
   masalah pertama yang terlihat mata → penjelasan dengan perbandingan
   sehari-hari → perbaikan, lalu masalah kedua + perbaikan kedua → fakta
   nyata yang dijelaskan fenomena ini → twist penutup tanpa moral.
   180–220 kata untuk 55–65 detik (±3,4 kata/detik), kosakata sederhana,
   angka dieja, tiap kalimat harus bisa divisualkan, fakta penutup wajib benar.
2. **Narasi (ElevenLabs).** Suara bawaan kit: Eric (tenang, Amerika, paruh
   baya), model `eleven_multilingual_v2`. Hasilnya audio + `words.json`
   (awal/akhir tiap kata) yang mengunci timing potongan dan caption.
   Tempo bisa dinaikkan ±8% di edit tanpa rekam ulang.
3. **Shot list (`plan.json`).** Blok gaya render yang sama di semua prompt,
   blok kata penampang, daftar cast (tokoh/prop/setting), lalu shot per
   1,5–5 detik narasi. Tiap shot: potongan teks narasi persis, deskripsi
   still, deskripsi gerak, siapa yang tampil. ±60% shot berupa penampang;
   analogi ditampilkan harfiah; tinggi kamera dijaga konsisten agar whip
   terasa satu kamera. Kuotasi gratis dicetak sebelum belanja apa pun.
4. **Cast sheet + referensi per karakter (VidLab, gpt-image-2).** Satu lembar
   cast menetapkan rupa, lalu **dipotong jadi satu ref per karakter**.
   Memakai lembar utuh sebagai referensi adalah jebakan utama kit: tata
   letaknya bocor ke tiap shot (tokoh ganda, prop muncul di tempat salah).
   Shot hanya menerima ref yang memang tampil di shot itu.
5. **Stills (gpt-image-2, 2k, 9:16).** Dibuat paralel, diperiksa lewat
   contact sheet. Ulangi shot bila ada tokoh berlebih/ganda, benda terkubur
   muncul di permukaan, ada huruf apa pun, atau gambar tidak menunjukkan
   kalimatnya. Kegagalan kebijakan konten tidak ditagih menurut kit.
6. **Klips (Seedance 1.0 Pro Fast, 720p, frame pertama).** Dua klip diuji
   dulu sebelum sisanya. Panjang klip = rentang narasi shot dibulatkan ke
   detik (minimum 2 detik), edit meregangkannya ke rentang persis.
   Model lain (wan/gemini-omni) menerima frame akhir untuk pendaratan
   persis, dengan harga 1,7–2,3× menurut kit.
7. **Edit (kode, ffmpeg/Pillow/numpy).** Klip diregangkan, di-upscale ke
   1080×1920, gerak kamera lambat bergiliran (push/pull/drift), whip
   motion-blur 3 frame di tiap potongan (tiap ketiga vertikal), punch-in di
   tengah shot >3,8 detik. Caption Arimo 80 px putih ber bayangan lembut,
   tengah di ±69% tinggi frame, maks 2 baris, beat dipotong di koma/titik
   dan tidak berakhir di kata lemah. Suara: narasi + bed pluck/pad mayor
   ±22 dB di bawahnya + whoosh tiap potongan, semua dibuat prosedural.
   Pill CTA opsional di detik terakhir; format aslinya tanpa CTA.
8. **Receipt + side-by-side.** Tiap panggilan berbayar menambah baris
   `ledger.jsonl`; receipt merangkumnya ke `cost.json`. Video berdampingan
   dengan aslinya (1080×1070, header hitam, opsi blur/tutup watermark)
   memakai angka nyata yang dibulatkan ke bawah.

## Parameter contoh terbaca [VERIFIED dari berkas contoh]

| Parameter | Nilai contoh kontainer bunker |
|---|---|
| Shot | 19 (s01–s19), 15–20 adalah rentang format |
| Durasi | 59,8 detik (klaim kit; caption terakhir berakhir ±59,47 dtk) |
| Naskah | 202 kata, 17 baris |
| Timing kata | 202 kata di `words.json`, kata terakhir berakhir 63,69 dtk sebelum tempo 1,08 |
| Caption | 52 beat di `captions.json` |
| Cast | 4 entri (tokoh utama, tetangga, kontainer, setting); 4 ref hasil potong + 1 cast sheet |
| Prompt | 38 berkas (still + motion per shot) — tidak disalin ke repo |
| Tempo suara | 1,08 |
| Keluaran | `video.mp4` 1080×1920 30 fps + `cover.jpg` + `cost.json` |

Alur cerita contohnya (diringkas): kontainer dikubur jadi bunker → tetangga
mengejek → atap melendut saat hujan karena kontainer hanya kuat di empat
sudutnya dan tanah basah di atasnya seberat berton-ton → dinding beton
menahan beban → kotak justru terangkat air tanah seperti bola pantai →
diikat ke pelat beton, sama seperti tangki bahan bakar bawah tanah yang
distrap → tornado datang dan tetangga yang mengejek mengetuk pintu hatch.

## Biaya: klaim kit, bukan audit [VERIFIED sebagai catatan kit]

Ledger contoh berisi 49 baris: 29 panggilan `gpt-image-2` ($0,87 — 1 cast
sheet + 19 still + 10 ulangan), 19 klip `seedance-1.0-pro-fast` ($1,74 untuk
58 detik), 1 panggilan ElevenLabs. Total tercatat **$2,61** di `cost.json`
(48 panggilan berbayar VidLab). Harga satuan menurut kit: still $0,03,
klip 720p $0,03/detik; bila semua still lolos sekali jalan ±$2,35/menit,
anggaran aman $3. Caption, whip, gerak kamera, musik, whoosh, cover, dan
side-by-side dibuat di kode seharga $0.

Catatan kejujuran angka: README menyebut narasi ±1.050 karakter per menit,
tetapi `cost.json` contoh mencatat 2.050 karakter ElevenLabs — selisih ini
tidak dijelaskan kit (kemungkinan dua kali rekam) dan dicatat apa adanya.
Harga model/API dapat berubah; kuotasi ulang wajib sebelum produksi.

Kebutuhan: ffmpeg, Python 3 + Pillow + numpy, kunci API VidLab
(`VIDLAB_API_KEY`) untuk still/klip, kunci ElevenLabs
(`ELEVENLABS_API_KEY`) untuk narasi. Kit mengingatkan: paket gratis
ElevenLabs cukup untuk uji, posting komersial butuh paket berbayar.
Kunci tidak boleh ditulis ke folder run atau dicetak.

## Lisensi

- Font Inter: SIL Open Font License 1.1 [VERIFIED berkas `Inter-OFL.txt`].
- Font Arimo: Apache License 2.0 [VERIFIED berkas `Arimo-LICENSE.txt`].
- Kit itu sendiri: **tidak ada berkas lisensi** di paket yang dibaca;
  hak redistribusi/modifikasi belum terverifikasi. Repo ini karena itu
  hanya memuat ringkasan kata sendiri + gambar prosedural orisinal.
- Gaya Zack D Films adalah tampilan kanal pihak ketiga; meniru format
  ≠ hak atas aset, suara, atau mereknya. Suara narator ElevenLabs dan
  model VidLab tunduk pada syarat masing-masing layanan.

## Jebakan yang dicatat kit (diringkas)

- Ref cast sheet utuh membocorkan tata letak ke semua shot; potong per karakter.
- Sebut posisi semua orang di tiap shot, atau tokoh tak terdaftar muncul.
- Benda terkubur harus ditegaskan hanya di bawah tanah, kalau tidak ia
  berdiri di halaman sebelah lubang.
- Redaksi "ubah gambar ini" membuat model menyalin framing ref; minta shot
  baru dengan sudut kamera sendiri.
- Shot <2 detik tetap ditagih 2 detik; gabungkan kalimat kecil ke shot tetangga.
- Teks `say` semua shot digabung harus sama persis dengan naskah dan daftar
  kata narasi; alatnya memperingatkan bila meleset.
- Tidak ada teks yang boleh lahir dari prompt gambar; semua kata di layar
  digambar tahap edit.

## Deviasi demo dari 1:1 + alasan

- Demo bukan video 3D hasil generate: penampang kontainer bunker digambar
  ulang sebagai SVG prosedural orisinal (lapisan tanah, kontainer, tangga,
  ventilasi, dinding beton, pelat + strap, label shot) karena prompt dan
  gambar contoh kit tidak boleh disalin, dan produksi berbayar VidLab/
  ElevenLabs tidak dijalankan di sini.
- Storyboard strip 19 shot memakai caption Indonesia parafrase pendek,
  bukan naskah/prompt contoh; klik shot menyorot zona penampang terkait,
  tombol putar menjalankan urutan shot seperti alur reel.
- Panel alur dan ledger biaya diringkas dari delapan langkah dan angka
  contoh, ditandai sebagai klaim kit.
- Fidelitas dicatat **1:1 dengan deviasi tercatat**: struktur format,
  parameter, dan alur sama; medium visual dan bahasa berbeda.

## Gelombang 2 video (2026-12-16): demo dibangun ulang

Penilaian jujur demo lama terhadap contact sheet stills contoh kit
(`stills_sheet.jpg`, dibaca visual, tidak disalin): **AI slop templat**.
Sumbernya frame vertikal penuh 9:16 dengan 19 komposisi shot berbeda
(penampang, interior, close-up tetangga, diagram sudut, analogi kapal/
mobil/bola pantai, tangki SPBU, tornado), tokoh konsisten (kaus merah
vs tetangga besar kemeja biru bunga), caption putih di ±69% tinggi,
whip dan gerak kamera. Demo lama justru dashboard landscape gelap:
satu SVG datar statis, stick figure, label bertabrakan, dan interaksi
hanya kotak sorot putus-putus berpindah zona — tidak ada frame reel,
tidak ada whip/kamera, komposisi per shot tidak ada.

Demo baru `demos/zack-3d-explainer-reel/index.html`:

- Frame reel vertikal 9:16 (canvas 540×960, ditampilkan sebagai
  1080×1920) yang memutar 19 shot berkomposisi sendiri mengikuti urutan
  contoh: hook penampang interior, ekskavator, crane, close-up tetangga
  tertawa, gulung rumput, hujan atap melendut, interior bocor senter,
  diagram tiang sudut oranye, kapal kontainer, tumpukan mobil, cor
  beton, kotak terangkat, air tanah, bola pantai, strap ke pelat,
  tangki SPBU distrap, tornado malam, turun hatch, tetangga mengetuk.
- Tokoh konsisten prosedural: tokoh utama kaus merah berjanggut,
  tetangga besar botak kemeja biru bunga; lapisan tanah cokelat/oranye/
  gravel bertekstur speckle, kontainer hijau bergelombang ber-sudut
  oranye, rumah siding putih + pagar kayu.
- Timing nyata format: durasi per shot 2,8–3,6 detik menjumlah tepat
  59,8 detik, caption parafrase Indonesia 2 beat per shot (2–5 kata)
  putih ber bayangan di 69% tinggi frame, whip blur 0,13 detik di tiap
  potongan, kamera push/pull/drift bergiliran, animasi per shot
  (hujan, crane turun, air naik, bola ditekan, tornado berputar,
  ketukan hatch). Kontrol putar/jeda, lompat shot, kecepatan 1×/4×,
  segmen progres 19 shot di dalam frame.
- `example.mp4` vertikal 540×960 15 detik (excerpt shot 1–5) dirender
  lokal dari canvas yang sama (150 frame headless Chromium @10 fps,
  encode ffmpeg H.264 30 fps), tanpa suara.
- Bukti banding di `docs/screenshots/video-gelombang2/zack-3d-explainer-reel/`:
  screenshot demo lama, contact sheet 19 shot demo baru, desktop, mobile.

Deviasi yang tetap dicatat: mediumnya canvas 2,5D prosedural, bukan
render 3D fotorealistik hasil generate; tanpa narasi ElevenLabs dan
musik/whoosh; caption parafrase, bukan naskah kit. Fidelitas tetap
**1:1 dengan deviasi tercatat** — kini termasuk komposisi shot, frame,
caption, whip, dan timing; yang berbeda medium visual dan suara.
