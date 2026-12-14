---
name: fern-style-kit
description: Kit gratis Caesar untuk video dokumenter gaya Fern — siluet merah tanpa wajah, orang patung pucat, peta kertas dan papan bukti dari kode, narator terukur ±148 kata/menit; pipeline Claude + still AI + Seedance + script Python, diaudit dari zip asli 2026-12-15.
---

# Fern Style Kit

## Kapan dipakai

Membuat video dokumenter penjelasan 75–90 detik bergaya reenactment Fern
dari kisah nyata: semua orang tanpa wajah (siluet merah menyala di hitam
murni, atau patung batu pucat di set fotoreal, atau shot tanpa orang),
diselingi grafis kertas yang digambar kode (peta rute, papan bukti, judul
menghantam, peta titik, peta wilayah), narator tenang ±148 kata/menit,
letterbox 2:1, hasil akhir −14 LUFS.

Kit aslinya: `fern-style-kit.zip` 4,8 MB dari fernstyle.pages.dev oleh
Caesar (@caesarscales), dibuka atas izin pemilik akun (follow selesai,
unduhan 2026-12-15). Isi: skill Claude + master prompt, 3 file referensi
(style bible, prompt pack, panduan narasi), 4 script Python, contoh konfig
kartu/edit dari uji "Pink Panthers" ±78 detik, tekstur konkret/kertas,
geojson batas negara. Ringkasan lengkap: `research/fern-style-kit.md`.
Jangan redistribusi zip/tekstur/prompt kit — tidak ada lisensi tertulis di
dalamnya; pakai kit dari sumbernya, ringkas dengan kata sendiri di repo
publik.

Pertanyaan penentu sebelum mulai:

- Kisahnya nyata dan sudah terbukti (outlier niche/kasus terkenal), bukan
  ide generik? Fakta bisa dicek sumber primer?
- Kredit generate cukup? Uji kit ±78 detik ≈ 1.450 kredit, hampir semua
  final 1080p (720p ≈ separuh). Sebut biaya sebelum membakar kredit.
- Alat lengkap: Claude, model gambar 2K 16:9 (kit: Nano Banana 3),
  Seedance 2.5 start-frame, ElevenLabs, Python 3.10+ + ffmpeg + font
  mesin tik, musik/SFX rekaman nyata?

## Input yang dibutuhkan

- Kisah nyata + sumber fakta (tanggal, nama, angka)
- Folder kit asli (dari sumbernya) + `pip install faster-whisper
  cairocffi pillow numpy`
- Musik nyata yang belum pernah dipakai + SFX nyata (geser kertas, pin,
  foto jatuh, stempel)

## Workflow (9 langkah, STOP = minta persetujuan)

1. **Cerita.** Usulkan 3 kisah terbukti bila pengguna belum punya. STOP.
2. **Naskah** 200–230 kata: buka tanggal + tempat di momen paling visual,
   present tense, kalimat 6–14 kata, beat satu baris tiap 2–3 kalimat,
   satu pertanyaan sebelum pengungkapan, tutup muram tanpa CTA; tiap
   kalimat harus bisa difilmkan sebagai look/grafis; daftar sumber fakta.
   STOP.
3. **Voiceover** satu take ElevenLabs utuh: Multilingual v2, stability
   0,6, similarity 0,8, style 0, speaker boost on, speed 1,0, tanpa audio
   tag; suara pria tenang nada menengah kering. STOP bila ganti suara.
4. **Timing + pacing.** `python scripts/word_timings.py vo.mp3 words.json`
   (faster-whisper), lalu `python scripts/pace_voiceover.py vo.mp3
   words.json vo_paced.wav words_paced.json --auto` — jeda beat 0,7 detik
   di jeda kalimat terpanjang sampai ±148 kpm (bacaan mentah ±159 kpm
   jangan di-generate ulang). Laporkan kpm + durasi; semua timing
   berikutnya dari `words_paced.json`.
5. **Rencana shot.** Tabel nomor, waktu masuk–keluar (potong di celah
   antar-kata), baris, shot, look, estimasi biaya. Shot baru tiap 3–5
   detik; ±65% AI (merah terbanyak, lalu patung, lalu tanpa orang), ±30%
   grafis; akhir fade shot merah 1,5 detik. STOP.
6. **Still** 2K 16:9 per shot AI. Still merah pertama + patung pertama
   disetujui dulu, lalu jadi referensi gambar still se-look berikutnya
   (nyatakan layout berbeda dari referensi). Periksa: wajah gelap/batu,
   mobil tanpa logo, jalur kamera bersih, layout benar. STOP.
7. **Klip Seedance** start-frame dari still: draft 480p = slot + 0,5–1
   detik (min 4 detik). Periksa frame demi frame (wajah menumbuhkan
   kulit/mata, penghalang lensa, aksi tidak terjadi, layout salah baca).
   STOP. Finalkan draft yang sama di 1080p/720p dengan prompt + frame
   awal asli — jangan generate ulang dari nol.
8. **Grafis kode.** Tulis `cards.json` (5 tipe: `route_map`, `evidence`,
   `title_board`, `dots_map`, `region_map`; waktu tiap kata layar = waktu
   kata narator − awal kartu), jalankan `python scripts/cards.py
   cards.json cards/` → MP4 1920×1080 24fps per kartu. STOP.
9. **Edit.** `edit.json` (shot di timeline voiceover, `align:"end"` untuk
   aksi di akhir klip, SFX dengan `at`/`peak_db`/`hit_at`, musik volume
   ±0,20, suara klip ±0,16, letterbox 60 px) → `python
   scripts/assemble.py edit.json`. Cek contact sheet + −14 LUFS.

Struktur prompt motion (ringkasan, bukan teks kit): aksi berurutan
berdetail fisik → kamera pelan mulus tanpa potongan/guncangan → kunci look
(merah tetap hanya merah-hitam wajah gelap; patung tetap batu pucat tanpa
kulit/mata; tanpa orang tetap tanpa orang, mobil generik) → suara 2–3
bunyi nyata tanpa musik/ucapan.

Aturan gaya yang tidak boleh dilanggar:

- Semua orang tanpa wajah: merah atau patung, tidak pernah wajah realistis.
- Latar grafis tekstur nyata terlihat (konkret/kertas tua), tidak pernah
  hitam digital rata/partikel grain/speckle.
- Mobil tanpa merek, atau tersembunyi di silau lampu depan.
- Musik + SFX rekaman nyata saja; lagu baru tiap video.
- Setiap kata di layar mendarat tepat saat narator mengucapkannya.
- Jangan mengklaim Fern memakai AI; jangan memakai footage/frame Fern.

## Output

- Video dokumenter 75–90 detik 1920×1080 letterbox 2:1, −14 LUFS
- Artefak kerja: naskah + daftar sumber, `words_paced.json`, rencana shot,
  still + draft + final per shot, `cards.json` + MP4 kartu, `edit.json`

Standar penyerahan: contact sheet diperiksa, loudness terkonfirmasi,
biaya kredit dilaporkan, batas lisensi (kit tanpa lisensi tertulis; gaya
Fern milik kanal pihak ketiga) disebut jujur.

## QA/verifikasi

- Tiap still/draft diperiksa frame demi frame sebelum final 1080p.
- Potongan di celah antar-kata; kata layar sinkron dengan ucapan.
- Tempo akhir terukur dari `words_paced.json` (±148 kpm), bukan tebakan.
- ffprobe durasi/resolusi/fps/audio; loudness −14 LUFS terukur.
- Fakta naskah cocok dengan daftar sumbernya.
- Tidak ada wajah realistis, logo mobil, teks/papan nama terbaca di still.

## Jebakan umum

- Mobil mirip model asli → ditolak filter hak cipta (tercatat dua kali di
  kit). Pakai mobil generik atau silau lampu.
- Benda/tiang di jalur dolly → detik-detik klip tertutup. Prompt jalur
  bersih + cek still.
- Kaca yang harus pecah mulai terbuka → mobil tinggal masuk. Mulai
  tertutup, sudah retak, hidung mobil menyentuh.
- Toko di ujung koridor → mobil berhenti terlihat di dalam toko. Taruh
  toko di sisi jalan.
- Still lanjutan menyalin komposisi referensi → nyatakan layout berbeda.
- "Kredit habis" padahal kredit tersisa = batas laju kirim; kirim ulang
  hanya job yang gagal.
- Voiceover dijahit per baris → nada bergeser. Satu take, pacing dengan
  jeda beat.
- Final 1080p di-generate ulang dari nol → gerakan berubah. Finalkan
  draft yang disetujui.

## Bahan terbukti (audit zip asli 2026-12-15)

- Struktur: `SKILL.md`, `README.md`, `MASTER_PROMPT.md`,
  `references/{style-bible,prompt-pack,narration-guide}.md`,
  `scripts/{cards,word_timings,pace_voiceover,assemble}.py`,
  `examples/{cards,edit}.example.json`, `assets/textures/` +
  `assets/data/countries_50m.geojson`, `requirements.txt`
  (faster-whisper/cairocffi/pillow/numpy). [VERIFIED inventaris zip]
- 3 looks, grade teal/amber, letterbox 60 px, shot 3–5 detik, campuran
  ±65% AI / ±30% grafis, fade merah akhir, musik 7–8 dB di bawah suara
  di-ducking, SFX per aksi grafis, −14 LUFS. [VERIFIED isi kit]
- Narasi terukur kit 144–152 kpm dari satu transkrip Fern; target pacing
  148 kpm; ElevenLabs Multilingual v2 stability 0,6 / similarity 0,8 /
  style 0 / speed 1,0. [VERIFIED isi kit; generalisasi ke semua video
  Fern = klaim kit]
- 5 tipe kartu + konstanta `cards.py` (1920×1080 24fps, merah
  0,84/0,16/0,16, Mercator, pop 0,25 dtk) dan contoh durasi kartu
  2,7–8,4 detik. [VERIFIED kode + contoh]
- Biaya uji ±78 detik ±1.450 kredit (still ±0,75, draft ±3/detik, 1080p
  ±16/detik, 720p ±7/detik). [Klaim kit, bukan audit kami]
- Kredit tekstur: konkret Wikimedia Commons **CC0**, kertas tua **public
  domain**, batas negara **Natural Earth public domain** — disebut di
  `CREDITS.txt` kit; demo repo ini memakai tekstur prosedural sendiri.
- Gerbang: follow @caesarscales selesai atas izin Maringai, zip 4,8 MB
  terunduh tanpa pembayaran. Email operasional tidak dicatat di repo.

## Sumber + catatan lisensi

- URL asli: https://t.co/Q4KOppgpsF
- URL tujuan: https://fernstyle.pages.dev/
- Pos asal: https://x.com/caesarscales/status/2131510726233935972
- Status HTTP akhir saat dicek: 200
- Tingkat verifikasi: kit asli diaudit penuh (isi, parameter, logika
  script); script belum dijalankan end-to-end di mesin kami
- Lisensi: kit gratis tanpa lisensi tertulis di zip — ringkasan saja di
  repo publik, jangan redistribusi zip/tekstur/prompt; tekstur kit
  CC0/public domain dan data Natural Earth public domain sesuai kreditnya

Ringkasan ini ditulis dengan kata sendiri dari kit asli yang diaudit.
Harga kredit dan ketersediaan model (Nano Banana 3, Seedance 2.5,
ElevenLabs) dapat berubah; cek ulang sebelum produksi berbayar.
