# Dossier: linus-scales-video-workflow

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(kit asli sudah diunduh dan dibaca; demo = studio 5 format prosedural,
bukan salinan teks/prompt kit).

## Gerbang dibuka 2026-12-15 [VERIFIED]

- Follow **@linusscales** selesai atas izin eksplisit Maringai.
- Telegram **tidak bergabung** (butuh akun Telegram), tetapi situs menandai
  langkah itu **DONE** setelah tautan channel dibuka, sehingga unduhan
  terbuka. Dicatat apa adanya: ini perilaku situs, bukan klaim bergabung.
- File dari browser `linusscales-video.skill` ber-hash SHA256
  `145dcffa…bd154`, **identik** dengan salinan yang sebelumnya diunggah
  Maringai — jadi kit yang dibaca di sini adalah kit asli yang sama.
- Selain paket utama, terunduh juga file per format dan dua PDF (di bawah).
  Tidak ada pembayaran; tidak ada email yang dipakai/ditampilkan di repo.

## Isi kit asli (diringkas kata sendiri)

Paket `linusscales-video` berisi satu `SKILL.md` (±1.204 kata) + folder
`formats/` berisi lima berkas format. Perintah masuknya `/linusscales-video`
[VERIFIED ada di kit — bukan lagi tebakan].

Alur `SKILL.md`:

- **Shortcut:** bila format/ide sudah disebut saat memanggil (nama, kata
  kunci, atau nomor 1–5), pertanyaan itu dilewati; kecocokan paling spesifik
  menang (mis. "3d explainer" → format 5, "explainer" polos → format 2).
  Bila hanya satu berkas format yang ada, format itu dipakai otomatis.
- **Step 1 — tanya yang kurang dalam satu pesan, lalu tunggu:** format mana,
  idenya apa (topik saja → tawarkan 5 ide satu baris dengan akhir berbeda),
  organik atau iklan (bila iklan: produk + satu aksi yang diinginkan),
  durasi (default organik 30–45 dtk, iklan 15–25 dtk), dan alat yang dimiliki
  (model gambar, model video, voice, editor). Ada panduan rekomendasi format
  berdasarkan jenis ide (penasaran→2, kisah nyata mengejutkan→1, emosi
  keluarga→3, pasangan/rumah/seri→4, survival/tubuh/mesin→5).
- **Step 2 — baca berkas format lalu bangun paket:** 3 opsi judul, naskah
  untuk telinga (±2,5 kata/detik), tabel shot list (nomor, detik, baris
  narasi, visual, kamera, alasan cut), prompt style-lock satu gambar acuan,
  prompt animasi per shot siap tempel, arahan voice + teks VO penuh, satu
  baris music bed, instruksi edit, dan khusus iklan: 3 varian hook 2 detik
  pertama untuk A/B test + posisi CTA. Judul+naskah menunggu persetujuan
  sebelum prompt shot ditulis, kecuali pengguna bilang kerjakan semua.
  Karakter/cerita/prop harus orisinal — dilarang menyalin kanal nyata.
- **Aturan semua format:** 2 detik pertama menentukan (frame pertama = gambar
  paling aneh/emosional, bukan logo/title card); satu pertanyaan dibuka di
  hook dan dijawab di 3 detik terakhir; caption selalu ada (tebal, 1–3 kata,
  dibakar di edit); satu aksi per shot, kamera+cahaya disebut, prompt selalu
  melarang teks/logo/watermark hasil generate; konsistensi mengalahkan
  kualitas (acuan karakter, palet, gaya caption sama tiap video); draft
  resolusi rendah dulu, final sekali; tanpa orang nyata/merek/karakter
  berhak cipta; iklan: produk masuk alami di dalam cerita, CTA satu baris di
  3 detik terakhir.
- **Edit dengan Claude:** resep ffmpeg+Python untuk agen terminal — ffprobe
  semua file, transkrip voice dengan timestamp per kata (faster-whisper),
  shot N tampil selama baris N diucapkan (trim/perlambat min 0,8×, hard cut,
  mulai di kata pertama), caption .ass 1–3 kata di 70% tinggi layar dengan
  pop-in cepat, voice −14 LUFS, musik 20 dB di bawah voice dan di-duck,
  ekspor 1080×1920 30 fps H.264 CRF 18 AAC 192k, QC contact sheet 1 fps.
- **Gaya output:** langsung siap produksi, yang ditempel masuk code block,
  tanpa teori kecuali diminta, ditutup "generate apa dulu + perkiraan jumlah
  klip dan detik".

## Lima format (ringkasan per berkas)

Tiap berkas format berpola sama: tampilan (look), struktur cerita per beat
dengan rentang detik, template prompt (style-lock + shot + varian khusus),
voice, music, panduan jumlah shot & biaya, kesalahan yang dihindari.
Template prompt-nya **tidak disalin** ke repo ini; yang dicatat hanya
parameter faktualnya.

| # | Format | Durasi | Shot & biaya (panduan kit) | Voice | Music |
|---|---|---|---|---|---|
| 1 | Cartoon History — animasi sel 2D gambar tangan, kisah nyata ber-twist | 30–60 dtk | 45 dtk ≈ 10–12 shot 4–5 dtk; draft rendah dulu, final 1080p setelah edit beres | Pendongeng tenang agak dramatis, ±2,5 kata/dtk, present tense | Underscore sinematik tegang, string rendah, minim |
| 2 | Stickman Explainer — karakter 2D sederhana di dunia 3D cerah | 40–60 dtk | 50 dtk ≈ 20–25 shot pendek; 5–10 still lingkungan dibuat sekali untuk seri | Narator ceria agak sarkastik, ±2,8–3 kata/dtk | Pizzicato playful ±110 bpm + SFX kartun |
| 3 | 3D Family Moment — film animasi 3D poles, momen keluarga emosional | 15–25 dtk | 20 dtk ≈ 5–7 shot 3–5 dtk; model video kualitas tertinggi, anggarkan 2–3 take shot emosi kunci | Umumnya tanpa narasi; iklan: 1–2 kalimat lembut di akhir | Piano emosional + string lembut, build ke pelukan |
| 4 | Painted Anime Slice-of-Life — 2D lukis tangan lembut, kisah cinta keseharian | 20–60 dtk, sering berseri | 30–60 dtk ≈ 8–12 shot 4–5 dtk; background plate dibuat sekali per lokasi, dipakai ulang se-seri | Umumnya tanpa narasi; iklan: 1–2 kalimat di akhir | Akustik/piano lembut nostalgik |
| 5 | Realistic 3D "What Happens If" — 3D sinematik, sudut kamera mustahil, cross-section/x-ray | 30–60 dtk | 40 dtk ≈ 15–25 shot (banyak 1–2 dtk); satu lingkungan dipakai banyak sudut | Narator percaya diri cepat dramatis, ±3 kata/dtk | Pulse sinematik tegang + sound design berat, hening sebelum twist |

Catatan per format yang layak dicatat:

1. **Cartoon History:** outline tinta hitam tak rata, desain angular,
   arsir crosshatch, latar lukis datar, palet berdebu hangat atau dingin
   dengan satu sumber cahaya hangat; animasi terbatas (pose ditahan, gerakan
   kecil), close-up yang berakting. Caption kuning tebal ber-stroke hitam.
   Beat: hook 0–3 → konteks 3–10 → taruhan 10–25 → belokan 25–40 → payoff
   3–5 dtk terakhir. Kesalahan: wajah berubah antar-shot, gerak berlebihan,
   membuka dengan tahun, cerita generik tanpa detail fisik yang diingat.
2. **Stickman:** kepala bulat putih besar, mata titik, anggota stick, satu
   item pakaian khas buatan sendiri; dunia 3D cerah seperti game simulasi
   cozy; diagram muncul di dalam dunia (papan tulis/sign), bukan overlay;
   cut tiap 1–2 dtk. Caption putih satu kata di tengah. Beat: hook 0–2 →
   versi naif gagal 2–12 → konsekuensi 12–25 → perbaikan cerdik 25–45 →
   punchline. Kesalahan: menjelaskan hanya dengan omongan (harus ditunjukkan
   gagalnya secara fisik), pacing lambat, wajah terlalu detail.
3. **Family Moment:** kulit subsurface lembut, mata besar ekspresif, cahaya
   hangat low-key (lampu/TV/golden hour), depth of field dangkal, akting
   kecil yang masuk akal, prop kehidupan nyata. Caption opsional kecil;
   banyak video teratas tanpa narasi. Beat: wajah emosi 0–2 → setup 2–7 →
   konflik kecil 7–12 → gestur 12–18 → pelepasan emosi ditahan. Kesalahan:
   cerita kebanyakan (satu momen satu emosi), payoff diburu-buru, wajah
   uncanny (tetap stilisasi), karakter studio dikenal.
4. **Painted Anime:** linework tipis kecokelatan (bukan tinta hitam tebal),
   latar painterly detail (tanaman, dapur ubin, panci gantung, tirai renda,
   uap masakan), cahaya jendela keemasan adalah mood-nya, kamera tenang.
   Caption opsional 3–6 kata. Beat: perjuangan relatable 0–3 → hari berjalan
   3–20 → ada yang menyadari 20–35 → tindakan sayang 35–50 → payoff. Trik
   seri Part 1/2/3. Kesalahan: outline tebal/kontras keras, ruangan generik
   kosong, memburu momen, mengganti outfit/perhiasan antar-shot.
5. **3D Explainer:** 3D realistis agak stilisasi setara sinematik game,
   penanda visual di dalam scene (angka ketinggian, papan lantai, panah,
   highlight menyala), cut cepat 1–2 dtk. Caption putih 1–3 kata. Beat:
   momen dramatis 0–2 → setup 2–10 → mekanisme 10–35 → twist 35–50 →
   jawaban satu baris. Ada bagian etika khusus: kisah bencana nyata harus
   hormat (fokus survival/sains, bukan gore), wajah/nama orang nyata hanya
   bila publik dan akurat, fakta dicek sebelum posting, klaim mekanisme
   produk iklan harus benar. Kesalahan: pembuka lambat, kamera statis,
   teks kebanyakan, gore demi shock.

## Dua PDF pendamping (dibaca ringkas)

- **"10 Viral AI Video Prompts"** (10 hlm A4): versi prompt dari tiga format
  pertama (Cartoon History, Stickman, 3D Family) — total 10 prompt bernomor
  (karakter → shot hook/gagal/gestur → payoff). Prinsip yang sama: referensi
  karakter dulu lalu ditempel di semua shot, isi bagian dalam kurung siku,
  draft murah, caption di edit bukan di-generate. Prompt-nya tidak disalin.
- **"50 Viral AI Videos You Can Recreate" / Super Viral Guide** (14 hlm A4):
  daftar 50 video dari 11 format dengan klaim total 595M+ views (angka
  penulis, dicek menurutnya 13 Des 2026 — tidak diaudit di sini), tiap
  format ada kotak resep dan tiap video satu baris ide rekreasi. Anjurannya:
  pilih satu format yang sanggup dibuat 30 kali, tonton 3 teratas dan hitung
  pacing-nya, ambil struktur bukan videonya, referensi karakter dulu, posting
  harian 30 hari. Stack yang disarankan penulis: model gambar (Nano Banana/
  Midjourney), model video (Seedance/Kling/Veo; Veo/Sora untuk talking),
  ElevenLabs untuk voice, CapCut untuk edit, Claude/ChatGPT untuk naskah.
  Daftar video/kanalnya tidak disalin ke repo.

## Sumber & lisensi

- https://linusscales.com/ — "Linus Sauce – Free Kits", gratis, gerbang
  tempel tautan pos terpin → follow + Telegram (lihat catatan DONE di atas).
- Adaptasi pihak ketiga di Subclip ("3D family moment shorts", lisensi
  "Not stated") kini terkonfirmasi sejalan dengan Format 3 kit asli.
- Meta situs lama soal "kit iklan AI + sistem traffic berbayar" sejalan
  dengan jalur iklan di kit (hook A/B, CTA, produk di dalam cerita);
  klaim hasil traffic tetap klaim penulis, bukan bukti.
- Lisensi kit: tidak ada lisensi tertulis yang ditemukan di paket; hak
  redistribusi prompt/template tidak jelas. Repo ini hanya meringkas dengan
  kata sendiri + atribusi, tidak mengunggah file kit/PDF, tidak menyalin
  teks/prompt panjang.

## Deviasi demo dari 1:1 + alasan

- Demo bukan lagi halaman gerbang terkunci; demo adalah **storyboard
  5 format yang bisa diputar** (gelombang 2, di bawah): memilih format
  mengganti scene prosedural khasnya per beat, panel
  durasi/shot/biaya/voice/music dari ringkasan kit, dan alur Step 1
  (tanya yang kurang) → Step 2 (paket produksi) yang bisa diisi.
- Scene digambar prosedural (SVG/CSS) — meniru *bahasa visual* tiap format,
  bukan hasil generate model video dan bukan aset penulis. Prompt template
  kit tidak ditampilkan; yang ditampilkan parameter dan strukturnya.
- Catatan gerbang (follow selesai; Telegram tidak bergabung tapi situs
  menandai DONE) ditampilkan terbuka di demo.

## Gelombang 2 video — bangun ulang demo (2026-12-16)

Penilaian jujur demo lama: bukan templat generik kosong (studio 5 format,
scene SVG khas per format, panel parameter, form Step 1→2 sudah ada), tetapi
masih **satu frame diam per format** — caption tidak berubah per beat, tidak
ada player/timeline, shot list hanya disebut bukan tabel, shortcut
(kecocokan paling spesifik) dan tawaran 5 ide untuk topik saja tidak
didemokan, pipeline edit ffmpeg hanya satu baris di paket. Di situlah rasa
AI slop-nya: struktur kit diceritakan, tidak diperagakan.

Yang dibangun ulang di `demos/linus-scales-video-workflow/index.html`
(Bahasa Indonesia, tanpa aset/prompt kit):

- **Storyboard 25 frame prosedural** (5 format × 5 beat): frame, caption
  khas format, label kamera, dan alasan cut berubah per beat mengikuti
  rentang detik kit (mis. F1 hook tube → konteks → taruhan → belokan malam
  → payoff fajar; F2 pizza bulat → kotak bundar gagal → ongkos → diagram
  papan di dalam dunia → callback; F5 jatuh lantai 22 → penanda 66 meter →
  cross-section panah gaya → hening → jawaban). Player play/jeda 4×,
  segmen beat proporsional durasi, timecode, klik beat/segmen untuk lompat,
  animasi prosedural (sway/bob/steam/fall/pan/spin) + `prefers-reduced-motion`.
- **Simulator shortcut**: panggilan diketik, parser menerapkan aturan
  kecocokan paling spesifik kit ("3d explainer" → 5, "explainer" polos → 2,
  nomor 1–5, kata kunci keluarga/anime/sejarah) dan menyatakan pertanyaan
  mana yang dilewati.
- **Step 1 lengkap**: ide (topik ≤4 kata → ditawarkan 5 ide satu baris
  berujung berbeda, bisa diklik), organik/iklan (+produk & satu aksi),
  durasi default per jalur, alat.
- **Step 2 tersusun nyata**, bukan daftar janji: 3 opsi judul, naskah per
  beat dengan rentang detik dan hitungan kata dari kecepatan voice format,
  **tabel shot list** (nomor, detik, baris narasi, visual, kamera, alasan
  cut; 12 baris pertama ditampilkan dari total ±shot format), kartu
  style-lock (thumbnail frame hook + palet + bahasa visual format),
  struktur prompt per shot ringkasan kata sendiri (bukan teks kit),
  voice/musik/edit, jalur iklan 3 hook A/B + CTA, penutup
  "generate duluan + perkiraan klip/detik".
- **Pipeline edit diperagakan**: ffprobe → transkrip per kata → shot=baris
  → caption .ass 70% → voice −14 LUFS/musik −20 dB duck → ekspor
  1080×1920 CRF 18 → QC contact sheet, plus ilustrasi level waveform.
- Etika format 5 ditampilkan di panelnya; catatan gerbang
  follow/Telegram-DONE tetap terbuka.

Batas jujur yang tetap: scene SVG prosedural meniru bahasa visual, bukan
kualitas render model video (terutama F3 "3D poles" dan F4 "lukis" tetap
flat); generator Step 2 adalah penyusun struktur deterministik, bukan LLM —
baris naskahnya kerangka per beat yang harus ditulis ulang manusia/agen
dengan ide aslinya; prompt template kit tetap tidak ditampilkan/disalin.

Verifikasi 2026-12-16 (Chrome headless lokal): screenshot
`demos/linus-scales-video-workflow/screenshot.png` 1440×900; contact sheet
25 frame + frame per beat + sebelum/sesudah desktop-mobile + bukti
shortcut/Step 1–2 di
`docs/screenshots/video-gelombang2/linus-scales-video-workflow/`;
`demos/linus-scales-video-workflow/storyboard.mp4` 540×960 H.264 12,5 dtk
(25 frame storyboard, 2 fps) dari frame yang sama. Overflow horizontal nol
di 320/360/390/430/768/1440 (scrollWidth < innerWidth, termasuk keadaan
paket Step 2 terisi; tabel shot list scroll di dalam kotaknya). Cacat yang
ditemukan dari contact sheet dan diperbaiki sebelum selesai: siluet payoff
F1 tak terlihat, kepala stickman tertutup caption, close-up F3 tidak
close, pasangan F4 terpotong tepi, payoff F5 tertutup caption, label
segmen beat terpotong, overflow mobile dari player/tabel.
`data/catalog.json` tidak diubah; tidak commit/push/deploy. Catatan: MP4
terkena `.gitignore` (`*.mp4`) jadi lokal saja kecuali di-force-add.
