# Dossier: Tes Sam AI UGC Kit

Sumber dibuka 2026-12-15: your_files/sam-ai-ugc-test/README.md + MP4 di-ffprobe, sam-ai-ugc-test/edit.sh + kit.txt (kepala: Sam/@sammgrowth, 16 hal, 8 bab, 27 langkah, 18 prompt).

## Bahan persis
Alur kit: potret Creator → character sheet 6 sudut → Start1/Start2 pose meja dekat jendela → klip Question+Answer → edit Ask/Show/Return overlay sheet + caption → ekspor vertikal. Naskah contoh kit persis: Q "How do you keep the same face in every AI video?" A "I start with this photo every time. Then I change the pose and keep the face the same."
Substitusi: kit memakai Google Flow (Nano Banana/Omni Flash)+CapCut; tes memakai generator gambar/video Muse + FFmpeg lokal. Prompt sama, model beda, nol kredit Flow/Higgsfield.

## Parameter terukur
Mentah Question/Answer.mp4 masing-masing 704x1248 24fps 10,000 dtk AAC 24kHz mono (2.647.008 / 2.491.147 B). Edit edit.sh: trim Q 0,95-4,65, A 1,05-3,70 + 4,70-8,30 (jeda 1,4 dtk dipangkas), scale 1080x1920 fps30, overlay crop sheet 1792x640@0,694 → 1040x560 di (20,300) t=5,0-7,3, caption NotoSans-Bold 54px y=1450-1525 (tidak menutup mulut), loudnorm I=-16 TP=-1,5, libx264 fast CRF18, AAC 160k 48kHz faststart.
Final ai-ugc-test.mp4 6.201.720 B, 1080x1920 30fps 9,967 dtk, SHA awalan `35e92dcd`. Transkrip faster-whisper base lokal cocok persis naskah.

## Lisensi
Kit milik Sam/@sammgrowth — jangan salin PDF/prompt panjang ke repo publik; karakter fiktif hasil generate, wajib label presenter AI bila diposting.

## Tidak terverifikasi / deviasi
Kesamaan suara antar klip belum terverifikasi telinga (tool tidak terima referensi audio). Sheet baris atas terpotong lutut + garis panel meski prompt minta tanpa border.
Status fidelitas: 1:1 dengan deviasi tercatat (sheet/frame asli kecil di demo).

## Perkayaan dari PDF asli unggahan Maringai (2026-12-15)

Sumber: `~/workspace/user/files/Sam-AI-UGC-Kit.pdf` — judul metadata
"AI UGC Kit — Sam @sammgrowth", 16 halaman, 540x750 pt, 1.768.152 byte,
dibaca utuh via pdftotext ke `/tmp` (525 baris). Ringkasan kata sendiri di bawah;
isi/prompt PDF tidak disalin ke repo.

### Struktur kit

Playbook pemula: satu potret → dua klip bicara → potong + caption vertikal.
8 bab / 27 langkah / 18 prompt berlabel jenis (Chat, Image, Image Edit,
Video with Sound, Audio Reference, Seedance). Peta bab: 01 setup (Flow +
folder CapCut + cek kredit), 02 naskah, 03 karakter konsisten, 04 scene,
05 bicara (video+suara), 06 edit CapCut + caption, 07 posting + pakai ulang,
08 perbaikan masalah umum. Alat resmi kit: Google Flow (gambar Nano Banana,
video Omni Flash bila tersedia) + CapCut; alternatif yang disebut: Higgsfield
Soul 2.0 (9:16, 2K, enhance prompt mati) untuk potret, Seedance 2.5 mode
Reference untuk reveal produk. Prinsip biaya: cek harga kredit per klip dulu,
sediakan cukup untuk dua baris, pakai opsi draft untuk uji baris pertama.
Nama file kerja baku: Creator, Sheet, Turn, Start 1, Start 2, Question, Answer.

### Alur diringkas per tahap

- Hook/naskah (bab 02): mulai dari pertanyaan yang jawabannya bisa ditunjukkan
  di layar dengan satu contoh; prompt chat membantu mengelompokkan pertanyaan
  audiens dan memilih yang paling bisa divisualkan (tanpa nama/username).
  Naskah dipecah dua klip (tanya lalu jawab), tiap baris dibaca keras dan
  ditiming, beri ruang napas pendek di akhir; buang basa-basi sebelum
  pertanyaan, pakai kata sehari-hari; prompt video dan caption harus sama
  persis dengan naskah final.
- Karakter (bab 03): potret vertikal 9:16 dada-ke-atas, lensa lebar setinggi
  mata, cahaya jendela lembut satu sisi, dinding polos, tekstur kulit nyata,
  tanpa teks/filter kecantikan; simpan ukuran penuh sebagai Creator, terima
  hanya bila mata tajam dan mulut utuh terlihat. Kunci identitas: bandingkan
  garis rambut, mata, rahang tiap ganti sudut; bila fitur terus berubah, minta
  asisten mendeskripsikan wajah dari foto dalam lima baris pendek (kiri/kanan
  dari sisi penonton). Character sheet 4:3 grid 3 kolom x 2 baris: baris atas
  badan penuh depan/samping/belakang (cek outfit), baris bawah wajah
  depan/profil kiri/putar setengah kanan (cek wajah+rambut), latar pucat,
  cahaya rata, tanpa label/border. Crop potret kanan-bawah jadi Turn sebagai
  acuan sudut; perbaikan sudut: foto 1 = orang+outfit, foto 2 = sudut kepala
  saja, hasil satu potret vertikal tanpa grid.
- Scene/shot (bab 04): satu setting sehari-hari untuk kedua baris (contoh kit:
  meja dekat jendela, wajah mudah terlihat; demo produk framing lebih lebar
  agar barang bisa diangkat ke kamera, mulut tetap bebas). Start 1 dari Creator:
  duduk di meja, jendela di kiri penonton, kursi di belakang, lensa depan lebar
  setinggi mata sejarak lengan, dada-ke-atas, mata ke lensa, ruang di atas
  kepala, 9:16 tanpa tulisan; bila ponsel ikut muncul, deskripsikan lensa/jarak
  tanpa menyebut perangkat. Start 2 = edit Start 1 ubah pose saja: pertahankan
  wajah/pakaian/cahaya/kamera/ruang, ubah arah pandang/posisi kepala sedikit;
  verifikasi bolak-balik dua gambar — kepala bergerak, kursi/jendela/outfit diam.
- Klip bicara (bab 05): Start 1 jadi starting image klip Question 9:16, suara
  menyala, durasi mengikuti timing baca (contoh kit: coba 6 dtk bila ditawarkan);
  arahan main: tatap lensa, ucapkan sekali seperti bertanya ke teman, gestur
  kecil, jeda akhir, satu shot kontinu, suara hangat santai tempo percakapan,
  ruangan tenang, tanpa musik/caption. QC dua kali: dengan suara (semua kata
  terucap?) lalu mute (mata+mulut natural?); take terbaik = Question sekaligus
  contoh suara. Klip Answer: lampirkan Question sebagai referensi suara bila
  alat mendukung + Start 2 sebagai gambar awal (bila slot tunggal, prioritaskan
  Start 2); tekankan pembicara/suara/tempo/outfit/ruang sama, kamera diam,
  hanya baris jawaban. Samakan suara: putar kata terakhir tanya + kata pertama
  jawab berurutan; bila beda orang, pakai sampel suara yang sama untuk keduanya
  (suara sendiri/berizin saja). Cabang produk: tampilkan barang saat namanya
  disebut; di Seedance pakai tag referensi persis (@image1 kreator+outfit,
  @image2 produk, @video1 gerakan mute), tentukan kata pemicu angkat ke
  ketinggian dada, tangan mulai kosong, mulut bebas, tanpa potongan.
- Edit (bab 06): proyek CapCut 9:16, Question lalu Answer satu track, potong
  tepi kiri ke kata pertama, rapatkan jeda antar klip sampai balasan terdengar
  natural; uji dengar mata tertutup, beri ruang bila kata terakhir terpotong.
  Pola Ask/Show/Return contoh 10 dtk: 0-4 Question, 4-7 overlay Sheet, 7-10
  kembali ke wajah, audio Answer jalan terus di bawah overlay. Overlay masuk
  pada frasa penunjuk foto dan keluar pada frasa perubahan pose; ketiga wajah
  sheet muat melintang layar; audio di bawah tidak disentuh. Untuk naskah
  sendiri: tunjukkan benda tepat saat namanya disebut; video panjang coba
  empat ide dalam satu gambar perencanaan 16:9 empat panel sebelum menambah
  klip. Pace: pangkas jeda dulu, bandingkan salinan 1,15x, pertahankan asli
  bila suara terasa terburu. Koreksi warna awal bila terlalu hangat/penuh:
  temperature -3, tint +2, saturation -6, bandingkan kulit dengan asli.
  Caption setelah potongan final (otomatis, atau ketik manual; bila kata hilang
  di potongan, gabung jadi compound clip); cek ejaan/nama/timing, jauhkan dari
  mulut dan teks pembuka; ganti draft resolusi rendah dengan take kualitas
  penuh lalu cek ulang timing; ekspor 1080x1920, putar hasil dengan suara.
- Posting/pakai ulang (bab 07): tonton dua kali di ponsel (mute: caption
  terbaca + tiga wajah terlihat sebelum overlay hilang; bersuara: dengar
  perubahan suara di potongan); cover wajah jelas; label presenter AI sesuai
  kontrol platform, ungkapkan brand deal, hanya media berhak pakai. Simpan
  Creator/Sheet/Start 1/Start 2/Question/Answer; variasi hemat: duplikat edit,
  ganti Question saja, Answer lama dipakai lagi. Format lain dari wajah sama:
  demo app (rekaman layar asli, tap sinkron baris), street interview
  (pewawancara off-camera, pandang samping lensa), podcast (mic+kursi tetap),
  whiteboard (marker satu tangan, putuskan tulisan awal vs tambahan). Video
  panjang: buat scene tersulit dulu, take yang lolos jadi panduan scene lain;
  prompt chat memecah naskah per scene (baris, aksi, lampiran, yang harus tetap
  sama, scene uji pertama + alasan).
- Troubleshooting (bab 08), perbaiki yang pertama salah: wajah berubah → kembali
  ke potret asli, ubah pose/latar saja; kulit terlalu mulus → matikan prompt
  enhancement, deskripsikan cahaya, buang kata pemoles; ponsel ekstra muncul →
  deskripsikan lensa/sudut tanpa nama perangkat; pose sama tiap potongan →
  starting image kedua beda pandang/tangan; suara salah → mute klip gerakan,
  pakai klip bicara pertama yang disetujui sebagai contoh suara; kata terburu
  → pecah kalimat dua klip beri waktu cukup; produk salah → foto produk
  terpisah / rekaman layar asli untuk app. Prompt chat perbaikan: sebut hasil
  yang diinginkan vs yang terjadi + prompt/lampiran, minta satu perubahan
  pertama dan cek draft berikutnya.

### Parameter kunci kit

Rasio: potret/start/klip 9:16, sheet 4:3 (3x2), gambar perencanaan cutaway
16:9 empat panel, ekspor 1080x1920. Durasi contoh: klip tanya ±6 dtk, edit
total ±10 dtk (4/3/3). Warna -3/+2/-6, pace uji 1,15x. Satu karakter fiktif,
satu setting, dua baris, satu overlay bukti — kompleksitas sengaja minimal.

### Kaitan dengan proof yang sudah dibuat

Proof mengikuti tulang kit persis (Creator → Sheet 6 sudut → Start1/Start2 meja
jendela → Question/Answer → Ask/Show/Return + caption → 1080x1920) dan naskah
contoh kit, dengan substitusi alat tercatat: generator gambar/video Muse
menggantikan Flow Nano Banana/Omni Flash, FFmpeg lokal menggantikan CapCut,
nol kredit. Pemetaan parameter: final 9,967 dtk ≈ target contoh 10 dtk;
overlay sheet proof t=5,0-7,3 (2,3 dtk) lebih pendek dari pola kit 4-7 dan
memakai crop baris bawah sheet (tiga wajah) yang diskala 1040x560, sejalan
instruksi kit "tiga wajah muat melintang" walau bukan sheet utuh; caption
54px di y=1450-1525 memenuhi aturan jauh dari mulut; loudnorm -16 LUFS
menggantikan cek dengar manual. Deviasi/belum terbukti terhadap kit: berkas
Turn (crop sudut + perbaikan) tidak ada di daftar output proof; kesamaan suara
antar klip belum terverifikasi telinga padahal kit mewajibkan uji sambungan
kata terakhir-pertama dan referensi suara Question untuk Answer (tool proof
tidak menerima referensi audio); sheet proof baris atas terpotong lutut + ada
garis panel, melanggar syarat kit tanpa border/badan penuh; koreksi warna
-3/+2/-6 dan uji pace 1,15x tidak diterapkan di edit.sh (trim jeda 1,4 dtk
dipakai sebagai pengganti perapihan pace); label presenter AI wajib bila
diposting, sesuai bab 07 kit.

## Audit 1:1 2026-12-15 (sore)

Artefak di-ffprobe ulang: 1080×1920@30fps, 9,967 dtk, 6.201.720 byte,
SHA256 awalan `35e92dcd` — cocok katalog [VERIFIED]. Frame t=1,5–8,8
membuktikan Ask→Show (overlay tiga wajah, pita putih crop terlihat)→Return.
Demo ditulis ulang ruang edit gelap: bingkai ponsel 9:16 berlabel presenter
AI, caption per beat, chip spesifikasi, timeline Ask/Show/Return 4/3/3
playhead 9,967 dtk. Laporan: `docs/audit-1-1/hist-sam-ai-ugc-test.md`.
Vonis: **1:1 dengan deviasi tercatat**.

## Bangun ulang demo histori gelombang 3 (2026-12-16)

Artefak diverifikasi ulang: final 6.201.720 byte, 1080×1920@30, 9,967 dtk,
SHA256 `35e92dcde6fa198a5221634ae8d94946739344933139468e53d49065aa875e06`
[VERIFIED]. Vonis demo lama: bukan slop total (Creator/Sheet/Start1 asli,
angka persis), tetapi beat Question/Answer memakai ulang Start1, caption
ponsel karangan, sheet ter-crop paksa 9:16, Start2 dan frame final tidak
tampil, playhead tidak tersinkron.

Demo dibangun ulang dari frame final asli t=1,5/4,2/6,0/8,8 (caption
terbakar ikut terbawa) + Creator/Sheet utuh 4:3/Start1/Start2: player
9,967 dtk tersinkron baris naskah persis kit (segmen dari parameter trim),
timeline klik dengan pita overlay t=5,0–7,3, rantai bahan 6 tahap, tabel
substitusi Flow/CapCut vs generator Muse/FFmpeg, struktur kit 8 bab
diringkas kata sendiri, banner + chip label presenter AI fiktif.
Cacat baru dicatat eksplisit: overlay pita putih menutupi wajah presenter
selama 2,3 dtk. Banding: `docs/screenshots/histori-gelombang3/hist-sam-ai-ugc-test/BANDING.md`.
Status fidelitas tetap **1:1 dengan deviasi tercatat** (suara belum
terverifikasi telinga; sheet lutut+garis panel; Turn tidak ada).
