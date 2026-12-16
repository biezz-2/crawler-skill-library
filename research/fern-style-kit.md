# Dossier: fern-style-kit

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(isi kit asli sudah diaudit; demo menjalankan ulang sistemnya dengan gambar
prosedural dan teks Indonesia ringkasan, bukan salinan kit).

## Pembuka gerbang [VERIFIED]

Kit gratis Caesar (@caesarscales) di https://fernstyle.pages.dev/ semula
terkunci dua langkah: tempel tautan pos asal, lalu follow @caesarscales.
Atas izin eksplisit Maringai, follow diselesaikan dan
**fern-style-kit.zip (4,8 MB)** diunduh lalu diekstrak dan diaudit isinya
pada 2026-12-15. Tanpa pembayaran. Email operasional tidak dicatat di repo
ini dan tidak muncul di file mana pun slug ini.

Pos asal: https://x.com/caesarscales/status/2131510726233935972 [VERIFIED].
Halaman publik mengklaim: 10 video Fern dipelajari, narator 148 kata/menit,
5 tipe kartu, naskah teruji, skill `fern-style` [VERIFIED klaim halaman];
isi zip di bawah membuktikan kelimanya secara substansi.

## Aturan ringkasan repo ini

Kit dibagikan gratis tetapi **tidak memuat lisensi tertulis** (tidak ada
file LICENSE di zip) [VERIFIED dari inventaris]. Karena itu repo publik ini
hanya memuat ringkasan kata sendiri: zip, tekstur, geojson, dan teks/prompt
panjang kit **tidak** diunggah ulang. Parameter faktual (angka, setting,
nama file, struktur) dicatat apa adanya; kalimat panduan diparafrase.

## Struktur kit asli [VERIFIED dari zip]

| Path | Peran |
|---|---|
| `SKILL.md` (34 baris) | Skill Claude `fern-style`: pipeline 9 langkah, titik STOP persetujuan, aturan tanpa wajah |
| `README.md` (49 baris) | Kebutuhan alat, pipeline ringkas, tabel isi, biaya uji |
| `MASTER_PROMPT.md` (50 baris) | Pipeline yang sama sebagai satu prompt tempel berstruktur XML |
| `references/style-bible.md` (58 baris) | 3 looks, grade/frame, bahasa grafis, pacing, suara |
| `references/prompt-pack.md` (138 baris) | Prompt still + motion per look, contoh yang bekerja, jebakan, lembar biaya |
| `references/narration-guide.md` (77 baris) | Tempo terukur, aturan + template naskah, setting suara, cara pacing |
| `scripts/cards.py` (312 baris) | 5 tipe kartu grafis dari JSON via cairo → MP4 1920×1080 24fps |
| `scripts/word_timings.py` (20 baris) | Timestamp tiap kata via faster-whisper (default model `small.en`, int8) |
| `scripts/pace_voiceover.py` (58 baris) | Sisip jeda beat 0,7 dtk menuju target wpm, geser semua timestamp |
| `scripts/assemble.py` (82 baris) | Potong final ffmpeg: shot, musik ducking, SFX per aksi, letterbox, −14 LUFS |
| `examples/cards.example.json` | 5 kartu dari video uji "Pink Panthers" |
| `examples/edit.example.json` | Konfig edit uji yang sama: 20 shot, 16 SFX, ±77,9 dtk |
| `assets/textures/` | Konkret + kertas tua + lapisan multiply kertas, `CREDITS.txt` |
| `assets/data/countries_50m.geojson` | Batas negara Natural Earth |
| `requirements.txt` | `faster-whisper`, `cairocffi`, `pillow`, `numpy` |

Kebutuhan di luar zip: Claude (Pro cukup menurut kit), model gambar
(kit memakai Nano Banana 3, 2K 16:9), model video Seedance 2.5 mode
start-frame, ElevenLabs, Python 3.10+, ffmpeg di PATH, font mesin tik
(Courier 10 Pitch / Courier Prime / Special Elite; konstanta `FONT` di
`cards.py`), musik + SFX rekaman nyata (mis. Mixkit/Pixabay).

## Sistem gaya (diringkas)

Prinsip inti: **semua orang tanpa wajah** — sekaligus ciri gaya Fern dan
penjaga konsistensi AI (wajah yang tidak ada tidak bisa bergeser antar-shot).
Kit menegaskan tidak memakai footage/frame Fern dan tidak mengklaim Fern
memakai AI; Fern membuat scenenya manual dengan tim animator 3D.

### Tiga looks

- **A. Siluet merah (paling sering):** badan merah pekat, cahaya tepi merah
  terang di bahu/rambut/lipatan baju, wajah gelap, bloom + kabut merah
  lembut, kehampaan hitam murni, hanya merah dan hitam; properti (mobil,
  etalase) hanya garis tepi merah. Untuk pelaku, kelompok, kilas balik.
- **B. Patung pucat:** kulit-wajah-rambut satu bahan batu matte off-white/
  abu, fitur terpahat penuh (hidung, bibir, alis, rambut disisir), tanpa
  warna kulit dan tanpa pupil; baju kain realistis; set fotoreal berlampu
  praktis. Untuk detektif, staf, korban, pelaku "di siang hari".
- **C. Tanpa orang:** aerial, koridor kosong, sudut CCTV, mobil, kaca
  pecah, close-up tangan/benda. Mobil wajib generik tanpa logo.

### Grade, frame, kamera

Grade redup desaturasi: bayangan teal-hijau, lampu praktis amber hangat,
highlight roll-off lembut. Lensa: depth of field dangkal, tepi sedikit
lembut, grain film terbakar di still. Frame letterbox ±2:1 — bar hitam
60 px atas-bawah pada 1920×1080, ditambahkan saat edit (`assemble.py`
menggambarnya dengan drawbox). Kamera selalu bergerak pelan: push-in,
dolly mundur di depan subjek berjalan, geser menyamping, drift aerial;
tanpa guncangan handheld, tanpa potongan di dalam klip.

### Grafis kode (shot 2D)

Peta kertas tercetak (daratan abu terang, laut hitam, batas abu tipis) di
kartu kertas sobek ber bayangan; tanda merah: rute putus-putus, cincin
penanda, negara terisi merah; tag mesin tik kapital di kertas sobek putih;
label selotip hijau untuk nama/tempat; papan bukti: foto berbingkai putih,
pin merah, tali merah, tag bukti; judul menghantam papan sebagai tag besar
berkutip. Latar tekstur nyata (konkret/kertas tua) bergeser pelan
(±30 px + zoom 2,5% per kartu di `cards.py`) plus vignette; serat kertas
di-multiply ke tiap kartu/tag. Larangan eksplisit kit: latar hitam digital
rata, partikel grain, noise speckle, kertas kusut.

Lima tipe kartu `cards.py` (semua waktu = detik dari awal kartu, diambil
dari waktu kata narator dikurangi awal kartu):

| Tipe | Isi | Contoh kit |
|---|---|---|
| `route_map` | Peta kertas, rute putus-putus A→B, tag muncul per aba-aba | 2,7 dtk, konkret, Dubai→London, label sudut "MAY 2003" |
| `evidence` | Foto terpin + tali merah + tag bukti + label selotip | 3,3 dtk, kertas tua |
| `title_board` | Tiga foto terpin, tag judul besar menghantam | 2,9 dtk, konkret |
| `dots_map` | Titik merah bermunculan + penghitung naik + tag kota | 8,4 dtk, penghitung 0→300 |
| `region_map` | Negara berubah merah per aba-aba + tag negara | 3,4 dtk, kertas tua, Serbia/Montenegro |

Konstanta terukur `cards.py`: 1920×1080, 24 fps, merah (0,84; 0,16; 0,16),
daratan (0,80; 0,80; 0,78), laut (0,07; 0,07; 0,07), kertas
(0,91; 0,90; 0,86), selotip hijau (0,66; 0,78; 0,55); proyeksi Mercator;
pop tag ±0,25 dtk dengan overshoot; kamera kartu zoom per tipe 1,0→1,05–1,07 (route/region 1,07, evidence/title 1,06, dots 1,05) [diaudit ulang 2026-12-15 dari `cam()` cards.py].

### Pacing & suara

Shot baru tiap 3–5 detik (lebih lama hanya bila ada kejadian berlanjut,
mis. titik peta bermunculan). Potong hanya di celah antar-kata dari
timestamp. Campuran 75–90 detik: ±60–70% shot AI (kira-kira separuh merah,
sepertiga patung, sisanya tanpa orang) dan 25–30% grafis kode; shot merah
kuat dipakai ulang untuk fade-out akhir 1,5 detik ke hitam. Setiap kata di
layar mendarat tepat saat diucapkan.

Suara: satu narator tenang-kering sepanjang video; musik rekaman nyata
(bukan AI), lagu baru tiap video, ±7–8 dB di bawah suara lalu di-ducking
(`assemble.py`: volume musik default 0,20, sidechain compress threshold
0,04 ratio 4); suara asli klip AI dipertahankan rendah (default 0,16);
SFX rekaman nyata satu hentakan per aksi grafis (geser kertas per kartu,
pin per tag, foto jatuh, stempel berat per judul; contoh edit: peak
−7 s.d. −17 dB dengan `hit_at` menyelaraskan hentakan); loudness akhir
−14 LUFS (loudnorm I=-14, TP=-1,5, LRA=11), AAC 256k, x264 crf 18.

## Narasi terukur (diringkas)

Kit mengukur transkrip satu video Fern: **144–152 kata/menit** di semua
bagian termasuk jeda; kebanyakan present tense; beat satu baris untuk
pengungkapan; pertanyaan membuka bagian berikutnya; nada kering, sedikit
sinis, bukan suara trailer. Aturan naskah: buka di momen paling visual
dengan tanggal + tempat; kalimat 6–14 kata; beat satu baris tiap 2–3
kalimat; satu pertanyaan sebelum pengungkapan; tutup kalimat muram terbuka
tanpa CTA; tiap kalimat harus bisa difilmkan sebagai salah satu look/
grafis; cek tiap fakta; ±150 kata per menit video → 200–230 kata ≈ 80–90
detik. Template + naskah contoh uji ±205 kata disertakan di kit (tidak
disalin di sini).

Suara ElevenLabs: satu take utuh (jangan jahit per baris), model
Multilingual v2, stability 0,6, similarity 0,8, style 0, speaker boost on,
speed 1,0, tanpa audio tag; karakter suara: pria tenang nada menengah
kering (kit mencantumkan satu voice ID spesifik dan filter pencarian
Voice Library-nya; ID tidak disalin ke repo publik ini). Bacaan mentah
tercatat ±159 kpm — diperlambat bukan dengan generate ulang, melainkan
`pace_voiceover.py --auto`: jeda 0,7 detik disisipkan mulai jeda kalimat
terpanjang sampai ±148 kpm (atau manual `--after` per kata penutup beat),
timestamp kata digeser mengikuti.

## Prompt pack (struktur diringkas, teks tidak disalin)

Dua tahap per shot AI: still 2K 16:9 diperiksa terhadap style bible, lalu
dianimasikan Seedance 2.5 sebagai frame awal; draft 480p lebih panjang
0,5–1 detik dari slot (min 4 detik), final 1080p **dari draft yang sama**
agar gerakannya identik (finalisasi tetap membawa prompt + frame awal
asli). Still merah pertama dan patung pertama disetujui dulu, lalu menjadi
referensi gambar semua still se-look berikutnya.

Struktur prompt still per look (inputs → direction → structure → gotchas):
merah = subjek + properti opsional di kehampaan hitam, framing lutut-ke-atas
atau badan penuh berlapis kedalaman, kamera rendah sedikit mendongak, banyak
ruang negatif hitam, tanpa teks/insignia, wajib menyatakan layout berbeda
dari referensi; patung = subjek + set fotoreal, fitur "terpahat penuh"
(kalau tidak, jadi kepala manekin kosong), kamera setinggi dada sedikit
off-centre, pandangan bersih tanpa penghalang, tanpa teks/logo/papan nama
terbaca; tanpa orang = grade sama dengan referensi patung, kendaraan
generik tanpa logo (subjek tabrakan disembunyikan di silau lampu depan),
CCTV = sudut tinggi statis, fisheye ringan, noise, tint abu-hijau dingin,
tanpa timestamp (tambah di kode bila perlu).

Struktur prompt motion Seedance: **aksi** berurutan berdetail fisik →
**kamera** (push-in/dolly mundur/geser/statis CCTV, mulus, tanpa potongan,
tanpa guncangan) → **kunci look** (merah tetap hanya merah-hitam wajah
gelap; patung tetap batu pucat tidak menumbuhkan kulit/mata) → **suara**
2–3 bunyi nyata, tanpa musik, tanpa ucapan. Contoh yang bekerja di kit:
merah menghantam etalase, patung berjalan masuk toko, CCTV mobil menabrak
kaca, plus baris perbaikan layout ("mobil tetap di luar sepanjang shot").

Jebakan tercatat: mobil mirip model asli ditolak filter hak cipta dua kali;
kolom di jalur dolly membuat 1,5 detik klip hanya kayu (prompt jalur bersih
+ cek still); kaca yang mulai terbuka tidak akan pecah (mulai tertutup,
sudah retak, hidung mobil menyentuh); toko di ujung koridor membuat mobil
berhenti terlihat di dalam toko (taruh toko di sisi jalan); wajah CG
realistis terasa uncanny dan off-brand; pesan "kredit habis" padahal kredit
tersisa = batas laju kirim (kirim ulang hanya job gagal, tidak dobel
tagih).

## Pipeline 9 langkah + gerbang STOP

1. **Cerita** — kisah nyata terbukti (outlier niche/kasus terkenal), usulkan
   3 bila perlu. STOP.
2. **Naskah** 200–230 kata + cek fakta bersumber. STOP.
3. **Voiceover** satu take ElevenLabs. STOP bila ganti suara.
4. **Timing + pacing** — `word_timings.py` lalu `pace_voiceover.py --auto`
   target 148 kpm; laporkan kpm + durasi.
5. **Rencana shot** — tabel nomor/waktu (celah kata)/baris/shot/look +
   estimasi biaya. STOP.
6. **Still** — merah + patung pertama dulu. STOP, lalu sisanya berreferensi.
7. **Klip** — draft 480p diperiksa frame demi frame. STOP, lalu final
   1080p/720p dari draft sama.
8. **Grafis** — `cards.json` (kata layar = waktu kata − awal kartu) →
   `cards.py`. STOP.
9. **Edit** — musik baru + SFX nyata, `edit.json` → `assemble.py`, cek
   contact sheet + −14 LUFS sebelum serah.

Sebelum membakar kredit generate, agent wajib menyebut apa yang digenerate
dan biayanya.

## Biaya uji kit [klaim kit, bukan audit kami]

Uji ±78 detik total ±1.450 kredit, hampir semua final 1080p: still ±23
termasuk ulang ±17 kredit; draft 480p 15 shot + uji/ulang ±290; final
1080p 15 klip ±71 detik ±1.140. Satuan: still ±0,75 kredit, draft ±3
kredit/detik, 1080p ±16 kredit/detik, 720p ±7 kredit/detik (final 720p
kira-kira separuh total). Showcase pos asal dikreditkan GPT-6.3 Astra +
Seedance 2.5, 1920×1080, 85 detik, klaim biaya "< $2" [VERIFIED sebagai
klaim penulis; tidak konsisten langsung dengan lembar kredit di atas dan
tidak diaudit independen].

## Kredit tekstur & data [VERIFIED dari CREDITS.txt kit]

- `bg_concrete.jpg` — olahan foto Wikimedia Commons "Grey speckled
  moderately cracked grubby grungy seamless concrete building wall
  texture.jpg", **CC0**.
- `bg_oldpaper6.jpg` — dari "Old paper6.jpg", **public domain**.
- `paper_hp_mult.png` — lapisan multiply high-pass dari foto yang sama,
  **public domain**.
- `countries_50m.geojson` — **Natural Earth, public domain**.

Kit menyatakan kredit di layar tidak diperlukan untuk tekstur itu; repo ini
tetap menyebutnya. Demo tidak memakai file tekstur/geojson kit — kertas,
konkret, dan peta kontur digambar prosedural sendiri.

## Lisensi & batas

- Kit gratis, tanpa lisensi tertulis di zip → jangan redistribusi zip/
  tekstur/promptnya dari repo ini; ringkasan + atribusi saja.
- Gaya Fern = tampilan kanal pihak ketiga; meniru gaya ≠ hak atas aset/
  merek Fern. Kit sendiri melarang memakai footage/frame Fern dan
  mengklaim Fern memakai AI.
- Fakta dokumenter tetap wajib diverifikasi sumber primer; kit menuntut
  daftar sumber per naskah.

## Deviasi demo dari 1:1 + alasan

- Bahasa Indonesia; semua teks diparafrase ringkas (lisensi kit tak tertulis
  + protokol library). Prompt ditampilkan sebagai struktur berparameter
  yang bisa diisi, bukan teks prompt kit.
- Demo bukan lagi gerbang unduhan, melainkan studio yang bekerja: pemilih
  3 looks mengubah scene prosedural canvas (siluet merah + sedan garis tepi
  + etalase retak; patung pucat di set etalase amber; peta kontur kertas di
  konkret), kontrol kamera/cahaya tepi/grain/letterbox, pembangun ringkasan
  prompt motion, panel pacing yang meniru logika `pace_voiceover --auto`
  (karaoke kata + jeda beat), 5 tipe kartu digambar ulang prosedural,
  pipeline 9 langkah interaktif, tabel struktur kit + biaya + kredit tekstur.
- Tekstur demo prosedural buatan sendiri (noise + serat + noda), bukan
  tekstur CC0/PD kit; batas negara demo bentuk prosedural, bukan geojson
  Natural Earth. Figur demo ilustrasi vektor prosedural, bukan still AI
  Nano Banana/Seedance — konsistensi wajah AI asli tidak direproduksi.
- Voice ID ElevenLabs spesifik kit tidak disalin; setting + karakter
  suaranya dicatat.
- Contoh naskah demo ditulis sendiri berbahasa Indonesia (pola beat sama,
  bukan naskah uji kit); nama Serbia/Montenegro hanya muncul sebagai label
  contoh `region_map` sesuai contoh kit, ditandai sebagai nama contoh.
- Angka pacing demo simulasi dari tempo mentah yang bisa digeser; pipeline
  asli memakai timestamp faster-whisper dari audio sungguhan.

## Tidak terverifikasi

- Klaim "< $2" showcase dan konsistensinya dengan lembar ±1.450 kredit.
- Bahwa 148 kpm adalah rata-rata Fern secara umum (kit mengukur satu
  transkrip; halaman mengklaim 10 video dipelajari).
- Harga kredit/model saat ini (Nano Banana 3, Seedance 2.5, ElevenLabs)
  dapat berubah; cek ulang sebelum produksi berbayar.
- Script kit belum dijalankan end-to-end di mesin kami dalam batch ini;
  yang diaudit adalah isi, parameter, dan logikanya dari sumber zip.

## Gelombang 2 video (2026-12-16)

Audit demo lama vs sumber: mesin interaktifnya (panggung 3 looks, prompt
berparameter, pacing karaoke, 5 kartu, pipeline) sudah substantif, tetapi
hero-nya AI slop — tiga panel SVG statis (blob merah oval, patung bentuk
telur, peta grid kosong) plus baris statistik generik. Itu dibuang.

Demo dibangun ulang di bagian hero menjadi **film storyboard 6 shot,
19,5 detik, letterbox 2:1** yang menjalankan resep kit secara harfiah:
(1) siluet merah menghantam etalase + tag "APRIL 2026" pop, (2) patung
pucat di etalase amber, (3) kartu `route_map` Jakarta→Surabaya,
(4) papan `evidence` cincin biru, (5) `title_board` "PANTER MERAH"
menghantam, (6) shot merah yang sama fade-out 1,5 detik. Shot baru tiap
3–4 detik, push-in pelan per shot tanpa guncangan, caption mendarat per
kata pada 60/148 detik/kata, tag muncul pada aba-aba katanya, segmen shot
bisa diklik untuk lompat. Figur diperbaiki: lengan lebih ramping, shading
torso + lipatan jaket, topeng gelap bertepi rim, kemeja/dasi patung
berbentuk segitiga, bust kalung di etalase, cincin berband emas, peta
kepulauan memanjang barat–timur (sebelumnya benua blob).

Bukti: `demos/fern-style-kit/example.mp4` — render lokal gratis dari 234
frame canvas asli demo (headless Chromium, parameter `?film=1&t=`),
960×540, 12 fps, 19,5 detik, H.264 crf 18, 1,85 MB, tanpa audio.
`demos/fern-style-kit/screenshot.png` 1440×900 (film dibekukan di
t=2,2 dtk). Banding sebelum/sesudah + contact sheet 6 shot + mobile 390px
di `docs/screenshots/video-gelombang2/fern-style-kit/`; mobile tanpa
overflow horizontal, filmbar membungkus rapi.

Deviasi tersisa (jujur): figur tetap ilustrasi vektor prosedural —
konsistensi still AI Nano Banana/Seedance dan fotorealisme set patung
tidak direproduksi; peta kepulauan bentuk prosedural, bukan geojson
Natural Earth; MP4 12 fps tanpa narasi/musik/SFX (kit aslinya 24 fps
kartu + −14 LUFS dengan audio nyata); isi kit tetap diringkas, tidak
disalin/diunggah ulang. `data/catalog.json` tidak diubah; tidak ada
commit/push/deploy pada gelombang ini.
