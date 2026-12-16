# Deep Dive — Suno MCP + Video Musik Sinkron Lirik (@shotatykr)

Status fidelitas: **1:1 dengan deviasi tercatat** — pipeline yang
dideskripsikan item galeri direkreasi sebagai pemutar lirik sinkron beat
dengan panel pipeline; layanan berbayar (Suno/ChatGPT) diganti audio dan
visual prosedural orisinal. Bukan lagu/video penulis.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] Galeri Astra `data.json` (https://gpt6-3-library.vercel.app/data.json,
  346.357 byte, meta updated 2026-12-13, 528 item): item id
  `2131595702426071546`, @shotatykr (豊藏 翔太@ThinkMove Inc.),
  2026-12-12 05:43, kategori motion/music_video, judul "Japanese song
  and music video made with Astra", deskripsi: lirik/animasi/edit/
  beat-sync/lyric-sync oleh agen; musik+vokal Suno MCP; gambar ChatGPT.
  Durasi 196,8 dtk, 1280×720, tag Music+Animation, tools "Suno MCP;
  ChatGPT image generation", prompt kosong (`ps: none`), views 998.804
  / likes 628 (angka data situs, belum terverifikasi ke X).
- [VERIFIED] https://suno.com/mcp (HTTP 200, dibuka 2026-12-15): Suno
  MCP resmi — endpoint `https://api.suno.com/mcp`, OAuth akun Suno,
  "No API key · Uses your Suno credits · Songs save to your library".
  Panduan resmi per klien: ChatGPT (Plugins/custom MCP), Claude
  (Customize → Connectors), Gemini (@Suno), Claude Code
  (`claude mcp add --transport http suno https://api.suno.com/mcp` lalu
  `/mcp`), Cursor (`mcp.json`). Kemampuan yang dinyatakan halaman:
  lagu dari teks (AI menambah lirik+gaya), unggah audio/memo suara jadi
  lagu, Cover/Mashup/Extend dari library, Visuals untuk lagu.
- [VERIFIED] `https://api.suno.com/mcp` menjawab HTTP 401 untuk
  permintaan anonim — konsisten dengan server OAuth-gated.
- [LIKELY — liputan pihak ketiga, bukan sumber primer] Peluncuran beta
  2026-10-28, early access, ketersediaan umum 2026-11-18, jumlah tool
  (klaim 32), model v6*: dari hasil pencarian 2026-12-15 (mubert.com,
  kie.ai, reapi.ai, roo.beehiiv.com, mcp.film). Angka-angka ini tidak
  dipakai sebagai fakta di skill; halaman resmi tidak menyebutnya.
- [GUESS — tidak terverifikasi] Model "GPT-6.3 Astra", klaim bahwa
  seluruh pipeline item dikerjakan satu agen, kualitas sinkron lirik
  video aslinya (video tidak ditonton; hanya metadata galeri dibaca).

## Bahan persis

- Pembagian kerja item: agen = lirik, animasi, edit video, beat sync,
  lyric sync; Suno MCP = musik + vokal; ChatGPT = gambar.
- Suno MCP resmi ada dan terdokumentasi publik — pertanyaan riset
  "apakah MCP resmi benar-benar ada" terjawab ya, dengan endpoint dan
  alur OAuth di atas. Server MCP Suno pihak ketiga juga beredar
  (GitHub/PyPI menurut liputan) dan tidak dipakai/direkomendasikan.
- Tidak ada prompt penulis yang dibagikan; tidak ada lirik lagu asli
  yang bisa dikutip — demo memakai lirik orisinal Indonesia.

## Parameter terukur (demo)

- 112 BPM bawaan (slider 84–140), grid 4/4, 8 baris × 4 beat = 32 beat
  loop; kata menyala per beat (baris dibagi rata ke 4 beat).
- Audio WebAudio prosedural: kick tiap beat (sine 120→42 Hz), snare
  noise di beat 2&4, hat offbeat, bass akar akor, pad akor di downbeat,
  pluck melodi pentatonik. Penjadwalan lookahead 0,14 dtk.
- Waveform canvas + tanda grid 16 beat; panel pipeline 5 tahap klik
  untuk melompat ke bar terkait. Warna: latar `#141021`, aksen kuning
  `#ffcf3f`, pink `#ff5d8f`, teal `#37e0c8`.

## Lisensi

Video/lagu/gambar item milik @shotatykr; tidak disalin. Suno MCP adalah
layanan Suno: hak lagu mengikuti plan + ToS Suno (liputan menyebut plan
gratis = kepemilikan Suno, non-komersial — verifikasi ke halaman resmi
sebelum komersial). Demo: lirik, melodi, visual orisinal; tanpa aset
pihak ketiga. Atribusi penulis + tautan galeri di demo dan skill.

## Yang tidak terverifikasi

- Isi video asli (lagu Jepang, kualitas sinkron, gaya animasi) — hanya
  metadata galeri yang dibaca.
- Tool persis Suno MCP (nama/parameter) — butuh akun + OAuth untuk
  `tools/list`; tidak dilakukan (tanpa daftar/login sesuai aturan).
- Biaya kredit per lagu via MCP; halaman resmi hanya bilang memakai
  kredit plan.

## Deviasi dari 1:1 + alasan

1. Audio prosedural WebAudio menggantikan lagu Suno (berbayar/kredit,
   akun) dan visual prosedural menggantikan gambar ChatGPT.
2. Lirik orisinal Indonesia 8 baris, bukan lagu Jepang penulis
   (lisensi + tidak tersedia).
3. Durasi demo loop ±17 dtk pada 112 BPM vs 196,8 dtk item; format
   pemutar web, bukan ekspor video 1280×720.
4. Pipeline ditampilkan sebagai panel interaktif; agen/MCP sungguhan
   tidak dijalankan.

## Status fidelitas

**1:1 dengan deviasi tercatat** — sesuai bahan yang dibuka: pembagian
kerja pipeline item + fakta Suno MCP resmi; sisanya rekonstruksi
berlabel.

## Audit 1:1 2026-12-15 (sore) — video sumber diaudit frame-nya

Berkas video publik item diunduh ke `/tmp` untuk audit saja (23.111.182
byte, tidak masuk repo): 1280×720@24fps, 196,833 dtk, AAC 48kHz stereo,
loudness −16,14 LUFS, TP −3,68 dBTP [VERIFIED]. Identitas visual: diorama
felt stop-motion vermilion/teal/mustard/krem kertas, kartu judul potongan
kertas, lirik pill hitam bawah-tengah sapuan kuning per karakter, potongan
adegan sering. Demo lama ungu neon generik ditulis ulang mengikuti
identitas itu (adegan SVG per bar, kartu kata kertas, pill karaoke kuning,
grain + jitter stop-motion); bug penjadwal `beat` bersama yang membekukan
visual di beat 1 diperbaiki (`schedBeat` terpisah, teruji maju Bar 3 dalam
±5,2 dtk @112 BPM). Lirik/melodi/adegan tetap orisinal.
Laporan: `docs/audit-1-1/suno-mcp-lyric-video.md`.
Vonis: **1:1 dengan deviasi tercatat**.

## Gelombang 4 — 2026-12-16 (bangun ulang demo)

Cek sumber hari ini: `suno.com/mcp` fetch teks ditolak kebijakan domain
dan `data.json` galeri menjawab 402; tidak diulang/dibypass. Fakta MCP
resmi dari halaman yang dibuka 2026-12-15 dikuatkan liputan pihak ketiga
2026-12-16 (endpoint `api.suno.com/mcp`, OAuth tanpa API key, kredit
plan, panduan 5 klien; beta 2026-10-28 dan terbuka 2026-11-18 berstatus
[LIKELY] pihak ketiga, jumlah tool tidak diterbitkan Suno). OAuth/paket
tidak dihubungkan/dibeli, endpoint tidak dipanggil.

Demo lama dinilai slop di adegan: bukit+rumah yang sama ×8 warna, tengah
frame kosong, tanpa karakter/CRT/sticky-note, karaoke per potongan kata,
kontrol mengotori frame. Dibangun ulang: panggung 16:9 bersih (kontrol di
luar frame), 8 adegan beda mengikuti frame sumber (kartu judul 5 potongan
kertas + karakter felt orisinal kursi merah, CRT mint mengetik,
sticky-note karya muncul per beat, bukit felt, kota malam, panggung
tirai, kolase chorus, kartu akhir), karaoke **satu karakter kuning**
berjalan kontinu mengikuti jam audio, jitter stop-motion 12fps, tab
Pipeline / Suno MCP (panduan per klien, tombol OAuth nonaktif berlabel
gated) / Lirik & timing (editor + tabel timing). `example.mp4` lokal
1280×720@24 H.264+AAC 17,125 dtk dari 128 frame panggung demo + audio
prosedural (loudness terukur −20,36 LUFS, TP −1,79 dBTP), plus
`poster.png`. Bukti banding: `docs/screenshots/video-gelombang4/
suno-mcp-lyric-video/` (PERBANDINGAN.md di dalamnya).

Deviasi tetap: lirik/melodi/karakter/adegan orisinal pengganti layanan
berbayar dan karya penulis; loop ±17,1 dtk vs 196,8 dtk; timing karakter
merata per bar; MP4 4 frame/beat diduplikasi ke 24fps; tool persis MCP
dan klaim model galeri belum terverifikasi. Vonis tetap **1:1 dengan
deviasi tercatat**.
